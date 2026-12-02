import { createClient } from 'npm:@supabase/supabase-js@2';

const VALID_STATUSES = new Set([
  'Registered',
  'Under Review',
  'Shortlisted',
  'Not Shortlisted',
]);

const DOMAINS = ['Healthcare', 'Open Innovation', 'AI/ML', 'Education'] as const;

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function buildCorsHeaders(req: Request): Record<string, string> {
  const configured = Deno.env.get('ALLOWED_ORIGIN')?.trim();
  const requestOrigin = req.headers.get('origin') ?? '';
  let allowOrigin = requestOrigin || 'null';

  if (configured) {
    const allowedList = configured
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    allowOrigin = allowedList.includes(requestOrigin)
      ? requestOrigin
      : allowedList[0] ?? 'null';
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Vary': 'Origin',
  };
}

function jsonResponse(
  req: Request,
  status: number,
  body: Record<string, unknown>
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...buildCorsHeaders(req),
      'Content-Type': 'application/json',
    },
  });
}

async function authenticateAdmin(req: Request) {
  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    return { errorResponse: jsonResponse(req, 500, { error: 'Server config incomplete.' }) };
  }

  const authHeader = req.headers.get('authorization') ?? '';
  if (!authHeader.startsWith('Bearer ')) {
    return { errorResponse: jsonResponse(req, 401, { error: 'Missing bearer token.' }) };
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return { errorResponse: jsonResponse(req, 401, { error: 'Empty bearer token.' }) };
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const {
    data: { user },
    error: authError,
  } = await supabaseAdmin.auth.getUser(token);

  if (authError || !user) {
    return { errorResponse: jsonResponse(req, 401, { error: 'Invalid or expired session.' }) };
  }

  const { data: adminProfile, error: profileError } = await supabaseAdmin
    .from('admin_profiles')
    .select('id, full_name, role, created_at')
    .eq('id', user.id)
    .maybeSingle();

  if (profileError || !adminProfile || !['admin', 'super_admin'].includes(adminProfile.role)) {
    return {
      errorResponse: jsonResponse(req, 403, {
        error: 'Forbidden: account does not hold administrator privileges.',
      }),
    };
  }

  return { supabaseAdmin, user, adminProfile };
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: buildCorsHeaders(req) });
  }

  const auth = await authenticateAdmin(req);
  if ('errorResponse' in auth && auth.errorResponse) {
    return auth.errorResponse;
  }

  const { supabaseAdmin, adminProfile } = auth;

  if (req.method === 'GET') {
    const { data: teams, error: teamsError } = await supabaseAdmin
      .from('teams')
      .select(
        `
        id,
        registration_id,
        team_name,
        selected_domain,
        college_name,
        branch,
        problem_statement,
        proposed_solution,
        ideation_description,
        status,
        created_at,
        updated_at,
        team_members (
          id,
          team_id,
          full_name,
          email,
          mobile_number,
          is_team_leader,
          created_at
        )
      `
      )
      .order('created_at', { ascending: false });

    if (teamsError) {
      return jsonResponse(req, 500, { error: 'Failed to load registration records.' });
    }

    const list = (teams ?? []).map((t) => ({
      ...t,
      team_members: [...(t.team_members ?? [])].sort(
        (a, b) => Number(b.is_team_leader) - Number(a.is_team_leader)
      ),
    }));

    const domainCounts: Record<string, number> = {
      Healthcare: 0,
      'Open Innovation': 0,
      'AI/ML': 0,
      Education: 0,
    };
    const statusCounts: Record<string, number> = {
      Registered: 0,
      'Under Review': 0,
      Shortlisted: 0,
      'Not Shortlisted': 0,
    };

    let totalStudents = 0;
    for (const row of list) {
      totalStudents += row.team_members.length;
      if (DOMAINS.includes(row.selected_domain as (typeof DOMAINS)[number])) {
        domainCounts[row.selected_domain] = (domainCounts[row.selected_domain] ?? 0) + 1;
      }
      if (VALID_STATUSES.has(row.status)) {
        statusCounts[row.status] = (statusCounts[row.status] ?? 0) + 1;
      }
    }

    const shortlistedCount = statusCounts.Shortlisted ?? 0;

    return jsonResponse(req, 200, {
      admin: adminProfile,
      teams: list,
      stats: {
        totalTeams: list.length,
        totalStudents,
        registeredCount: statusCounts.Registered ?? 0,
        underReviewCount: statusCounts['Under Review'] ?? 0,
        shortlistedCount,
        notShortlistedCount: statusCounts['Not Shortlisted'] ?? 0,
        remainingShortlistSlots: Math.max(0, 16 - shortlistedCount),
        domainCounts,
      },
    });
  }

  if (req.method === 'PATCH') {
    let body: { teamId?: unknown; status?: unknown };
    try {
      body = (await req.json()) as { teamId?: unknown; status?: unknown };
    } catch {
      return jsonResponse(req, 400, { error: 'Invalid JSON request body.' });
    }

    const teamId = typeof body.teamId === 'string' ? body.teamId.trim() : '';
    const status = typeof body.status === 'string' ? body.status.trim() : '';

    if (!UUID_RE.test(teamId)) {
      return jsonResponse(req, 400, { error: 'Invalid team ID.' });
    }
    if (!VALID_STATUSES.has(status)) {
      return jsonResponse(req, 400, { error: 'Invalid status transition.' });
    }

    const { data, error } = await supabaseAdmin.rpc('admin_update_team_status', {
      p_team_id: teamId,
      p_new_status: status,
    });

    if (error) {
      const msg = error.message || '';
      if (msg.includes('Shortlist limit reached')) {
        return jsonResponse(req, 409, {
          error: 'Shortlist limit reached: maximum 16 teams can be shortlisted.',
        });
      }
      if (msg.includes('not found')) {
        return jsonResponse(req, 404, { error: 'Team registration not found.' });
      }
      return jsonResponse(req, 400, { error: 'Failed to update registration status.' });
    }

    const updated = Array.isArray(data) ? data[0] : data;
    return jsonResponse(req, 200, { updated });
  }

  if (req.method === 'DELETE') {
    let body: { teamId?: unknown };
    try {
      body = (await req.json()) as { teamId?: unknown };
    } catch {
      return jsonResponse(req, 400, { error: 'Invalid JSON request body.' });
    }

    const teamId = typeof body.teamId === 'string' ? body.teamId.trim() : '';
    if (!UUID_RE.test(teamId)) {
      return jsonResponse(req, 400, { error: 'Invalid team ID.' });
    }

    const { error } = await supabaseAdmin.from('teams').delete().eq('id', teamId);
    if (error) {
      return jsonResponse(req, 500, { error: 'Failed to delete registration record.' });
    }

    return jsonResponse(req, 200, { deletedId: teamId });
  }

  return jsonResponse(req, 405, { error: 'Method not allowed.' });
});
