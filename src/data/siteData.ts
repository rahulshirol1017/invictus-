export const EVENT_CONFIG = {
  eventName: 'INVICTUS TECH CLUB',
  shortMark: 'INVICTUS',
  editionLabel: 'FRESHERS HACKATHON',
  organiser: 'INVICTUS',
  eventType: 'Free Student Hackathon',
  targetAudience: 'First-year students / Freshers',
  teamSizeLabel: 'Exactly 3 members',
  exactTeamSize: 3,
  registrationPolicy: 'Open to all eligible teams',
  shortlistedLimit: 16,
  shortlistingLabel: 'Top 16 teams',
  domainsCount: 4,
  participationFee: 'FREE',
  prizePool: 'XXXX',
  prizePoolNote: 'The prize details are coming soon',
  venue: 'N2 Lab, Vidya Bhavan',
  durationLabel: '8-Hour Hackathon',
  eventDateLabel: 'DATE TBA (EDITABLE)',
  countdownTargetIso: '2026-12-11T10:00:00+05:30',
  registrationHours: '9:00 AM – 10:00 AM',
  hackathonHours: '10:00 AM – 6:00 PM',
  coordinates: "15°51'N 74°30'E",
  coordinatesDecimal: '15.8497° N, 74.4977° E',
  assets: {
    heroSkyline: '/src/assets/images/belgaum_hero_skyline_1796198531558.jpg',
    crestBadge: '/src/assets/images/invictus_maidan_crest_1796199088353.jpg',
  },
  contact: {
    person: 'Pratik',
    phone: '9663244296',
    email: 'invictus.club@example.com',
    city: 'Belagavi, Karnataka',
  },
  links: {
    // Replace '#register-modal' with an external Google Form / portal URL if desired,
    // or keep '#register-modal' to use the built-in Open Registration Team-of-3 modal.
    registrationUrl: '#register-modal',
    instagram: 'https://www.instagram.com/vtuinvictus?gwpx=d2dnMHAyYzVseHQy',
    linkedin: 'https://www.linkedin.com/company/vtu-invictus-technical-club/',
    website: 'https://clubs.vtu.ac.in/clubs/vtu-invictus',
    developerLinkedin:
      'https://www.linkedin.com/in/rahulshirol?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    email: 'mailto:invictus.club@example.com',
  },
  prizes: {
    totalPool: 'XXXX',
    firstPlace: {
      rank: '1ST PLACE',
      title: 'First Place',
      amount: 'XXXX',
      desc: 'Awarded to the top-ranked buildathon team across innovation, implementation, functionality, usefulness, and live demo.',
      perks: '1st Place Prize: XXXX (Editable)',
    },
    secondPlace: {
      rank: '2ND PLACE',
      title: 'Second Place',
      amount: 'XXXX',
      desc: 'Awarded to the second-highest scoring team among the Final 16 shortlisted buildathon finalists.',
      perks: '2nd Place Prize: XXXX (Editable)',
    },
  },
};

export interface RouteItem {
  href: string;
  label: string;
  sectionId?: string;
}

export interface HeaderNavItem {
  label: string;
  sectionId?: string;
  route?: string;
}

export const HEADER_NAV_LINKS: HeaderNavItem[] = [
  { label: 'Home', sectionId: 'hero' },
  { label: 'About', sectionId: 'about' },
  { label: 'Domains', sectionId: 'domains' },
  { label: 'Format', sectionId: 'format' },
  { label: 'Schedule', sectionId: 'timeline' },
  { label: 'Prizes', sectionId: 'prizes' },
  { label: 'FAQ', sectionId: 'faq' },
  { label: 'Rules', route: '/rules' },
];

export const ROUTES: RouteItem[] = [
  { href: '/#hero', label: 'Home', sectionId: 'hero' },
  { href: '/#about', label: 'About', sectionId: 'about' },
  { href: '/#domains', label: 'Domains', sectionId: 'domains' },
  { href: '/#format', label: 'Format', sectionId: 'format' },
  { href: '/#timeline', label: 'Schedule', sectionId: 'timeline' },
  { href: '/#why-join', label: 'Why Join', sectionId: 'why-join' },
  { href: '/#prizes', label: 'Prizes', sectionId: 'prizes' },
  { href: '/#details', label: 'Details', sectionId: 'details' },
  { href: '/#judging', label: 'Judging', sectionId: 'judging' },
  { href: '/#faq', label: 'FAQ', sectionId: 'faq' },
  { href: '/rules', label: 'Rules & Guidelines' },
];

export const SOCIALS = [
  { label: 'INSTAGRAM', href: EVENT_CONFIG.links.instagram, key: 'instagram' as const },
  { label: 'LINKEDIN', href: EVENT_CONFIG.links.linkedin, key: 'linkedin' as const },
  { label: 'OFFICIAL WEBSITE', href: EVENT_CONFIG.links.website, key: 'website' as const },
];

export interface DomainItem {
  num: string;
  tag: string;
  title: string;
  headerBg: string;
  headerText: string;
  badgeText: string;
  desc: string;
  focusAreas: string[];
}

export const DOMAINS: DomainItem[] = [
  {
    num: '01',
    tag: 'DOMAIN 01',
    title: 'HEALTHCARE',
    headerBg: '#FF4B18',
    headerText: '#FFFFFF',
    badgeText: 'HEALTH',
    desc: 'Build ideas that improve healthcare, patient experiences, accessibility, diagnosis and wellbeing.',
    focusAreas: [
      'Patient care & clinic accessibility tools',
      'Early wellness & diagnosis support concepts',
      'Mental health & everyday wellbeing',
    ],
  },
  {
    num: '02',
    tag: 'DOMAIN 02',
    title: 'OPEN INNOVATION',
    headerBg: '#FFC247',
    headerText: '#050505',
    badgeText: 'OPEN',
    desc: 'Got an idea that doesn’t fit into a box? Bring your creativity and solve any meaningful real-world problem.',
    focusAreas: [
      'Local civic, campus & everyday pain points',
      'Creative hardware, web, or mobile workflows',
      'Unconstrained problem-solving across any sector',
    ],
  },
  {
    num: '03',
    tag: 'DOMAIN 03',
    title: 'AI / ML',
    headerBg: '#087FE5',
    headerText: '#FFFFFF',
    badgeText: 'AI / ML',
    desc: 'Explore artificial intelligence and machine learning to build intelligent, useful and impactful solutions.',
    focusAreas: [
      'Smart assistants & decision-support tools',
      'Vision, speech & pattern-recognition ideas',
      'Practical automation that saves human effort',
    ],
  },
  {
    num: '04',
    tag: 'DOMAIN 04',
    title: 'EDUCATION',
    headerBg: '#008B69',
    headerText: '#FFFFFF',
    badgeText: 'EDTECH',
    desc: 'Reimagine learning, teaching, accessibility and the future of education through technology.',
    focusAreas: [
      'Interactive learning & visual study companions',
      'Accessible tools for diverse learners',
      'Peer collaboration & teacher productivity',
    ],
  },
];

export interface EventFormatStage {
  stageCode: string;
  title: string;
  badge: string;
  headline: string;
  summary: string;
  points: string[];
  accentBg: string;
  accentText: string;
  highlightNote: string;
}

export const EVENT_FORMAT_STAGES: EventFormatStage[] = [
  {
    stageCode: 'STAGE 01',
    title: 'STAGE 01 — IDEATION ROUND',
    badge: 'OPEN REGISTRATION',
    headline: 'OPEN TO ALL ELIGIBLE TEAMS',
    summary: 'Every registered team gets an opportunity to present and develop its idea.',
    points: [
      'Open registration for teams.',
      'Exactly 3 members per team.',
      'Students explore one of the four domains.',
      'Teams identify a problem.',
      'Develop their proposed solution.',
      'Present their idea for evaluation.',
    ],
    accentBg: '#FFC247',
    accentText: '#050505',
    highlightNote: 'NO INITIAL TEAM LIMIT — REGISTER & PITCH YOUR IDEA',
  },
  {
    stageCode: 'STAGE 02',
    title: 'STAGE 02 — THE FINAL 16',
    badge: 'TOP 16 SHORTLISTED',
    headline: 'ONLY TOP 16 TEAMS ADVANCE',
    summary:
      'Only the 16 strongest teams will be shortlisted to participate in the final hackathon buildathon.',
    points: [
      'Evaluate the ideas from the ideation stage.',
      'Select the top 16 teams.',
      'Shortlisted teams proceed to the eight-hour prototype development event.',
      'Teams build and demonstrate their working prototypes.',
      'Judges evaluate the final projects.',
    ],
    accentBg: '#FF4B18',
    accentText: '#FFFFFF',
    highlightNote: '16-TEAM LIMIT APPLIES ONLY AFTER IDEATION SHORTLISTING',
  },
];

export interface TimelineStage {
  id: string;
  stageNum: string;
  phaseLabel: string;
  timeRange: string;
  durationBadge: string;
  title: string;
  shortDesc: string;
  points: string[];
  proTip: string;
  color: string;
  badge: string;
}

export const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: 'stage-01',
    stageNum: '01',
    phaseLabel: 'REGISTRATION WINDOW (SEPARATE FROM 8-HR HACKATHON)',
    timeRange: '9:00 AM – 10:00 AM',
    durationBadge: '9 AM – 10 AM',
    title: 'REGISTRATION & CHECK-IN',
    shortDesc: 'Shortlisted Final 16 teams check in and prepare before the 8-hour buildathon starts.',
    points: [
      'Participant verification.',
      'Team check-in.',
      'Welcome and instructions.',
    ],
    proTip:
      'Reach N2 Lab, Vidya Bhavan by 9:15 AM with all three teammates so your team is settled before 10:00 AM.',
    color: '#FFC247',
    badge: 'CHECK-IN',
  },
  {
    id: 'stage-02',
    stageNum: '02',
    phaseLabel: '8-HOUR HACKATHON (10:00 AM – 6:00 PM)',
    timeRange: '10:00 AM – 1:00 PM',
    durationBadge: '10 AM – 1 PM',
    title: 'SESSION 01 — IDEATION & PRODUCT DEVELOPMENT',
    shortDesc:
      'Break down your shortlisted concept, map core architecture, finalise the product plan, and start building.',
    points: [
      'Understand the problem.',
      'Brainstorm solutions.',
      'Finalise product concepts.',
      'Begin prototype development.',
    ],
    proTip:
      'Lock down one crisp, usable core flow early and begin coding or prototyping within the first 45 minutes.',
    color: '#087FE5',
    badge: 'SESSION 01',
  },
  {
    id: 'stage-03',
    stageNum: '03',
    phaseLabel: '8-HOUR HACKATHON MIDDAY PAUSE (10:00 AM – 6:00 PM)',
    timeRange: '1:00 PM – 2:00 PM',
    durationBadge: '1 PM – 2 PM',
    title: 'FOOD BREAK',
    shortDesc: 'Refuel over lunch and refreshments while connecting with fellow first-year builders.',
    points: [
      'Lunch and refreshments.',
      'Networking.',
    ],
    proTip:
      'Commit or save your build progress before lunch and swap perspectives with other Final 16 teams.',
    color: '#008B69',
    badge: 'FOOD BREAK',
  },
  {
    id: 'stage-04',
    stageNum: '04',
    phaseLabel: '8-HOUR HACKATHON AFTERNOON SPRINT (10:00 AM – 6:00 PM)',
    timeRange: '2:00 PM – 5:00 PM',
    durationBadge: '2 PM – 5 PM',
    title: 'SESSION 02 — BUILDATHON',
    shortDesc: 'Build out working features, polish user flows, and prepare a clear live demo.',
    points: [
      'Continue prototype development.',
      'Implement core features.',
      'Refine the solution.',
      'Prepare demonstrations.',
    ],
    proTip:
      'Freeze risky changes around 4:30 PM and verify your live prototype demo end-to-end.',
    color: '#FF4B18',
    badge: 'SESSION 02',
  },
  {
    id: 'stage-05',
    stageNum: '05',
    phaseLabel: '8-HOUR HACKATHON FINAL SHOWCASE (10:00 AM – 6:00 PM)',
    timeRange: '5:00 PM – 5:45 PM',
    durationBadge: '5 PM – 5:45 PM',
    title: 'PROJECT PITCHING',
    shortDesc: 'Take the floor to pitch your problem, solution, and working prototype to the judges.',
    points: [
      'Present the problem.',
      'Explain the solution.',
      'Demonstrate the prototype.',
      'Answer judges’ questions.',
    ],
    proTip:
      'Spend the majority of your time demonstrating the live prototype rather than reading slides.',
    color: '#087FE5',
    badge: 'PITCHING',
  },
  {
    id: 'stage-06',
    stageNum: '06',
    phaseLabel: 'CLOSING CEREMONY (ENDS AT 6:00 PM)',
    timeRange: '5:45 PM – 6:00 PM',
    durationBadge: '5:45 PM – 6 PM',
    title: 'WINNER ANNOUNCEMENT',
    shortDesc: 'Judges announce the First-Place and Second-Place winners and wrap up the hackathon.',
    points: [
      'First-place winner.',
      'Second-place winner.',
      'Closing.',
    ],
    proTip:
      'Whether you take 1st, 2nd, or ship your first ever prototype in 8 hours—celebrate finishing what you started!',
    color: '#FFC247',
    badge: 'FINALE',
  },
];

export interface WhyJoinCard {
  num: string;
  tag: string;
  title: string;
  desc: string;
  accent: string;
  spotlight: string;
  borderGlow: string;
}

export const WHY_JOIN_CARDS: WhyJoinCard[] = [
  {
    num: '01',
    tag: 'FRESHERS',
    title: 'START SOMEWHERE',
    desc: 'No previous hackathon experience required. Learn by doing.',
    accent: '#FFC247',
    spotlight: 'rgba(255, 194, 71, 0.28)',
    borderGlow: 'rgba(255, 194, 71, 0.65)',
  },
  {
    num: '02',
    tag: 'TEAM OF 3',
    title: 'BUILD WITH YOUR TEAM',
    desc: 'Three minds working together towards one idea.',
    accent: '#087FE5',
    spotlight: 'rgba(8, 127, 229, 0.25)',
    borderGlow: 'rgba(8, 127, 229, 0.6)',
  },
  {
    num: '03',
    tag: '4 DOMAINS',
    title: 'EXPLORE TECHNOLOGY',
    desc: 'Discover healthcare, AI/ML, education and open innovation.',
    accent: '#008B69',
    spotlight: 'rgba(0, 139, 105, 0.25)',
    borderGlow: 'rgba(0, 139, 105, 0.6)',
  },
  {
    num: '04',
    tag: 'TOP 16',
    title: 'GET SHORTLISTED',
    desc: 'Compete for a place among the final 16 teams.',
    accent: '#FF4B18',
    spotlight: 'rgba(255, 75, 24, 0.25)',
    borderGlow: 'rgba(255, 75, 24, 0.6)',
  },
  {
    num: '05',
    tag: '1ST & 2ND',
    title: 'WIN RECOGNITION',
    desc: 'Showcase your innovation and compete for the prizes.',
    accent: '#071426',
    spotlight: 'rgba(7, 20, 38, 0.22)',
    borderGlow: 'rgba(7, 20, 38, 0.55)',
  },
  {
    num: '06',
    tag: '8 HOURS',
    title: 'MAKE SOMETHING REAL',
    desc: 'Turn your idea into a working prototype.',
    accent: '#FFC247',
    spotlight: 'rgba(255, 194, 71, 0.28)',
    borderGlow: 'rgba(255, 194, 71, 0.65)',
  },
];

export interface JudgingCriterion {
  id: string;
  number: string;
  percent: number;
  title: string;
  shortLabel: string;
  tagline: string;
  color: string;
  badge: string;
  question: string;
  liveTip: string;
  greenFlags: string[];
  redFlags: string[];
}

export const IDEATION_CRITERIA: JudgingCriterion[] = [
  {
    id: 'ideation-originality',
    number: '01',
    percent: 25,
    title: 'Originality',
    shortLabel: 'ORIGINALITY',
    tagline: 'Fresh perspective and creative thinking in how your team approaches the problem.',
    color: '#FF4B18',
    badge: '25% (EDITABLE)',
    question: 'Does this concept offer an original angle beyond standard textbook ideas?',
    liveTip: 'Highlight what makes your team’s approach distinct right in your opening pitch.',
    greenFlags: [
      'Distinct, thoughtful twist on an everyday issue',
      'Fresh angle tailored by your 3-member squad',
      'Clear creative ownership of the proposed solution',
    ],
    redFlags: [
      'Unmodified copy of an existing template',
      'Generic buzzwords without original substance',
      'No clear differentiator in the proposal',
    ],
  },
  {
    id: 'ideation-problem',
    number: '02',
    percent: 20,
    title: 'Problem identification',
    shortLabel: 'PROBLEM ID',
    tagline: 'How clearly and specifically the team defines the real-world challenge.',
    color: '#087FE5',
    badge: '20% (EDITABLE)',
    question: 'Who experiences this problem, and did the team pinpoint the exact root cause?',
    liveTip: 'Keep your problem statement focused on a single concrete user pain point.',
    greenFlags: [
      'Specific, relatable user problem statement',
      'Clear understanding of why current options fall short',
      'Focused scope solvable within an 8-hour prototype',
    ],
    redFlags: [
      'Overly broad or vague problem framing',
      'Trying to solve five unrelated issues at once',
      'No concrete user group identified',
    ],
  },
  {
    id: 'ideation-relevance',
    number: '03',
    percent: 20,
    title: 'Relevance',
    shortLabel: 'RELEVANCE',
    tagline: 'Meaningful alignment with one of the four innovation domains and real-world need.',
    color: '#008B69',
    badge: '20% (EDITABLE)',
    question: 'How strongly does the proposal fit Healthcare, Open Innovation, AI/ML, or Education?',
    liveTip: 'Connect your idea directly to the chosen domain and explain why it matters now.',
    greenFlags: [
      'Direct fit with one of the 4 official domains',
      'Addresses a genuine, timely need',
      'Logical connection between domain and proposed product',
    ],
    redFlags: [
      'Forcing unrelated features to match a domain',
      'Solving a scenario nobody experiences in practice',
      'Unclear alignment with domain goals',
    ],
  },
  {
    id: 'ideation-feasibility',
    number: '04',
    percent: 15,
    title: 'Feasibility',
    shortLabel: 'FEASIBILITY',
    tagline: 'Realistic ability for a 3-member first-year team to prototype the core in 8 hours.',
    color: '#d97706',
    badge: '15% (EDITABLE)',
    question: 'Can this team realistically build a working MVP version during the Final 16 buildathon?',
    liveTip: 'Show judges a simple, clear plan for what you will build between 10 AM and 5 PM.',
    greenFlags: [
      'Practical scope achievable in an 8-hour sprint',
      'Clear division of roles across all 3 members',
      'Realistic tools, datasets, and assumptions',
    ],
    redFlags: [
      'Requires months of R&D or unavailable data',
      'No realistic plan for the 8-hour prototype',
      'Overly complex architecture without a core loop',
    ],
  },
  {
    id: 'ideation-impact',
    number: '05',
    percent: 20,
    title: 'Potential impact',
    shortLabel: 'IMPACT',
    tagline: 'How meaningfully the solution improves lives, workflows, learning, or communities.',
    color: '#071426',
    badge: '20% (EDITABLE)',
    question: 'If this team builds it well, how valuable will it be to real users?',
    liveTip: 'Explain the measurable difference your idea makes for students, patients, or learners.',
    greenFlags: [
      'Tangible benefit for real end users',
      'Strong potential to grow beyond the hackathon',
      'Clear positive impact on accessibility or efficiency',
    ],
    redFlags: [
      'Minimal value even if implemented smoothly',
      'No clear user benefit explained',
      'Purely cosmetic concept with little utility',
    ],
  },
];

export const BUILDATHON_CRITERIA: JudgingCriterion[] = [
  {
    id: 'build-innovation',
    number: '01',
    percent: 20,
    title: 'Innovation',
    shortLabel: 'INNOVATION',
    tagline: 'Inventiveness and smart engineering decisions brought into the working prototype.',
    color: '#FF4B18',
    badge: '20% (EDITABLE)',
    question: 'How creatively did the shortlisted team bring their idea to life in 8 hours?',
    liveTip: 'Call out clever product decisions or creative shortcuts that made your build shine.',
    greenFlags: [
      'Creative solution design carried into working code',
      'Thoughtful UX or smart domain application',
      'Distinct build crafted on-site by the team',
    ],
    redFlags: [
      'Boilerplate template with minimal customization',
      'Little trace of original thinking in the final build',
      'Unchanged boilerplate demo flow',
    ],
  },
  {
    id: 'build-implementation',
    number: '02',
    percent: 25,
    title: 'Technical implementation',
    shortLabel: 'IMPLEMENTATION',
    tagline: 'Clean architecture, tools chosen, and authentic engineering built during the event.',
    color: '#087FE5',
    badge: '25% (EDITABLE)',
    question: 'How well did the team build the frontend, backend, models, or logic during the 8 hours?',
    liveTip: 'Be ready to briefly explain how your code or model works under the hood.',
    greenFlags: [
      'Solid engineering built within 10 AM – 5 PM',
      'Sensible tech stack & clean integration',
      'All three members understand the build',
    ],
    redFlags: [
      'Pre-built code brought in before the sprint',
      'Slides pretending to be functioning software',
      'Broken wiring with no real logic',
    ],
  },
  {
    id: 'build-functionality',
    number: '03',
    percent: 25,
    title: 'Functionality',
    shortLabel: 'FUNCTIONALITY',
    tagline: 'Whether the live prototype actually runs smoothly and completes its core workflow.',
    color: '#008B69',
    badge: '25% (EDITABLE)',
    question: 'Does the prototype reliably execute its primary feature live on stage?',
    liveTip: 'One reliable working end-to-end flow beats five unfinished tabs.',
    greenFlags: [
      'Live working interaction without crashing',
      'Real input/output working as promised',
      'Smooth core feature flow tested before 5 PM',
    ],
    redFlags: [
      'Non-functional buttons or dead flows',
      'Static screenshots in place of a working prototype',
      'Core promised feature never runs live',
    ],
  },
  {
    id: 'build-usefulness',
    number: '04',
    percent: 15,
    title: 'Practical usefulness',
    shortLabel: 'USEFULNESS',
    tagline: 'Everyday usability and how clearly the working prototype solves the problem.',
    color: '#d97706',
    badge: '15% (EDITABLE)',
    question: 'Would real people find this working prototype intuitive and genuinely helpful?',
    liveTip: 'Walk judges through a realistic user scenario during your demo.',
    greenFlags: [
      'Clear, intuitive interface usable without a manual',
      'Directly resolves the problem identified earlier',
      'Practical real-world value right out of the box',
    ],
    redFlags: [
      'Confusing flow requiring heavy explanation',
      'Prototype drifted away from the real problem',
      'Unrealistic user steps required',
    ],
  },
  {
    id: 'build-presentation',
    number: '05',
    percent: 15,
    title: 'Presentation and demonstration',
    shortLabel: 'PRESENTATION',
    tagline: 'Clear storytelling, crisp live demo, and confident answers to judges’ questions.',
    color: '#071426',
    badge: '15% (EDITABLE)',
    question: 'Did the team clearly present the problem, explain their solution, and demo live?',
    liveTip: 'Keep your demo tab open and practice your 3-person handoff before 5:00 PM.',
    greenFlags: [
      'Clear flow: problem → solution → live prototype',
      'Confident, concise answers during judge Q&A',
      'Balanced team participation across members',
    ],
    redFlags: [
      'Running out of time before showing the prototype',
      'Demo not ready to launch on stage',
      'Unclear explanation of what the prototype does',
    ],
  },
];

export const PARTICIPATION_DETAILS = [
  {
    code: 'FEE',
    label: 'Participation Fee',
    value: 'FREE',
    note: '100% free entry across registration and final buildathon',
    color: '#008B69',
  },
  {
    code: 'SQUAD',
    label: 'Team Size',
    value: 'Exactly 3 Members',
    note: 'Every registering squad must consist of 3 members',
    color: '#FFC247',
  },
  {
    code: 'OPEN',
    label: 'Registration',
    value: 'Open to All Eligible Teams',
    note: 'No initial registration cap — submit and pitch your idea',
    color: '#087FE5',
  },
  {
    code: 'FINAL16',
    label: 'Shortlisting',
    value: 'Top 16 Teams',
    note: '16 strongest teams advance from ideation to the buildathon',
    color: '#FF4B18',
  },
  {
    code: 'ELIGIBLE',
    label: 'Eligibility',
    value: 'First-Year Students / Freshers',
    note: 'Built specifically for first-year students starting out',
    color: '#087FE5',
  },
  {
    code: 'DOMAINS',
    label: 'Domains',
    value: '4 Domains',
    note: 'Healthcare, Open Innovation, AI / ML, and Education',
    color: '#008B69',
  },
  {
    code: 'VENUE',
    label: 'Venue',
    value: 'N2 Lab, Vidya Bhavan',
    note: 'Physical venue only (8-hour buildathon: 10 AM – 6 PM)',
    color: '#071426',
  },
  {
    code: 'CLUB',
    label: 'Organiser',
    value: 'INVICTUS',
    note: 'Organised by the student technical club INVICTUS',
    color: '#FF4B18',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
  category: 'ALL' | 'ELIGIBILITY' | 'FORMAT' | 'LOGISTICS';
}

export const FAQS: FAQItem[] = [
  {
    question: 'Is registration free?',
    answer:
      'Yes! Registration for INVICTUS TECH CLUB is 100% FREE. There are no registration fees to enter the ideation stage or to compete in the Final 16 buildathon.',
    category: 'ELIGIBILITY',
  },
  {
    question: 'Who can participate?',
    answer:
      'The event is built for first-year college students / freshers. Specific college ID verification and any additional eligibility rules remain editable per INVICTUS organiser notice.',
    category: 'ELIGIBILITY',
  },
  {
    question: 'How many members are required per team?',
    answer:
      'Exactly three (3) members are required per team. Solo entries or teams of 2 or 4+ members are not permitted.',
    category: 'ELIGIBILITY',
  },
  {
    question: 'Can unlimited teams register?',
    answer:
      'Yes—initial registration is open to any number of eligible teams with zero initial registration cap. Every registered team participates in Stage 01 (Ideation Round), and only the top 16 teams are shortlisted afterwards.',
    category: 'FORMAT',
  },
  {
    question: 'How are the 16 teams selected?',
    answer:
      'During Stage 01 (Ideation Round), teams present their problem and proposed solution for evaluation across originality, problem identification, relevance, feasibility, and potential impact. The 16 strongest teams are shortlisted for Stage 02.',
    category: 'FORMAT',
  },
  {
    question: 'What happens during the ideation stage?',
    answer:
      'Every registered 3-member team explores one of the four domains, identifies a meaningful problem, develops a proposed solution, and presents their idea for evaluation to earn a place in the Final 16.',
    category: 'FORMAT',
  },
  {
    question: 'What are the four domains?',
    answer:
      'The four innovation domains are Healthcare, Open Innovation, AI / ML, and Education.',
    category: 'FORMAT',
  },
  {
    question: 'What happens after shortlisting?',
    answer:
      'The 16 shortlisted teams proceed to the 8-hour buildathon (10:00 AM – 6:00 PM), following separate Registration & Check-In from 9:00 AM – 10:00 AM. Teams build a working prototype and pitch live to judges at 5:00 PM.',
    category: 'FORMAT',
  },
  {
    question: 'What should participants bring?',
    answer:
      'Shortlisted participants should bring valid student IDs and their own laptops/chargers (additional hardware or lab policy instructions remain editable per INVICTUS guidelines).',
    category: 'LOGISTICS',
  },
  {
    question: 'What are the prizes?',
    answer:
      'There are two official prize positions: First Place (XXXX) and Second Place (XXXX). Exact prize details are coming soon and remain editable by INVICTUS organisers.',
    category: 'LOGISTICS',
  },
  {
    question: 'Where is the event conducted?',
    answer:
      'The hackathon venue is N2 Lab, Vidya Bhavan. INVICTUS TECH CLUB is independently organised by the student technical club INVICTUS.',
    category: 'LOGISTICS',
  },
];
