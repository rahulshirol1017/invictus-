import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Crown,
  Download,
  Eye,
  Filter,
  Loader2,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { EVENT_CONFIG } from '../data/siteData';
import {
  AdminApiError,
  deleteAdminTeamRecord,
  fetchAdminDashboard,
  getSupabaseClient,
  isSupabaseConfigured,
  updateAdminTeamStatus,
} from '../lib/supabase';
import {
  AdminDashboardResponse,
  HackathonDomain,
  REGISTRATION_DOMAINS,
  TEAM_STATUSES,
  TeamRecord,
  TeamStatus,
} from '../types/registration';

function csvSafeCell(value: unknown): string {
  const raw = value === null || value === undefined ? '' : String(value);
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

function downloadTeamsCsv(teams: TeamRecord[]) {
  const headers = [
    'Registration ID',
    'Team Name',
    'Selected Domain',
    'College Name',
    'Branch',
    'Status',
    'Registered At',
    'Leader Name',
    'Leader Email',
    'Leader Mobile',
    'Member 1 Name',
    'Member 1 Email',
    'Member 1 Mobile',
    'Member 2 Name',
    'Member 2 Email',
    'Member 2 Mobile',
    'Member 3 Name',
    'Member 3 Email',
    'Member 3 Mobile',
    'Problem Statement',
    'Proposed Solution',
    'Ideation Description',
  ];

  const rows = teams.map((team) => {
    const members = team.team_members ?? [];
    const leader = members.find((m) => m.is_team_leader) ?? members[0];
    const m1 = members[0];
    const m2 = members[1];
    const m3 = members[2];

    return [
      team.registration_id,
      team.team_name,
      team.selected_domain,
      team.college_name,
      team.branch,
      team.status,
      new Date(team.created_at).toISOString(),
      leader?.full_name ?? '',
      leader?.email ?? '',
      leader?.mobile_number ?? '',
      m1?.full_name ?? '',
      m1?.email ?? '',
      m1?.mobile_number ?? '',
      m2?.full_name ?? '',
      m2?.email ?? '',
      m2?.mobile_number ?? '',
      m3?.full_name ?? '',
      m3?.email ?? '',
      m3?.mobile_number ?? '',
      team.problem_statement,
      team.proposed_solution,
      team.ideation_description,
    ]
      .map(csvSafeCell)
      .join(',');
  });

  const csvContent = [headers.map(csvSafeCell).join(','), ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  anchor.href = url;
  anchor.download = `invictus-registrations-${stamp}.csv`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

const STATUS_BADGE: Record<TeamStatus, string> = {
  Registered: 'bg-[#087FE5] text-white border-[#050505]',
  'Under Review': 'bg-[#FFC247] text-[#050505] border-[#050505]',
  Shortlisted: 'bg-[#008B69] text-white border-[#050505]',
  'Not Shortlisted': 'bg-[#FF4B18] text-white border-[#050505]',
};

export function AdminPortal() {
  const configured = isSupabaseConfigured();
  const supabase = getSupabaseClient();

  const [checkingSession, setCheckingSession] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [dashboard, setDashboard] = useState<AdminDashboardResponse | null>(null);
  const dashboardRef = useRef<AdminDashboardResponse | null>(null);
  const [loadingData, setLoadingData] = useState(false);
  const [actionError, setActionError] = useState('');
  const [actionBanner, setActionBanner] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'ALL' | HackathonDomain>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | TeamStatus>('ALL');

  const [selectedTeamId, setSelectedTeamId] = useState<string | null>(null);
  const [updatingTeamId, setUpdatingTeamId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Set noindex meta while private portal is mounted
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    return () => {
      document.head.removeChild(meta);
    };
  }, []);

  const loadDashboardData = useCallback(async (token: string): Promise<boolean> => {
    setLoadingData(true);
    setActionError('');
    try {
      const data = await fetchAdminDashboard(token);
      dashboardRef.current = data;
      setDashboard(data);
      setAuthError('');
      return true;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to load dashboard data.';
      const isAuthFailure =
        (err instanceof AdminApiError && (err.status === 401 || err.status === 403)) ||
        msg.toLowerCase().includes('forbidden') ||
        msg.toLowerCase().includes('session');

      const displayMessage =
        err instanceof AdminApiError && err.status === 403
          ? `Authentication succeeded, but administrator access was denied: ${msg}`
          : msg;

      setActionError(displayMessage);

      if (isAuthFailure || !dashboardRef.current) {
        await supabase?.auth.signOut();
        setAccessToken(null);
        dashboardRef.current = null;
        setDashboard(null);
        setAuthError(displayMessage);
      }
      return false;
    } finally {
      setLoadingData(false);
    }
  }, [supabase]);

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      if (!supabase) {
        setCheckingSession(false);
        return;
      }
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!cancelled && session?.access_token) {
        setAccessToken(session.access_token);
        await loadDashboardData(session.access_token);
      }
      if (!cancelled) {
        setCheckingSession(false);
      }
    };
    init();

    const sub = supabase?.auth.onAuthStateChange((_event, session) => {
      if (!session?.access_token) {
        setAccessToken(null);
        dashboardRef.current = null;
        setDashboard(null);
      } else {
        setAccessToken(session.access_token);
      }
    });

    return () => {
      cancelled = true;
      sub?.data.subscription.unsubscribe();
    };
  }, [supabase, loadDashboardData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || authLoading) return;

    setAuthError('');
    setAuthLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error || !data.session?.access_token) {
        setAuthError(error?.message || 'Authentication failed.');
        return;
      }

      setAccessToken(data.session.access_token);
      const loaded = await loadDashboardData(data.session.access_token);
      if (loaded) {
        setPassword('');
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase?.auth.signOut();
    setAccessToken(null);
    dashboardRef.current = null;
    setDashboard(null);
    setSelectedTeamId(null);
    setAuthError('');
  };

  const handleStatusChange = async (team: TeamRecord, newStatus: TeamStatus) => {
    if (!accessToken || updatingTeamId) return;
    if (team.status === newStatus) return;

    setActionError('');
    setActionBanner('');
    setUpdatingTeamId(team.id);

    try {
      await updateAdminTeamStatus(accessToken, team.id, newStatus);
      await loadDashboardData(accessToken);
      setActionBanner(`Updated ${team.registration_id} (${team.team_name}) to "${newStatus}".`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Status update failed.');
    } finally {
      setUpdatingTeamId(null);
    }
  };

  const handleDeleteTeam = async (team: TeamRecord) => {
    if (!accessToken || updatingTeamId) return;
    setActionError('');
    setActionBanner('');
    setUpdatingTeamId(team.id);

    try {
      await deleteAdminTeamRecord(accessToken, team.id);
      if (selectedTeamId === team.id) setSelectedTeamId(null);
      setConfirmDeleteId(null);
      await loadDashboardData(accessToken);
      setActionBanner(`Deleted record ${team.registration_id} (${team.team_name}).`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Failed to delete registration.');
    } finally {
      setUpdatingTeamId(null);
    }
  };

  const filteredTeams = useMemo(() => {
    const all = dashboard?.teams ?? [];
    const q = searchQuery.trim().toLowerCase();

    return all.filter((team) => {
      if (domainFilter !== 'ALL' && team.selected_domain !== domainFilter) return false;
      if (statusFilter !== 'ALL' && team.status !== statusFilter) return false;
      if (!q) return true;
      return (
        team.team_name.toLowerCase().includes(q) ||
        team.registration_id.toLowerCase().includes(q) ||
        team.college_name.toLowerCase().includes(q)
      );
    });
  }, [dashboard?.teams, searchQuery, domainFilter, statusFilter]);

  const selectedTeam = useMemo(
    () => (dashboard?.teams ?? []).find((t) => t.id === selectedTeamId) ?? null,
    [dashboard?.teams, selectedTeamId]
  );

  // Unconfigured Environment State
  if (!configured) {
    return (
      <div className="min-h-screen bg-[#071426] text-[#F5EED8] flex items-center justify-center p-4">
        <div className="w-full max-w-lg border-3 border-[#F5EED8] bg-[#050505] p-6 sm:p-8 shadow-[8px_8px_0_0_#FF4B18] space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.18em] text-[#FFC247]">
            <Lock className="size-4" />
            <span>INVICTUS ORGANISER DESK</span>
          </div>
          <h1 className="font-display text-3xl uppercase text-white">
            SUPABASE CONFIGURATION REQUIRED
          </h1>
          <p className="font-serif text-sm text-[#F5EED8]/80 leading-relaxed">
            Configure <code>VITE_SUPABASE_URL</code> and{' '}
            <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> in your environment and deploy the SQL
            migrations and Edge Functions to activate the organiser console.
          </p>
        </div>
      </div>
    );
  }

  // Loading Session Check
  if (checkingSession) {
    return (
      <div className="min-h-screen bg-[#071426] text-[#F5EED8] flex items-center justify-center p-4 font-mono text-xs">
        <div className="flex items-center gap-3 border-2 border-[#FFC247] bg-[#050505] px-5 py-3 shadow-[4px_4px_0_0_#050505]">
          <Loader2 className="size-4 animate-spin text-[#FFC247]" />
          <span className="uppercase tracking-widest">VERIFYING ORGANISER SESSION...</span>
        </div>
      </div>
    );
  }

  // Admin Authentication Gate (No public signup!)
  if (!accessToken || !dashboard) {
    return (
      <div className="min-h-screen bg-[#071426] text-[#F5EED8] flex items-center justify-center p-4">
        <div className="w-full max-w-md border-3 border-[#F5EED8] bg-[#050505] p-6 sm:p-8 shadow-[8px_8px_0_0_#FF4B18] space-y-6">
          <div className="space-y-2 border-b border-white/15 pb-4">
            <div className="inline-flex items-center gap-2 border border-[#FFC247] bg-[#071426] px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.18em] text-[#FFC247]">
              <ShieldCheck className="size-3.5" />
              <span>RESTRICTED ORGANISER ACCESS</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white">
              {EVENT_CONFIG.shortMark} ADMIN SIGN IN
            </h1>
            <p className="font-serif text-sm text-[#F5EED8]/75">
              Sign in with an authorised INVICTUS administrator account. Access is verified on the
              server via Supabase Auth and <code>admin_profiles</code>.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
            {authError && (
              <div
                role="alert"
                className="border-2 border-[#FF4B18] bg-[#FF4B18]/15 px-3.5 py-2.5 text-[#FFC247] font-bold"
              >
                {authError}
              </div>
            )}

            <label className="block space-y-1.5">
              <span className="uppercase font-bold text-[#FFC247]">Admin Email</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="organiser@domain.com"
                className="w-full border border-[#F5EED8]/30 bg-[#071426] px-3 py-2.5 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="uppercase font-bold text-[#FFC247]">Password</span>
              <input
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full border border-[#F5EED8]/30 bg-[#071426] px-3 py-2.5 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full inline-flex items-center justify-center gap-2 border-2 border-[#050505] bg-[#FFC247] px-5 py-3 font-mono text-xs font-black uppercase tracking-wider text-[#050505] hover:bg-white disabled:opacity-60 transition-colors cursor-pointer"
            >
              {authLoading && <Loader2 className="size-4 animate-spin" />}
              <span>{authLoading ? 'AUTHENTICATING...' : 'SIGN IN TO CONSOLE'}</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  const { stats, admin } = dashboard;
  const shortlistFull = stats.shortlistedCount >= 16;
  const shortlistProgressPct = Math.min(100, Math.round((stats.shortlistedCount / 16) * 100));

  return (
    <div className="min-h-screen bg-[#F5EED8] text-[#050505] font-sans">
      {/* Top Admin Bar */}
      <header className="sticky top-0 z-30 border-b-3 border-[#050505] bg-[#071426] text-[#F5EED8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center border-2 border-[#FFC247] bg-[#050505] px-2.5 py-1 font-pixel text-[10px] text-[#FFC247]">
              {EVENT_CONFIG.shortMark}
            </span>
            <div>
              <p className="font-mono text-xs font-black uppercase tracking-wider text-white">
                ORGANISER REGISTRATION &amp; SHORTLIST CONSOLE
              </p>
              <p className="font-mono text-[10px] text-[#F5EED8]/70 uppercase">
                SIGNED IN: {admin.full_name} ({admin.role})
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-black uppercase">
            <button
              type="button"
              onClick={() => accessToken && loadDashboardData(accessToken)}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 border border-[#F5EED8]/35 bg-[#050505] px-3 py-1.5 text-[#F5EED8] hover:border-[#FFC247] hover:text-[#FFC247] disabled:opacity-60 cursor-pointer"
            >
              <RefreshCw className={`size-3.5 ${loadingData ? 'animate-spin' : ''}`} />
              <span>REFRESH</span>
            </button>

            <button
              type="button"
              onClick={() => downloadTeamsCsv(filteredTeams)}
              disabled={filteredTeams.length === 0}
              className="inline-flex items-center gap-1.5 border border-[#050505] bg-[#FFC247] px-3 py-1.5 text-[#050505] hover:bg-white disabled:opacity-50 cursor-pointer"
            >
              <Download className="size-3.5" />
              <span>EXPORT CSV ({filteredTeams.length})</span>
            </button>

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 border border-[#FF4B18] bg-[#FF4B18]/15 px-3 py-1.5 text-[#FFC247] hover:bg-[#FF4B18] hover:text-white transition-colors cursor-pointer"
            >
              <LogOut className="size-3.5" />
              <span>SIGN OUT</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Feedback Banners */}
        {actionError && (
          <div
            role="alert"
            className="border-2 border-[#050505] bg-[#FF4B18] text-white px-4 py-3 font-mono text-xs font-bold flex items-center justify-between gap-3 shadow-[4px_4px_0_0_#050505]"
          >
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="size-4 shrink-0" />
              <span>{actionError}</span>
            </span>
            <button type="button" onClick={() => setActionError('')} className="cursor-pointer">
              <X className="size-4" />
            </button>
          </div>
        )}

        {actionBanner && (
          <div className="border-2 border-[#050505] bg-[#008B69] text-white px-4 py-3 font-mono text-xs font-bold flex items-center justify-between gap-3 shadow-[4px_4px_0_0_#050505]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="size-4 shrink-0" />
              <span>{actionBanner}</span>
            </span>
            <button type="button" onClick={() => setActionBanner('')} className="cursor-pointer">
              <X className="size-4" />
            </button>
          </div>
        )}

        {/* Primary KPI & Shortlist Progress Grid */}
        <section aria-label="Registration statistics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border-2 border-[#050505] bg-white p-5 shadow-[4px_4px_0_0_#050505]">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#050505]/65">
              TOTAL REGISTERED TEAMS
            </p>
            <p className="mt-2 font-display text-4xl text-[#050505] tabular-nums">
              {stats.totalTeams}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#050505]/70">
              Registered: {stats.registeredCount} · Review: {stats.underReviewCount}
            </p>
          </div>

          <div className="border-2 border-[#050505] bg-white p-5 shadow-[4px_4px_0_0_#050505]">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#050505]/65">
              TOTAL REGISTERED STUDENTS
            </p>
            <p className="mt-2 font-display text-4xl text-[#087FE5] tabular-nums">
              {stats.totalStudents}
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#050505]/70">
              Exactly 3 students per squad
            </p>
          </div>

          <div className="border-2 border-[#050505] bg-white p-5 shadow-[4px_4px_0_0_#050505]">
            <div className="flex items-center justify-between gap-2">
              <p className="font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#050505]/65">
                SHORTLISTED TEAMS
              </p>
              <Award className="size-4 text-[#008B69]" />
            </div>
            <p className="mt-2 font-display text-4xl text-[#008B69] tabular-nums">
              {stats.shortlistedCount} <span className="text-xl text-[#050505]/50">/ 16</span>
            </p>
            <div className="mt-2 h-2 w-full border border-[#050505] bg-[#F5EED8]">
              <div
                className="h-full bg-[#008B69] transition-all duration-300"
                style={{ width: `${shortlistProgressPct}%` }}
              />
            </div>
          </div>

          <div
            className={`border-2 border-[#050505] p-5 shadow-[4px_4px_0_0_#050505] ${
              shortlistFull ? 'bg-[#FFC247]' : 'bg-[#FFF8E7]'
            }`}
          >
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.16em] text-[#050505]/75">
              REMAINING SHORTLIST SLOTS
            </p>
            <p className="mt-2 font-display text-4xl text-[#050505] tabular-nums">
              {stats.remainingShortlistSlots}{' '}
              <span className="text-xl text-[#050505]/55">OUT OF 16</span>
            </p>
            <p className="mt-1 font-mono text-[11px] font-bold text-[#050505]">
              {shortlistFull
                ? 'SHORTLIST FULL (16/16 LOCKED)'
                : `Not Shortlisted: ${stats.notShortlistedCount}`}
            </p>
          </div>
        </section>

        {/* Domain Breakdown */}
        <section
          aria-label="Domain-wise statistics"
          className="border-2 border-[#050505] bg-white p-5 shadow-[4px_4px_0_0_#050505]"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-4 border-b border-[#050505]/15">
            <h2 className="font-mono text-xs font-black uppercase tracking-[0.16em] text-[#050505]">
              DOMAIN-WISE REGISTRATION BREAKDOWN (4 DOMAINS)
            </h2>
            <span className="font-mono text-[11px] font-bold text-[#050505]/65">
              OPEN REGISTRATION · FINAL 16 SELECTED POST-IDEATION
            </span>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {REGISTRATION_DOMAINS.map((domain) => {
              const count = stats.domainCounts[domain] ?? 0;
              const pct =
                stats.totalTeams > 0 ? Math.round((count / stats.totalTeams) * 100) : 0;
              return (
                <div key={domain} className="border border-[#050505]/25 bg-[#FFF8E7] p-3.5">
                  <p className="font-mono text-[10px] font-black uppercase tracking-wider text-[#FF4B18]">
                    {domain}
                  </p>
                  <div className="mt-1 flex items-baseline justify-between">
                    <span className="font-display text-3xl text-[#050505] tabular-nums">
                      {count}
                    </span>
                    <span className="font-mono text-[11px] font-bold text-[#050505]/65 tabular-nums">
                      {pct}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Search & Filters */}
        <section
          aria-label="Filter registrations"
          className="border-2 border-[#050505] bg-[#FFF8E7] p-4 sm:p-5 shadow-[4px_4px_0_0_#050505] space-y-4"
        >
          <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr]">
            <label className="relative block">
              <span className="sr-only">Search by Team Name or Registration ID</span>
              <Search className="size-4 text-[#050505]/55 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Team Name, INV-ID, or College..."
                className="w-full border-2 border-[#050505] bg-white pl-9 pr-3 py-2 font-mono text-xs text-[#050505] placeholder:text-[#050505]/45 focus:border-[#087FE5] focus:outline-none"
              />
            </label>

            <div className="flex items-center gap-2 border-2 border-[#050505] bg-white px-3 py-2">
              <Filter className="size-3.5 text-[#FF4B18] shrink-0" />
              <select
                aria-label="Filter by Domain"
                value={domainFilter}
                onChange={(e) => setDomainFilter(e.target.value as 'ALL' | HackathonDomain)}
                className="w-full bg-transparent font-mono text-xs font-bold uppercase text-[#050505] focus:outline-none cursor-pointer"
              >
                <option value="ALL">ALL DOMAINS</option>
                {REGISTRATION_DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2 border-2 border-[#050505] bg-white px-3 py-2">
              <Users className="size-3.5 text-[#087FE5] shrink-0" />
              <select
                aria-label="Filter by Status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'ALL' | TeamStatus)}
                className="w-full bg-transparent font-mono text-xs font-bold uppercase text-[#050505] focus:outline-none cursor-pointer"
              >
                <option value="ALL">ALL STATUSES</option>
                {TEAM_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#050505]/75">
            <span>
              SHOWING <strong>{filteredTeams.length}</strong> OF{' '}
              <strong>{stats.totalTeams}</strong> TEAMS
            </span>
            {(searchQuery || domainFilter !== 'ALL' || statusFilter !== 'ALL') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDomainFilter('ALL');
                  setStatusFilter('ALL');
                }}
                className="underline font-bold text-[#FF4B18] cursor-pointer"
              >
                RESET FILTERS
              </button>
            )}
          </div>
        </section>

        {/* Registrations Table */}
        <section
          aria-label="Team registrations list"
          className="border-2 border-[#050505] bg-white shadow-[5px_5px_0_0_#050505] overflow-hidden"
        >
          {filteredTeams.length === 0 ? (
            <div className="p-12 text-center space-y-2">
              <p className="font-mono text-sm font-black uppercase text-[#050505]">
                {stats.totalTeams === 0
                  ? 'NO TEAM REGISTRATIONS YET'
                  : 'NO TEAMS MATCH CURRENT FILTERS'}
              </p>
              <p className="font-serif text-sm text-[#050505]/70">
                {stats.totalTeams === 0
                  ? 'New team registrations submitted through the website will appear here in real time.'
                  : 'Try clearing your search term or status/domain filters.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-[#050505] bg-[#071426] text-[#FFC247] uppercase text-[10px] tracking-wider">
                    <th className="py-3 px-4">REG ID</th>
                    <th className="py-3 px-4">TEAM &amp; COLLEGE</th>
                    <th className="py-3 px-4">DOMAIN</th>
                    <th className="py-3 px-4">LEADER CONTACT</th>
                    <th className="py-3 px-4">STATUS</th>
                    <th className="py-3 px-4 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#050505]/15">
                  {filteredTeams.map((team) => {
                    const leader =
                      team.team_members?.find((m) => m.is_team_leader) ?? team.team_members?.[0];
                    const busy = updatingTeamId === team.id;
                    const disableShortlist = shortlistFull && team.status !== 'Shortlisted';

                    return (
                      <tr key={team.id} className="hover:bg-[#FFF8E7] transition-colors">
                        <td className="py-3.5 px-4 font-black tabular-nums whitespace-nowrap text-[#050505]">
                          {team.registration_id}
                        </td>
                        <td className="py-3.5 px-4 min-w-[200px]">
                          <p className="font-sans text-sm font-black text-[#050505]">
                            {team.team_name}
                          </p>
                          <p className="text-[11px] text-[#050505]/70">
                            {team.college_name} · {team.branch}
                          </p>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap font-bold">
                          {team.selected_domain}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          {leader ? (
                            <div>
                              <p className="font-bold text-[#050505]">{leader.full_name}</p>
                              <p className="text-[11px] text-[#050505]/70 tabular-nums">
                                {leader.mobile_number}
                              </p>
                            </div>
                          ) : (
                            '—'
                          )}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block border px-2 py-0.5 text-[10px] font-black uppercase ${
                              STATUS_BADGE[team.status]
                            }`}
                          >
                            {team.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {team.status !== 'Shortlisted' ? (
                              <button
                                type="button"
                                disabled={busy || disableShortlist}
                                onClick={() => handleStatusChange(team, 'Shortlisted')}
                                title={
                                  disableShortlist
                                    ? '16-team shortlist capacity reached'
                                    : 'Shortlist this team'
                                }
                                className="border border-[#050505] bg-[#008B69] px-2 py-1 text-[10px] font-black uppercase text-white hover:bg-[#050505] disabled:opacity-40 cursor-pointer"
                              >
                                SHORTLIST
                              </button>
                            ) : (
                              <button
                                type="button"
                                disabled={busy}
                                onClick={() => handleStatusChange(team, 'Not Shortlisted')}
                                className="border border-[#050505] bg-[#FF4B18] px-2 py-1 text-[10px] font-black uppercase text-white hover:bg-[#050505] disabled:opacity-40 cursor-pointer"
                              >
                                UNLIST
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => setSelectedTeamId(team.id)}
                              className="inline-flex items-center gap-1 border border-[#050505] bg-[#FFC247] px-2.5 py-1 text-[10px] font-black uppercase text-[#050505] hover:bg-white cursor-pointer"
                            >
                              <Eye className="size-3" />
                              <span>DETAILS</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Individual Team Details Modal */}
      {selectedTeam && (
        <div
          onClick={() => {
            setSelectedTeamId(null);
            setConfirmDeleteId(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Team Details: ${selectedTeam.team_name}`}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border-3 border-[#050505] bg-[#F5EED8] text-[#050505] shadow-[8px_8px_0_0_#050505]"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#050505] bg-[#071426] px-5 py-3 text-white">
              <div className="flex items-center gap-3 font-mono text-xs font-black uppercase">
                <span className="bg-[#FFC247] text-[#050505] px-2 py-0.5 tabular-nums">
                  {selectedTeam.registration_id}
                </span>
                <span>{selectedTeam.team_name}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedTeamId(null);
                  setConfirmDeleteId(null);
                }}
                aria-label="Close team details"
                className="size-7 border border-white/40 flex items-center justify-center hover:bg-[#FFC247] hover:text-[#050505] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
              {/* Team Summary Header */}
              <div className="grid sm:grid-cols-2 gap-4 border-2 border-[#050505] bg-white p-4 font-mono text-xs">
                <div>
                  <p className="text-[10px] text-[#050505]/60 uppercase">College &amp; Branch</p>
                  <p className="font-bold text-[#050505] mt-0.5">
                    {selectedTeam.college_name} — {selectedTeam.branch}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-[#050505]/60 uppercase">
                    Selected Domain &amp; Registered At
                  </p>
                  <p className="font-bold text-[#FF4B18] mt-0.5">
                    {selectedTeam.selected_domain} ·{' '}
                    {new Date(selectedTeam.created_at).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* Status Management Control */}
              <div className="border-2 border-[#050505] bg-[#FFF8E7] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-black uppercase tracking-wider text-[#050505]">
                    REGISTRATION STATUS &amp; SHORTLISTING ({stats.shortlistedCount}/16 USED)
                  </p>
                  <span
                    className={`border px-2 py-0.5 font-mono text-[10px] font-black uppercase ${
                      STATUS_BADGE[selectedTeam.status]
                    }`}
                  >
                    CURRENT: {selectedTeam.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TEAM_STATUSES.map((statusOption) => {
                    const active = selectedTeam.status === statusOption;
                    const blockedByCap =
                      statusOption === 'Shortlisted' &&
                      shortlistFull &&
                      selectedTeam.status !== 'Shortlisted';
                    const busy = updatingTeamId === selectedTeam.id;

                    return (
                      <button
                        key={statusOption}
                        type="button"
                        disabled={active || blockedByCap || busy}
                        onClick={() => handleStatusChange(selectedTeam, statusOption)}
                        className={`border-2 border-[#050505] px-3 py-1.5 font-mono text-xs font-black uppercase transition-colors cursor-pointer disabled:opacity-45 ${
                          active
                            ? 'bg-[#050505] text-[#FFC247]'
                            : 'bg-white text-[#050505] hover:bg-[#FFC247]'
                        }`}
                      >
                        {statusOption}
                      </button>
                    );
                  })}
                </div>
                {shortlistFull && selectedTeam.status !== 'Shortlisted' && (
                  <p className="font-mono text-[11px] font-bold text-[#FF4B18]">
                    All 16 shortlist slots are occupied. Mark another team as Not Shortlisted before
                    shortlisting this team.
                  </p>
                )}
              </div>

              {/* Three Members */}
              <div className="space-y-3">
                <h3 className="font-mono text-xs font-black uppercase tracking-wider text-[#050505]">
                  TEAM MEMBERS ({selectedTeam.team_members?.length ?? 0} / 3)
                </h3>
                <div className="grid sm:grid-cols-3 gap-3">
                  {(selectedTeam.team_members ?? []).map((member) => (
                    <div
                      key={member.id}
                      className={`border-2 border-[#050505] p-3.5 font-mono text-xs space-y-1.5 ${
                        member.is_team_leader ? 'bg-[#FFC247]/35' : 'bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-sans text-sm font-black text-[#050505]">
                          {member.full_name}
                        </span>
                        {member.is_team_leader && (
                          <span className="inline-flex items-center gap-1 border border-[#050505] bg-[#050505] px-1.5 py-0.5 text-[9px] font-black uppercase text-[#FFC247]">
                            <Crown className="size-2.5" />
                            <span>LEADER</span>
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-[#050505]/80 break-all">{member.email}</p>
                      <p className="text-[11px] font-bold text-[#050505] tabular-nums">
                        {member.mobile_number}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ideation Details */}
              <div className="space-y-3">
                <div className="border-2 border-[#050505] bg-white p-4 space-y-1.5">
                  <p className="font-mono text-[10px] font-black uppercase tracking-wider text-[#FF4B18]">
                    PROBLEM STATEMENT
                  </p>
                  <p className="font-serif text-sm text-[#050505] leading-relaxed whitespace-pre-wrap">
                    {selectedTeam.problem_statement}
                  </p>
                </div>

                <div className="border-2 border-[#050505] bg-white p-4 space-y-1.5">
                  <p className="font-mono text-[10px] font-black uppercase tracking-wider text-[#087FE5]">
                    PROPOSED SOLUTION
                  </p>
                  <p className="font-serif text-sm text-[#050505] leading-relaxed whitespace-pre-wrap">
                    {selectedTeam.proposed_solution}
                  </p>
                </div>

                <div className="border-2 border-[#050505] bg-white p-4 space-y-1.5">
                  <p className="font-mono text-[10px] font-black uppercase tracking-wider text-[#008B69]">
                    IDEATION DESCRIPTION
                  </p>
                  <p className="font-serif text-sm text-[#050505] leading-relaxed whitespace-pre-wrap">
                    {selectedTeam.ideation_description}
                  </p>
                </div>
              </div>

              {/* Explicit Delete Control (Strict Confirmation Required) */}
              <div className="border-t-2 border-[#050505]/20 pt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                {confirmDeleteId === selectedTeam.id ? (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#FF4B18]">
                      PERMANENTLY DELETE {selectedTeam.registration_id}?
                    </span>
                    <button
                      type="button"
                      disabled={updatingTeamId === selectedTeam.id}
                      onClick={() => handleDeleteTeam(selectedTeam)}
                      className="inline-flex items-center gap-1 border-2 border-[#050505] bg-[#FF4B18] px-3 py-1 font-black uppercase text-white cursor-pointer"
                    >
                      <XCircle className="size-3.5" />
                      <span>CONFIRM DELETE</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className="border border-[#050505] bg-white px-3 py-1 font-bold uppercase cursor-pointer"
                    >
                      CANCEL
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(selectedTeam.id)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[#FF4B18] hover:underline cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                    <span>DELETE INVALID RECORD</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setSelectedTeamId(null);
                    setConfirmDeleteId(null);
                  }}
                  className="border-2 border-[#050505] bg-[#050505] px-4 py-1.5 font-black uppercase text-[#FFC247] hover:bg-[#FFC247] hover:text-[#050505] transition-colors cursor-pointer"
                >
                  CLOSE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default AdminPortal;
