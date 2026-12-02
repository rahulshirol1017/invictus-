export type HackathonDomain =
  | 'Healthcare'
  | 'Open Innovation'
  | 'AI/ML'
  | 'Education';

export const REGISTRATION_DOMAINS: HackathonDomain[] = [
  'Healthcare',
  'Open Innovation',
  'AI/ML',
  'Education',
];

export type TeamStatus =
  | 'Registered'
  | 'Under Review'
  | 'Shortlisted'
  | 'Not Shortlisted';

export const TEAM_STATUSES: TeamStatus[] = [
  'Registered',
  'Under Review',
  'Shortlisted',
  'Not Shortlisted',
];

export interface RegistrationMemberInput {
  fullName: string;
  email: string;
  mobileNumber: string;
  isTeamLeader: boolean;
}

export interface RegistrationSubmissionPayload {
  teamName: string;
  collegeName: string;
  branch: string;
  selectedDomain: HackathonDomain;
  problemStatement: string;
  proposedSolution: string;
  ideationDescription: string;
  members: [
    RegistrationMemberInput,
    RegistrationMemberInput,
    RegistrationMemberInput,
  ];
  website?: string;
}

export interface RegistrationSuccessResult {
  registrationId: string;
  teamName: string;
  selectedDomain: HackathonDomain;
  status: TeamStatus;
  createdAt: string;
}

export interface TeamMemberRecord {
  id: string;
  team_id: string;
  full_name: string;
  email: string;
  mobile_number: string;
  is_team_leader: boolean;
  created_at: string;
}

export interface TeamRecord {
  id: string;
  registration_id: string;
  team_name: string;
  selected_domain: HackathonDomain;
  college_name: string;
  branch: string;
  problem_statement: string;
  proposed_solution: string;
  ideation_description: string;
  status: TeamStatus;
  created_at: string;
  updated_at: string;
  team_members: TeamMemberRecord[];
}

export interface AdminProfileRecord {
  id: string;
  full_name: string;
  role: 'admin' | 'super_admin';
  created_at: string;
}

export interface AdminDashboardStats {
  totalTeams: number;
  totalStudents: number;
  registeredCount: number;
  underReviewCount: number;
  shortlistedCount: number;
  notShortlistedCount: number;
  remainingShortlistSlots: number;
  domainCounts: Record<HackathonDomain, number>;
}

export interface AdminDashboardResponse {
  admin: AdminProfileRecord;
  teams: TeamRecord[];
  stats: AdminDashboardStats;
}
