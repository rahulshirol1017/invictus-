import { createClient } from 'npm:@supabase/supabase-js@2';

const ALLOWED_DOMAINS = new Set([
  'Healthcare',
  'Open Innovation',
  'AI/ML',
  'Education',
]);

interface IncomingMember {
  fullName?: unknown;
  email?: unknown;
  mobileNumber?: unknown;
  isTeamLeader?: unknown;
}

interface IncomingPayload {
  teamName?: unknown;
  collegeName?: unknown;
  branch?: unknown;
  selectedDomain?: unknown;
  problemStatement?: unknown;
  proposedSolution?: unknown;
  ideationDescription?: unknown;
  members?: unknown;
  website?: unknown; // optional anti-bot honeypot
}

function buildCorsHeaders(req: Request): Record<string, string> {
  const configured = Deno.env.get('ALLOWED_ORIGIN')?.trim();
  const requestOrigin = req.headers.get('origin') ?? '';
  let allowOrigin = '*';

  if (configured) {
    const allowedList = configured
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    if (allowedList.includes(requestOrigin)) {
      allowOrigin = requestOrigin;
    } else if (allowedList.length > 0) {
      allowOrigin = allowedList[0];
    }
  } else if (requestOrigin) {
    allowOrigin = requestOrigin;
  }

  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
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

function cleanText(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\s+/g, ' ').trim();
}

function cleanMultilineText(val: unknown): string {
  if (typeof val !== 'string') return '';
  return val.replace(/\r\n/g, '\n').trim();
}

function normalizeMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: buildCorsHeaders(req) });
  }

  if (req.method !== 'POST') {
    return jsonResponse(req, 405, { error: 'Method not allowed.' });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse(req, 500, {
      error: 'Server registration configuration is incomplete.',
    });
  }

  let payload: IncomingPayload;
  try {
    payload = (await req.json()) as IncomingPayload;
  } catch {
    return jsonResponse(req, 400, { error: 'Invalid JSON request body.' });
  }

  // Honeypot check
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return jsonResponse(req, 400, { error: 'Invalid submission.' });
  }

  const teamName = cleanText(payload.teamName);
  const collegeName = cleanText(payload.collegeName);
  const branch = cleanText(payload.branch);
  const selectedDomain = cleanText(payload.selectedDomain);
  const problemStatement = cleanMultilineText(payload.problemStatement);
  const proposedSolution = cleanMultilineText(payload.proposedSolution);
  const ideationDescription = cleanMultilineText(payload.ideationDescription);

  if (teamName.length < 2 || teamName.length > 100) {
    return jsonResponse(req, 400, { error: 'Team name must be between 2 and 100 characters.' });
  }
  if (collegeName.length < 2 || collegeName.length > 160) {
    return jsonResponse(req, 400, { error: 'College name must be between 2 and 160 characters.' });
  }
  if (branch.length < 2 || branch.length > 100) {
    return jsonResponse(req, 400, { error: 'Branch must be between 2 and 100 characters.' });
  }
  if (!ALLOWED_DOMAINS.has(selectedDomain)) {
    return jsonResponse(req, 400, {
      error: 'Selected domain must be one of: Healthcare, Open Innovation, AI/ML, Education.',
    });
  }
  if (problemStatement.length < 10 || problemStatement.length > 1500) {
    return jsonResponse(req, 400, {
      error: 'Problem statement must be between 10 and 1500 characters.',
    });
  }
  if (proposedSolution.length < 10 || proposedSolution.length > 2000) {
    return jsonResponse(req, 400, {
      error: 'Proposed solution must be between 10 and 2000 characters.',
    });
  }
  if (ideationDescription.length < 15 || ideationDescription.length > 3000) {
    return jsonResponse(req, 400, {
      error: 'Ideation description must be between 15 and 3000 characters.',
    });
  }

  if (!Array.isArray(payload.members) || payload.members.length !== 3) {
    return jsonResponse(req, 400, {
      error: 'Exactly three (3) team members are required.',
    });
  }

  const sanitizedMembers: {
    full_name: string;
    email: string;
    mobile_number: string;
    is_team_leader: boolean;
  }[] = [];

  const seenEmails = new Set<string>();
  const seenMobiles = new Set<string>();
  let leaderCount = 0;

  for (let i = 0; i < 3; i++) {
    const raw = payload.members[i] as IncomingMember;
    const fullName = cleanText(raw?.fullName);
    const email = cleanText(raw?.email).toLowerCase();
    const mobile = normalizeMobile(cleanText(raw?.mobileNumber));
    const isLeader = Boolean(raw?.isTeamLeader);

    if (fullName.length < 2 || fullName.length > 100) {
      return jsonResponse(req, 400, {
        error: `Member ${i + 1}: full name must be between 2 and 100 characters.`,
      });
    }
    if (!EMAIL_RE.test(email)) {
      return jsonResponse(req, 400, {
        error: `Member ${i + 1}: please provide a valid email address.`,
      });
    }
    if (!/^\d{10,15}$/.test(mobile)) {
      return jsonResponse(req, 400, {
        error: `Member ${i + 1}: please provide a valid 10-digit mobile number.`,
      });
    }
    if (seenEmails.has(email)) {
      return jsonResponse(req, 400, {
        error: 'Each of the three team members must have a distinct email address.',
      });
    }
    if (seenMobiles.has(mobile)) {
      return jsonResponse(req, 400, {
        error: 'Each of the three team members must have a distinct mobile number.',
      });
    }

    seenEmails.add(email);
    seenMobiles.add(mobile);
    if (isLeader) leaderCount += 1;

    sanitizedMembers.push({
      full_name: fullName,
      email,
      mobile_number: mobile,
      is_team_leader: isLeader,
    });
  }

  if (leaderCount !== 1) {
    return jsonResponse(req, 400, {
      error: 'Please identify exactly one member as the team leader.',
    });
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });

  const { data, error } = await supabaseAdmin.rpc('register_team_with_members', {
    p_team_name: teamName,
    p_college_name: collegeName,
    p_branch: branch,
    p_selected_domain: selectedDomain,
    p_problem_statement: problemStatement,
    p_proposed_solution: proposedSolution,
    p_ideation_description: ideationDescription,
    p_members: sanitizedMembers,
  });

  if (error) {
    const msg = error.message || '';
    if (error.code === '23505') {
      if (msg.includes('team_name_normalized')) {
        return jsonResponse(req, 409, {
          error: 'A team with this team name is already registered.',
        });
      }
      if (msg.includes('email_normalized')) {
        return jsonResponse(req, 409, {
          error: 'One of the member email addresses is already registered in another team.',
        });
      }
      if (msg.includes('mobile_normalized')) {
        return jsonResponse(req, 409, {
          error: 'One of the member mobile numbers is already registered in another team.',
        });
      }
      return jsonResponse(req, 409, {
        error: 'Duplicate team or member registration detected.',
      });
    }

    return jsonResponse(req, 400, {
      error: 'Unable to complete registration. Please review your details and try again.',
    });
  }

  const record = Array.isArray(data) ? data[0] : data;
  if (!record || !record.registration_id) {
    return jsonResponse(req, 500, {
      error: 'Registration could not be confirmed. Please try again.',
    });
  }

  return jsonResponse(req, 201, {
    registrationId: record.registration_id,
    teamName: record.team_name,
    selectedDomain: record.selected_domain,
    status: record.status,
    createdAt: record.created_at,
  });
});
