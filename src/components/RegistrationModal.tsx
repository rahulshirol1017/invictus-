import { useRef, useState } from 'react';
import { Check, CheckCircle2, Copy, Crown, Loader2, ShieldAlert } from 'lucide-react';
import { EVENT_CONFIG } from '../data/siteData';
import { isSupabaseConfigured, submitTeamRegistration } from '../lib/supabase';
import {
  HackathonDomain,
  REGISTRATION_DOMAINS,
  RegistrationMemberInput,
  RegistrationSuccessResult,
} from '../types/registration';

interface RegistrationModalProps {
  onClose: () => void;
}

const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

function normalizePhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

const EMPTY_MEMBER = (isLeader: boolean): RegistrationMemberInput => ({
  fullName: '',
  email: '',
  mobileNumber: '',
  isTeamLeader: isLeader,
});

export function RegistrationModal({ onClose }: RegistrationModalProps) {
  const [teamName, setTeamName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [branch, setBranch] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<HackathonDomain>('Healthcare');

  const [members, setMembers] = useState<
    [RegistrationMemberInput, RegistrationMemberInput, RegistrationMemberInput]
  >([EMPTY_MEMBER(true), EMPTY_MEMBER(false), EMPTY_MEMBER(false)]);

  const [problemStatement, setProblemStatement] = useState('');
  const [proposedSolution, setProposedSolution] = useState('');
  const [ideationDescription, setIdeationDescription] = useState('');
  const [websiteTrap, setWebsiteTrap] = useState('');
  const [fresherConfirmed, setFresherConfirmed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [successResult, setSuccessResult] = useState<RegistrationSuccessResult | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  const inFlightRef = useRef(false);
  const backendConfigured = isSupabaseConfigured();

  const updateMemberField = (
    idx: 0 | 1 | 2,
    field: 'fullName' | 'email' | 'mobileNumber',
    value: string
  ) => {
    setMembers((prev) => {
      const next = [...prev] as [
        RegistrationMemberInput,
        RegistrationMemberInput,
        RegistrationMemberInput,
      ];
      next[idx] = { ...next[idx], [field]: value };
      return next;
    });
  };

  const selectLeader = (leaderIdx: 0 | 1 | 2) => {
    setMembers((prev) => {
      const next = prev.map((m, idx) => ({
        ...m,
        isTeamLeader: idx === leaderIdx,
      })) as [RegistrationMemberInput, RegistrationMemberInput, RegistrationMemberInput];
      return next;
    });
  };

  const validateAndSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || submitting) return;

    const cleanTeamName = teamName.trim();
    const cleanCollege = collegeName.trim();
    const cleanBranch = branch.trim();
    const cleanProblem = problemStatement.trim();
    const cleanSolution = proposedSolution.trim();
    const cleanDesc = ideationDescription.trim();

    if (cleanTeamName.length < 2) {
      setFormError('Please enter a valid Team Name (at least 2 characters).');
      return;
    }
    if (cleanCollege.length < 2) {
      setFormError('Please enter your College Name.');
      return;
    }
    if (cleanBranch.length < 2) {
      setFormError('Please enter your Branch / Department.');
      return;
    }

    const emails = new Set<string>();
    const mobiles = new Set<string>();
    let leaderCount = 0;

    for (let i = 0; i < 3; i++) {
      const m = members[i];
      if (m.fullName.trim().length < 2) {
        setFormError(`Please enter Member ${i + 1}'s full name.`);
        return;
      }
      const cleanEmail = m.email.trim().toLowerCase();
      if (!EMAIL_RE.test(cleanEmail)) {
        setFormError(`Please enter a valid email address for Member ${i + 1}.`);
        return;
      }
      const normalizedMobile = normalizePhoneInput(m.mobileNumber);
      if (!/^\d{10,15}$/.test(normalizedMobile)) {
        setFormError(`Please enter a valid 10-digit mobile number for Member ${i + 1}.`);
        return;
      }
      if (emails.has(cleanEmail)) {
        setFormError('All three team members must use distinct email addresses.');
        return;
      }
      if (mobiles.has(normalizedMobile)) {
        setFormError('All three team members must use distinct mobile numbers.');
        return;
      }
      emails.add(cleanEmail);
      mobiles.add(normalizedMobile);
      if (m.isTeamLeader) leaderCount += 1;
    }

    if (leaderCount !== 1) {
      setFormError('Please select exactly one member as the Team Leader.');
      return;
    }

    if (cleanProblem.length < 10) {
      setFormError('Problem statement must be at least 10 characters.');
      return;
    }
    if (cleanSolution.length < 10) {
      setFormError('Proposed solution must be at least 10 characters.');
      return;
    }
    if (cleanDesc.length < 15) {
      setFormError('Description of the idea must be at least 15 characters.');
      return;
    }

    if (!fresherConfirmed) {
      setFormError(
        'Please confirm that your squad consists of exactly 3 first-year students / freshers.'
      );
      return;
    }

    setFormError('');
    setSubmitting(true);
    inFlightRef.current = true;

    try {
      const sanitizedMembers = members.map((m) => ({
        fullName: m.fullName.trim(),
        email: m.email.trim().toLowerCase(),
        mobileNumber: normalizePhoneInput(m.mobileNumber),
        isTeamLeader: m.isTeamLeader,
      })) as [RegistrationMemberInput, RegistrationMemberInput, RegistrationMemberInput];

      const result = await submitTeamRegistration({
        teamName: cleanTeamName,
        collegeName: cleanCollege,
        branch: cleanBranch,
        selectedDomain,
        problemStatement: cleanProblem,
        proposedSolution: cleanSolution,
        ideationDescription: cleanDesc,
        members: sanitizedMembers,
        website: websiteTrap,
      });

      setSuccessResult(result);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to submit registration right now. Please try again.';
      setFormError(message);
    } finally {
      setSubmitting(false);
      inFlightRef.current = false;
    }
  };

  const handleCopyId = async () => {
    if (!successResult?.registrationId) return;
    try {
      await navigator.clipboard.writeText(successResult.registrationId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // clipboard unsupported fallback
    }
  };

  if (successResult) {
    return (
      <div className="border-2 border-[#008B69] bg-[#071426] p-6 sm:p-8 space-y-5 text-center">
        <CheckCircle2 className="size-12 text-[#008B69] mx-auto" />

        <div className="space-y-2">
          <p className="font-mono text-[11px] font-black uppercase tracking-[0.2em] text-[#FFC247]">
            STAGE 01 IDEATION REGISTRATION CONFIRMED
          </p>
          <h3 className="font-pixel text-base sm:text-xl text-white uppercase">
            TEAM REGISTERED SUCCESSFULLY
          </h3>
        </div>

        <div className="mx-auto max-w-md border-2 border-[#FFC247] bg-[#050505] p-4 space-y-2">
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#F5EED8]/70">
            YOUR OFFICIAL REGISTRATION ID
          </p>
          <div className="flex items-center justify-center gap-3">
            <span className="font-mono text-xl sm:text-2xl font-black tracking-widest text-[#FFC247] tabular-nums">
              {successResult.registrationId}
            </span>
            <button
              type="button"
              onClick={handleCopyId}
              className="inline-flex items-center gap-1 border border-[#FFC247]/60 bg-[#071426] px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-[#FFC247] hover:bg-[#FFC247] hover:text-[#050505] transition-colors cursor-pointer"
            >
              {copiedId ? <Check className="size-3" /> : <Copy className="size-3" />}
              <span>{copiedId ? 'COPIED' : 'COPY'}</span>
            </button>
          </div>
          <p className="font-mono text-[10px] text-[#008B69] font-bold uppercase">
            STATUS: {successResult.status}
          </p>
        </div>

        <div className="mx-auto max-w-lg border border-white/15 bg-[#050505]/70 p-4 text-left font-mono text-xs space-y-1.5 text-[#F5EED8]/90">
          <div className="flex justify-between gap-2">
            <span className="text-[#F5EED8]/60 uppercase">Team</span>
            <span className="font-bold text-white text-right">{successResult.teamName}</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#F5EED8]/60 uppercase">Domain</span>
            <span className="font-bold text-[#FFC247] text-right">
              {successResult.selectedDomain}
            </span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#F5EED8]/60 uppercase">Squad</span>
            <span className="font-bold text-white text-right">3 Members · 1 Team Leader</span>
          </div>
          <div className="flex justify-between gap-2">
            <span className="text-[#F5EED8]/60 uppercase">Participation Fee</span>
            <span className="font-bold text-[#008B69] text-right">FREE</span>
          </div>
        </div>

        <p className="font-serif text-sm sm:text-base text-[#F5EED8]/85 max-w-lg mx-auto leading-relaxed">
          Please save or screenshot your Registration ID above for Stage 01 ideation evaluation.
          Shortlisted Top 16 teams advance to the 8-hour buildathon at {EVENT_CONFIG.venue}.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="border-2 border-[#050505] bg-[#FFC247] px-6 py-2.5 font-mono text-xs font-black uppercase tracking-wider text-[#050505] hover:bg-white transition-colors cursor-pointer"
        >
          DONE
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-3 font-mono text-[10px] font-black uppercase">
          <span className="bg-[#008B69] text-white px-2.5 py-0.5 border border-[#050505]">
            100% FREE
          </span>
          <span className="bg-[#FFC247] text-[#050505] px-2.5 py-0.5 border border-[#050505]">
            EXACTLY 3 MEMBERS
          </span>
          <span className="bg-[#087FE5] text-white px-2.5 py-0.5 border border-[#050505]">
            OPEN REGISTRATION (NO TEAM CAP)
          </span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl uppercase tracking-tight text-white">
          Register Your Team
        </h3>
        <p className="mt-2 font-serif text-sm sm:text-base text-[#F5EED8]/80 leading-relaxed">
          Organised by {EVENT_CONFIG.organiser} for first-year students / freshers. All eligible
          3-member teams enter Stage 01 (Ideation Round), and the top 16 teams are shortlisted
          after ideation for the 8-hour buildathon.
        </p>
      </div>

      {!backendConfigured && (
        <div className="border border-[#FFC247]/50 bg-[#FFC247]/10 p-3.5 flex items-start gap-2.5 font-mono text-xs text-[#FFC247]">
          <ShieldAlert className="size-4 shrink-0 mt-0.5" />
          <span>
            Supabase environment variables are not configured in this preview yet. Set{' '}
            <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> and
            deploy the Supabase migration &amp; Edge Functions to enable live submissions.
          </span>
        </div>
      )}

      <form onSubmit={validateAndSubmit} className="space-y-6 font-mono text-xs">
        {/* Optional hidden anti-bot field */}
        <input
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={websiteTrap}
          onChange={(e) => setWebsiteTrap(e.target.value)}
          className="hidden"
        />

        {formError && (
          <div
            role="alert"
            className="border-2 border-[#FF4B18] bg-[#FF4B18]/15 px-4 py-3 text-xs font-bold text-[#FFC247]"
          >
            {formError}
          </div>
        )}

        {/* Section A: Team Information */}
        <div className="border border-white/20 bg-[#071426] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <h4 className="font-black uppercase tracking-[0.16em] text-[#FFC247]">
              01. TEAM INFORMATION
            </h4>
            <span className="text-[10px] text-[#F5EED8]/60 uppercase">ALL FIELDS REQUIRED</span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="uppercase text-[#F5EED8] font-bold">Team Name *</span>
              <input
                type="text"
                required
                maxLength={100}
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
                placeholder="e.g. Innovators Trio"
                className="w-full border border-[#F5EED8]/30 bg-[#050505] px-3 py-2.5 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="uppercase text-[#F5EED8] font-bold">Selected Domain *</span>
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value as HackathonDomain)}
                className="w-full border border-[#F5EED8]/30 bg-[#050505] px-3 py-2.5 text-white focus:border-[#FFC247] focus:outline-none cursor-pointer"
              >
                {REGISTRATION_DOMAINS.map((domain) => (
                  <option key={domain} value={domain}>
                    {domain}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="uppercase text-[#F5EED8] font-bold">College Name *</span>
              <input
                type="text"
                required
                maxLength={160}
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                placeholder="Enter your college name"
                className="w-full border border-[#F5EED8]/30 bg-[#050505] px-3 py-2.5 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="uppercase text-[#F5EED8] font-bold">Branch / Department *</span>
              <input
                type="text"
                required
                maxLength={100}
                value={branch}
                onChange={(e) => setBranch(e.target.value)}
                placeholder="e.g. CSE / ECE / AI & ML"
                className="w-full border border-[#F5EED8]/30 bg-[#050505] px-3 py-2.5 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
              />
            </label>
          </div>
        </div>

        {/* Section B: Three Team Members */}
        <div className="border border-white/20 bg-[#071426] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2">
            <h4 className="font-black uppercase tracking-[0.16em] text-[#FFC247]">
              02. THREE TEAM MEMBERS (EXACTLY 3 REQUIRED)
            </h4>
            <span className="text-[10px] text-[#008B69] font-black uppercase">
              IDENTIFY 1 TEAM LEADER
            </span>
          </div>

          <div className="space-y-4">
            {([0, 1, 2] as const).map((idx) => {
              const member = members[idx];
              const isLeader = member.isTeamLeader;
              return (
                <div
                  key={idx}
                  className={`border p-3.5 sm:p-4 space-y-3 transition-colors ${
                    isLeader
                      ? 'border-[#FFC247] bg-[#050505]'
                      : 'border-white/15 bg-[#050505]/65'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-black uppercase tracking-wider text-white">
                      MEMBER {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => selectLeader(idx)}
                      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer ${
                        isLeader
                          ? 'border-[#FFC247] bg-[#FFC247] text-[#050505]'
                          : 'border-white/25 bg-transparent text-[#F5EED8]/75 hover:border-[#FFC247] hover:text-[#FFC247]'
                      }`}
                    >
                      <Crown className="size-3" />
                      <span>{isLeader ? 'TEAM LEADER SELECTED' : 'SET AS TEAM LEADER'}</span>
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    <label className="block space-y-1">
                      <span className="text-[10px] uppercase text-[#F5EED8]/80 font-bold">
                        Full Name *
                      </span>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={member.fullName}
                        onChange={(e) => updateMemberField(idx, 'fullName', e.target.value)}
                        placeholder="Full name"
                        className="w-full border border-[#F5EED8]/25 bg-[#071426] px-2.5 py-2 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-[10px] uppercase text-[#F5EED8]/80 font-bold">
                        Email Address *
                      </span>
                      <input
                        type="email"
                        required
                        value={member.email}
                        onChange={(e) => updateMemberField(idx, 'email', e.target.value)}
                        placeholder="student@example.com"
                        className="w-full border border-[#F5EED8]/25 bg-[#071426] px-2.5 py-2 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
                      />
                    </label>

                    <label className="block space-y-1">
                      <span className="text-[10px] uppercase text-[#F5EED8]/80 font-bold">
                        Mobile Number *
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={15}
                        value={member.mobileNumber}
                        onChange={(e) => updateMemberField(idx, 'mobileNumber', e.target.value)}
                        placeholder="10-digit mobile"
                        className="w-full border border-[#F5EED8]/25 bg-[#071426] px-2.5 py-2 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none tabular-nums"
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section C: Ideation Information */}
        <div className="border border-white/20 bg-[#071426] p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-white/15 pb-2">
            <h4 className="font-black uppercase tracking-[0.16em] text-[#FFC247]">
              03. IDEATION INFORMATION (STAGE 01)
            </h4>
            <span className="text-[10px] text-[#F5EED8]/60 uppercase">SHORTLISTING INPUT</span>
          </div>

          <label className="block space-y-1.5">
            <span className="uppercase text-[#F5EED8] font-bold">Problem Statement *</span>
            <textarea
              required
              rows={2}
              maxLength={1500}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              placeholder="What specific real-world problem is your team solving?"
              className="w-full border border-[#F5EED8]/30 bg-[#050505] px-3 py-2 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="uppercase text-[#F5EED8] font-bold">Proposed Solution *</span>
            <textarea
              required
              rows={2}
              maxLength={2000}
              value={proposedSolution}
              onChange={(e) => setProposedSolution(e.target.value)}
              placeholder="Summarize your proposed product or technical approach."
              className="w-full border border-[#F5EED8]/30 bg-[#050505] px-3 py-2 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="uppercase text-[#F5EED8] font-bold">Description of the Idea *</span>
            <textarea
              required
              rows={3}
              maxLength={3000}
              value={ideationDescription}
              onChange={(e) => setIdeationDescription(e.target.value)}
              placeholder="Explain key features, target users, feasibility, and expected impact."
              className="w-full border border-[#F5EED8]/30 bg-[#050505] px-3 py-2 text-white placeholder:text-white/35 focus:border-[#FFC247] focus:outline-none"
            />
          </label>
        </div>

        {/* Eligibility Check */}
        <div className="border border-[#F5EED8]/20 bg-[#071426] p-3.5 flex items-start gap-2.5">
          <input
            id="fresher-check"
            type="checkbox"
            checked={fresherConfirmed}
            onChange={(e) => setFresherConfirmed(e.target.checked)}
            className="mt-0.5 size-4 accent-[#FFC247] cursor-pointer"
          />
          <label
            htmlFor="fresher-check"
            className="text-[11px] leading-relaxed text-[#F5EED8]/85 cursor-pointer"
          >
            I confirm our squad has <strong>exact 3 members</strong>, all three are{' '}
            <strong>first-year students / freshers</strong>, and we understand participation is{' '}
            <strong>FREE</strong> with Top 16 shortlisting taking place after Stage 01 ideation.
          </label>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            className="border border-[#F5EED8]/30 px-4 py-2.5 uppercase text-[#F5EED8]/80 hover:text-white disabled:opacity-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 border-2 border-[#050505] bg-[#FFC247] px-6 py-2.5 font-black uppercase text-[#050505] hover:bg-white disabled:opacity-60 transition-colors cursor-pointer"
          >
            {submitting && <Loader2 className="size-4 animate-spin" />}
            <span>{submitting ? 'SUBMITTING...' : 'SUBMIT TEAM REGISTRATION'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
