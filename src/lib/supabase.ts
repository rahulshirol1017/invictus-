import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type {
  AdminDashboardResponse,
  RegistrationSubmissionPayload,
  RegistrationSuccessResult,
  TeamStatus,
} from '../types/registration';

const DEFAULT_PRIVATE_ADMIN_PATH = '/__invictus-admin-desk';

function readEnv(key: string): string {
  const val = import.meta.env[key];
  return typeof val === 'string' ? val.trim() : '';
}

const SUPABASE_URL = readEnv('VITE_SUPABASE_URL');
const SUPABASE_PUBLISHABLE_KEY =
  readEnv('VITE_SUPABASE_PUBLISHABLE_KEY') || readEnv('VITE_SUPABASE_ANON_KEY');

export function getAdminPortalPath(): string {
  const configured = readEnv('VITE_ADMIN_PORTAL_PATH');
  if (!configured) return DEFAULT_PRIVATE_ADMIN_PATH;
  const normalized = '/' + configured.replace(/^\/+|\/+$/g, '');
  return normalized || DEFAULT_PRIVATE_ADMIN_PATH;
}

export function isSupabaseConfigured(): boolean {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return false;
  if (
    SUPABASE_URL.includes('YOUR_PROJECT_REF') ||
    SUPABASE_PUBLISHABLE_KEY.includes('YOUR_SUPABASE')
  ) {
    return false;
  }
  try {
    const parsed = new URL(SUPABASE_URL);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

let cachedClient: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  if (!cachedClient) {
    cachedClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
        storageKey: 'invictus_org_session',
        storage: typeof window !== 'undefined' ? window.sessionStorage : undefined,
      },
    });
  }
  return cachedClient;
}

export async function submitTeamRegistration(
  payload: RegistrationSubmissionPayload
): Promise<RegistrationSuccessResult> {
  if (!isSupabaseConfigured()) {
    throw new Error(
      'Registration backend is not configured yet. Please configure VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in your environment and deploy the Supabase migration and Edge Functions.'
    );
  }

  const endpoint = `${SUPABASE_URL.replace(/\/+$/, '')}/functions/v1/register-team`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    // fallback handled below
  }

  if (!res.ok) {
    const message =
      typeof data.error === 'string' && data.error.trim().length > 0
        ? data.error
        : `Registration request failed (${res.status}).`;
    throw new Error(message);
  }

  return data as unknown as RegistrationSuccessResult;
}

export class AdminApiError extends Error {
  status?: number;
  isNetworkError: boolean;

  constructor(message: string, status?: number, isNetworkError = false) {
    super(message);
    this.name = 'AdminApiError';
    this.status = status;
    this.isNetworkError = isNetworkError;
  }
}

async function callAdminEndpoint<T>(
  method: 'GET' | 'PATCH' | 'DELETE',
  accessToken: string,
  body?: Record<string, unknown>
): Promise<T> {
  if (!isSupabaseConfigured()) {
    throw new AdminApiError('Supabase environment variables are not configured.');
  }

  const endpoint = `${SUPABASE_URL.replace(/\/+$/, '')}/functions/v1/admin-portal`;

  let res: Response;
  try {
    res = await fetch(endpoint, {
      method,
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${accessToken}`,
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (err) {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'this origin';
    const detail = err instanceof Error && err.message ? ` (${err.message})` : '';
    throw new AdminApiError(
      `Unable to reach admin-portal from ${origin}${detail}. Check your network connection and verify that ${origin} is included in the Supabase ALLOWED_ORIGIN secret.`,
      undefined,
      true
    );
  }

  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    // fallback below
  }

  if (!res.ok) {
    const message =
      typeof data.error === 'string' && data.error.trim().length > 0
        ? data.error
        : `Admin request failed (${res.status}).`;
    throw new AdminApiError(message, res.status);
  }

  return data as T;
}

export function fetchAdminDashboard(accessToken: string): Promise<AdminDashboardResponse> {
  return callAdminEndpoint<AdminDashboardResponse>('GET', accessToken);
}

export function updateAdminTeamStatus(
  accessToken: string,
  teamId: string,
  status: TeamStatus
): Promise<{
  updated: {
    id: string;
    registration_id: string;
    status: TeamStatus;
    updated_at: string;
    shortlisted_count: number;
  };
}> {
  return callAdminEndpoint('PATCH', accessToken, { teamId, status });
}

export function deleteAdminTeamRecord(
  accessToken: string,
  teamId: string
): Promise<{ deletedId: string }> {
  return callAdminEndpoint('DELETE', accessToken, { teamId });
}
