export type StoryCategoryId =
  | 'all'
  | 'deutsch'
  | 'nursing'
  | 'student'
  | 'work'
  | 'family-arrival';

export interface StoryMilestone {
  phase: string;
  timing: string;
  detail: string;
}

export interface SuccessStory {
  id: string;
  category: Exclude<StoryCategoryId, 'all'>;
  categoryLabel: string;
  name: string;
  initials: string;
  avatarBg: string;
  originCity: string;
  destinationCity: string;
  destinationState: string;
  programTitle: string;
  outcomeBadge: string;
  timelineTotal: string;
  germanLevel: string;
  keyMetricLabel: string;
  keyMetricValue: string;
  quote: string;
  challengeSolved: string;
  milestones: StoryMilestone[];
  enquiryService: string;
  enquiryLanguage?: string;
  year: string;
  rating: number;
}

export interface StoryCategoryOption {
  id: StoryCategoryId;
  label: string;
  shortLabel: string;
  tagline: string;
  accentClass: string;
}

export const STORY_CATEGORIES: StoryCategoryOption[] = [
  {
    id: 'all',
    label: 'All Success Stories',
    shortLabel: 'All Pathways',
    tagline: 'Explore verified journeys across language, healthcare, study, work & relocation.',
    accentClass: 'from-brand-gold to-amber-500',
  },
  {
    id: 'deutsch',
    label: 'Deutsch Learning (A1–B2)',
    shortLabel: 'Deutsch Learning',
    tagline: 'Goethe & Telc exam passers mastering A1 to B2 with live classes + Lifetime App.',
    accentClass: 'from-amber-500 to-brand-gold',
  },
  {
    id: 'nursing',
    label: 'Nursing in Germany',
    shortLabel: 'Nursing',
    tagline: 'GNM & B.Sc nurses placed in German clinics with full Anerkennung & zero placement fees.',
    accentClass: 'from-rose-500 to-amber-500',
  },
  {
    id: 'student',
    label: 'Student Visa',
    shortLabel: 'Students',
    tagline: 'APS-cleared admits to top German public universities with blocked account & visa prep.',
    accentClass: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'work',
    label: 'Chancenkarte & Work Visa',
    shortLabel: 'Work & Chancenkarte',
    tagline: 'Skilled professionals & engineers landing EU Blue Cards and Opportunity Cards.',
    accentClass: 'from-purple-500 to-indigo-600',
  },
  {
    id: 'family-arrival',
    label: 'Family Reunion & Arrival',
    shortLabel: 'Family & Arrival',
    tagline: 'Spouse visas, airport reception, Anmeldung city registration & settled German homes.',
    accentClass: 'from-emerald-500 to-teal-600',
  },
];

export const SUCCESS_STORIES: SuccessStory[] = [
  // ========================
  // 1. DEUTSCH LEARNING (3)
  // ========================
  {
    id: 'deutsch-kavya',
    category: 'deutsch',
    categoryLabel: 'Deutsch Learning (A1–B2)',
    name: 'Kavya Reddy',
    initials: 'KR',
    avatarBg: 'from-amber-500 to-orange-600',
    originCity: 'Anantapur, AP',
    destinationCity: 'Würzburg',
    destinationState: 'Bavaria',
    programTitle: 'A1 to B2 Complete Mastery + App',
    outcomeBadge: 'Telc B2 Cleared First Attempt',
    timelineTotal: '8.5 Months',
    germanLevel: 'Telc B2',
    keyMetricLabel: 'Exam Score',
    keyMetricValue: '88% Speaking & Writing',
    quote:
      'I started at the Anantapur center without knowing a single German word. Daily speaking drills and the Lifetime App audio flashcards got me through Telc B2 on my very first try.',
    challengeSolved:
      'Overcame hesitation in spoken German and medical terminology through 1-on-1 mock oral exams.',
    milestones: [
      { phase: 'A1 & A2 Foundation', timing: 'Months 1–4', detail: 'Completed grammar fundamentals and Goethe A2 with evening live batches.' },
      { phase: 'B1 Intensive + App', timing: 'Months 5–6', detail: 'Practiced 450+ workplace dialogues on the Harry Overseas Lifetime App.' },
      { phase: 'B2 Clinical Prep', timing: 'Months 7–8', detail: 'Cleared full Telc B2 mock simulations with 88% composite score.' },
      { phase: 'Germany Transition', timing: 'Month 9', detail: 'Accepted into a Bavarian healthcare training track in Würzburg.' },
    ],
    enquiryService: 'German Language Classes',
    enquiryLanguage: 'Complete Combo (A1-B1)',
    year: '2026',
    rating: 5,
  },
  {
    id: 'deutsch-saikiran',
    category: 'deutsch',
    categoryLabel: 'Deutsch Learning (A1–B2)',
    name: 'Sai Kiran Varma',
    initials: 'SV',
    avatarBg: 'from-yellow-500 to-amber-600',
    originCity: 'Kurnool, AP',
    destinationCity: 'Munich',
    destinationState: 'Bavaria',
    programTitle: 'A1 + A2 + B1 Complete Combo',
    outcomeBadge: 'Goethe B1 Passed (91%)',
    timelineTotal: '7 Months',
    germanLevel: 'Goethe B1',
    keyMetricLabel: 'Speaking Module',
    keyMetricValue: '94 / 100 Goethe B1',
    quote:
      'The weekend speaking clubs and instant sentence feedback made German click naturally. Having B1 on my CV gave me a huge edge in technical interviews in Munich.',
    challengeSolved:
      'Balanced full-time work in India with structured evening batches and offline mobile app revision.',
    milestones: [
      { phase: 'A1 Kickstart', timing: 'Months 1–2', detail: 'Mastered pronunciation, cases, and daily conversation drills.' },
      { phase: 'A2 Fluency', timing: 'Months 3–4', detail: 'Built workplace email and telephone communication confidence.' },
      { phase: 'B1 Certification', timing: 'Months 5–7', detail: 'Passed all four Goethe B1 modules in one sitting with 91% aggregate.' },
      { phase: 'Interview Ready', timing: 'Post-B1', detail: 'Conducted bilingual HR rounds and relocated to Munich.' },
    ],
    enquiryService: 'German Language Classes',
    enquiryLanguage: 'B1',
    year: '2026',
    rating: 5,
  },
  {
    id: 'deutsch-ananya',
    category: 'deutsch',
    categoryLabel: 'Deutsch Learning (A1–B2)',
    name: 'Ananya Sharma',
    initials: 'AS',
    avatarBg: 'from-orange-500 to-rose-500',
    originCity: 'Hyderabad, TS',
    destinationCity: 'Berlin',
    destinationState: 'Berlin',
    programTitle: 'Goethe A1 Fast-Track + A2',
    outcomeBadge: 'A1 Cleared in 7 Weeks',
    timelineTotal: '4 Months',
    germanLevel: 'Goethe A2',
    keyMetricLabel: 'Fast-Track Speed',
    keyMetricValue: '7 Weeks to A1 Pass',
    quote:
      'I urgently needed my Goethe A1 certificate for my spouse visa slot. Harry Overseas gave me a focused 7-week study plan, exam-pattern mock tests, and helped me clear A2 right after.',
    challengeSolved:
      'Tight embassy deadline required intensive daily listening and letter-writing coaching.',
    milestones: [
      { phase: 'A1 Sprint', timing: 'Weeks 1–5', detail: 'Daily 2-hour interactive sessions + Lifetime App vocab decks.' },
      { phase: 'Mock Exam Week', timing: 'Weeks 6–7', detail: 'Completed 6 timed Goethe A1 practice papers and scored 86%.' },
      { phase: 'Visa Submission', timing: 'Month 2', detail: 'Submitted A1 certificate smoothly at VFS with zero delays.' },
      { phase: 'A2 Upgrade', timing: 'Months 3–4', detail: 'Completed A2 online before flying to Berlin to start work.' },
    ],
    enquiryService: 'German Language Classes',
    enquiryLanguage: 'A1',
    year: '2025',
    rating: 5,
  },

  // ========================
  // 2. NURSING IN GERMANY (3)
  // ========================
  {
    id: 'nursing-priya',
    category: 'nursing',
    categoryLabel: 'Nursing in Germany',
    name: 'Priya Nair',
    initials: 'PN',
    avatarBg: 'from-rose-500 to-pink-600',
    originCity: 'Kochi, KL',
    destinationCity: 'Berlin',
    destinationState: 'Berlin',
    programTitle: 'B.Sc Nursing Direct Hospital Placement',
    outcomeBadge: 'Registered Nurse · €3,400/mo',
    timelineTotal: '9 Months',
    germanLevel: 'Telc B2',
    keyMetricLabel: 'Starting Package',
    keyMetricValue: '€3,400 / mo + Benefits',
    quote:
      'From B1 medical German to hospital interviews and my Berlin Anerkennung approval, the team guided every step transparently—with zero hidden hospital placement fees.',
    challengeSolved:
      'Navigated complex state nursing council document translations and clinical interview prep.',
    milestones: [
      { phase: 'B1 & B2 Medical German', timing: 'Months 1–6', detail: 'Completed clinical terminology, ward handovers, and Telc B2.' },
      { phase: 'Employer Matching', timing: 'Month 7', detail: 'Cleared video interview with a major Berlin hospital network.' },
      { phase: 'Anerkennung & Visa', timing: 'Month 8', detail: 'Received Defizitbescheid, employer contract, and fast-track Section 16d/18a visa.' },
      { phase: 'Settled in Berlin', timing: 'Month 9', detail: 'Hospital-arranged accommodation and full nursing recognition completed.' },
    ],
    enquiryService: 'Nurse Requirement in Germany',
    enquiryLanguage: 'B2',
    year: '2026',
    rating: 5,
  },
  {
    id: 'nursing-divya',
    category: 'nursing',
    categoryLabel: 'Nursing in Germany',
    name: 'Divya Tejaswini',
    initials: 'DT',
    avatarBg: 'from-red-500 to-amber-500',
    originCity: 'Tirupati, AP',
    destinationCity: 'Munich',
    destinationState: 'Bavaria',
    programTitle: 'GNM Nurse Recognition & Placement',
    outcomeBadge: 'ICU Nurse · €3,250/mo',
    timelineTotal: '10 Months',
    germanLevel: 'Goethe B2',
    keyMetricLabel: 'Hospital Offer',
    keyMetricValue: '€3,250 / mo + Shift Bonus',
    quote:
      'As a GNM diploma holder, I worried whether German hospitals would accept my profile. Harry Overseas handled my Bavarian recognition file and placed me in a Munich ICU ward.',
    challengeSolved:
      'Mapped GNM clinical hours to Bavarian nursing board standards for seamless recognition.',
    milestones: [
      { phase: 'Language Track', timing: 'Months 1–6', detail: 'Completed A1 through B2 with dedicated nursing instructors.' },
      { phase: 'Document Apostille', timing: 'Month 7', detail: 'Verified GNM transcripts, experience letters, and Bavarian council forms.' },
      { phase: 'Contract & Flight', timing: 'Months 8–9', detail: 'Signed permanent ICU contract with flight reimbursement.' },
      { phase: 'Munich Arrival', timing: 'Month 10', detail: 'Met at Munich Airport, completed Anmeldung, and began ward onboarding.' },
    ],
    enquiryService: 'Nurse Requirement in Germany',
    enquiryLanguage: 'Complete Combo (A1-B1)',
    year: '2026',
    rating: 5,
  },
  {
    id: 'nursing-rohan',
    category: 'nursing',
    categoryLabel: 'Nursing in Germany',
    name: 'Rohan Mathew',
    initials: 'RM',
    avatarBg: 'from-rose-600 to-purple-600',
    originCity: 'Bengaluru, KA',
    destinationCity: 'Hamburg',
    destinationState: 'Hamburg',
    programTitle: 'B.Sc Nurse Placement + Family Track',
    outcomeBadge: 'Surgical Ward · Hamburg',
    timelineTotal: '8 Months',
    germanLevel: 'Telc B2',
    keyMetricLabel: 'Placement Fee',
    keyMetricValue: '₹0 Hospital Fee',
    quote:
      'Every detail promised in my Anantapur consultation happened on schedule. Within four months of starting at my Hamburg clinic, my wife joined me on a dependent visa.',
    challengeSolved:
      'Coordinated accelerated nursing visa alongside subsequent family reunion paperwork.',
    milestones: [
      { phase: 'B1/B2 Clinical Prep', timing: 'Months 1–5', detail: 'Focused on German patient charting and doctor briefings.' },
      { phase: 'Hamburg Clinic Offer', timing: 'Month 6', detail: 'Selected from 2 competing hospital offers in Northern Germany.' },
      { phase: 'Visa & Relocation', timing: 'Months 7–8', detail: 'Obtained nursing work visa and hospital apartment in Hamburg.' },
      { phase: 'Family Reunited', timing: 'Month 12', detail: 'Successfully brought spouse to Hamburg with A1 clearance.' },
    ],
    enquiryService: 'Nurse Requirement in Germany',
    enquiryLanguage: 'B2',
    year: '2025',
    rating: 5,
  },

  // ========================
  // 3. STUDENT VISA (3)
  // ========================
  {
    id: 'student-karthik',
    category: 'student',
    categoryLabel: 'Student Visa',
    name: 'Karthik Chowdary',
    initials: 'KC',
    avatarBg: 'from-blue-600 to-indigo-700',
    originCity: 'Anantapur, AP',
    destinationCity: 'Aachen',
    destinationState: 'North Rhine-Westphalia',
    programTitle: 'M.Sc. Automotive Engineering',
    outcomeBadge: 'Public University · €0 Tuition',
    timelineTotal: '6 Months',
    germanLevel: 'Goethe A2',
    keyMetricLabel: 'Tuition Saved',
    keyMetricValue: '100% Tuition-Free Public Admit',
    quote:
      'From APS certificate filing to uni-assist applications, blocked account setup, and my VFS interview in Hyderabad, Harry Overseas turned a confusing process into a clear checklist.',
    challengeSolved:
      'Resolved APS verification timeline pressure ahead of the Winter intake deadline.',
    milestones: [
      { phase: 'Profile & Shortlist', timing: 'Month 1', detail: 'Shortlisted 7 tuition-free German public engineering universities.' },
      { phase: 'APS & Applications', timing: 'Months 2–3', detail: 'Cleared APS in 5 weeks and crafted tailored German-style SOP & CV.' },
      { phase: 'Admit & Blocked Account', timing: 'Month 4', detail: 'Received public university admit in Aachen and funded Expatrio account.' },
      { phase: 'Visa & Arrival', timing: 'Months 5–6', detail: 'Visa stamped in 18 days; settled into student dorm in Aachen.' },
    ],
    enquiryService: 'Student Visa',
    enquiryLanguage: 'A2',
    year: '2026',
    rating: 5,
  },
  {
    id: 'student-sneha',
    category: 'student',
    categoryLabel: 'Student Visa',
    name: 'Sneha Deshmukh',
    initials: 'SD',
    avatarBg: 'from-indigo-500 to-sky-600',
    originCity: 'Pune, MH',
    destinationCity: 'Munich',
    destinationState: 'Bavaria',
    programTitle: 'M.Sc. Data Science & AI',
    outcomeBadge: 'Public Admit + Werkstudent',
    timelineTotal: '5.5 Months',
    germanLevel: 'Goethe B1',
    keyMetricLabel: 'Part-Time Role',
    keyMetricValue: '€18/hr Working Student',
    quote:
      'They helped me highlight my research projects in the exact format German admission committees look for. Within 6 weeks of landing in Munich, I landed a Werkstudent role.',
    challengeSolved:
      'Converted borderline ECTS credit mapping into a strong, well-documented university application.',
    milestones: [
      { phase: 'ECTS & SOP Audit', timing: 'Month 1', detail: 'Aligned module descriptions to meet German Master prerequisites.' },
      { phase: 'University Offers', timing: 'Months 2–3', detail: 'Secured 3 public university offers for Winter intake.' },
      { phase: 'Visa Approval', timing: 'Month 4', detail: 'Completed health insurance, blocked account, and VFS biometrics.' },
      { phase: 'Munich Campus Life', timing: 'Month 6', detail: 'Started classes and secured a paid Data Science Werkstudent job.' },
    ],
    enquiryService: 'Student Visa',
    enquiryLanguage: 'B1',
    year: '2026',
    rating: 5,
  },
  {
    id: 'student-arjun',
    category: 'student',
    categoryLabel: 'Student Visa',
    name: 'Arjun Rao',
    initials: 'AR',
    avatarBg: 'from-sky-500 to-blue-700',
    originCity: 'Visakhapatnam, AP',
    destinationCity: 'Berlin',
    destinationState: 'Berlin',
    programTitle: 'B.Sc. Computer Science (Studienkolleg)',
    outcomeBadge: 'Studienkolleg T-Kurs Admit',
    timelineTotal: '7 Months',
    germanLevel: 'Telc B1',
    keyMetricLabel: 'Intake Track',
    keyMetricValue: 'T-Kurs Berlin Public Seat',
    quote:
      'Going straight after 12th grade felt overwhelming for my parents. Having mentors both in Anantapur and Germany gave my family complete peace of mind from day one.',
    challengeSolved:
      'Prepared for Studienkolleg entrance math and German B1 simultaneously after Class 12 boards.',
    milestones: [
      { phase: 'German A1–B1', timing: 'Months 1–4', detail: 'Completed intensive B1 track at Harry Overseas Language Academy.' },
      { phase: 'Aufnahmetest Prep', timing: 'Month 5', detail: 'Practiced German math & language entrance tests for T-Kurs.' },
      { phase: 'Student Visa', timing: 'Month 6', detail: 'Secured visa with guardian & accommodation documentation.' },
      { phase: 'Berlin Enrollment', timing: 'Month 7', detail: 'Completed city registration and started T-Kurs classes in Berlin.' },
    ],
    enquiryService: 'Student Visa',
    enquiryLanguage: 'B1',
    year: '2025',
    rating: 5,
  },

  // ========================
  // 4. WORK & CHANCENKARTE (3)
  // ========================
  {
    id: 'work-vikram',
    category: 'work',
    categoryLabel: 'Chancenkarte & Work Visa',
    name: 'Vikramaditya Joshi',
    initials: 'VJ',
    avatarBg: 'from-purple-600 to-indigo-700',
    originCity: 'Hyderabad, TS',
    destinationCity: 'Frankfurt',
    destinationState: 'Hesse',
    programTitle: 'EU Blue Card · Senior Java Engineer',
    outcomeBadge: 'EU Blue Card · €64k/yr',
    timelineTotal: '3.5 Months',
    germanLevel: 'A2 Workplace',
    keyMetricLabel: 'Visa Turnaround',
    keyMetricValue: '21 Days Embassy Approval',
    quote:
      'Once I got my Frankfurt job offer, Harry Overseas verified my Anabin university status, audited the employment contract, and got my EU Blue Card approved in just 3 weeks.',
    challengeSolved:
      'Expedited degree recognition checks and employer Erklärungsformular documentation.',
    milestones: [
      { phase: 'Contract & Anabin Audit', timing: 'Week 1–2', detail: 'Confirmed H+ status and Blue Card salary threshold compliance.' },
      { phase: 'Document Packaging', timing: 'Weeks 3–5', detail: 'Prepared employer declaration, degree certificates, and insurance.' },
      { phase: 'VFS & Blue Card', timing: 'Weeks 6–10', detail: 'Approved in 21 days with zero additional queries from Ausländerbehörde.' },
      { phase: 'Frankfurt Onboarding', timing: 'Month 4', detail: 'Moved to Frankfurt and enrolled in A2 evening classes.' },
    ],
    enquiryService: 'Work Visa (EU Blue Card)',
    enquiryLanguage: 'A2',
    year: '2026',
    rating: 5,
  },
  {
    id: 'work-meera',
    category: 'work',
    categoryLabel: 'Chancenkarte & Work Visa',
    name: 'Meera Krishnan',
    initials: 'MK',
    avatarBg: 'from-violet-500 to-purple-700',
    originCity: 'Chennai, TN',
    destinationCity: 'Stuttgart',
    destinationState: 'Baden-Württemberg',
    programTitle: 'Chancenkarte (Opportunity Card)',
    outcomeBadge: 'Converted to Work Permit',
    timelineTotal: '5 Months',
    germanLevel: 'Goethe A2',
    keyMetricLabel: 'Job Conversion',
    keyMetricValue: 'Hired in 11 Weeks On-Site',
    quote:
      'The Opportunity Card let me fly to Germany legally to attend in-person interviews. Using the German-format CV and cover letter templates they built, I converted to a full-time contract in Stuttgart.',
    challengeSolved:
      'Calculated Chancenkarte points accurately and prepared strong financial proof & German CV.',
    milestones: [
      { phase: 'Points & ZAB Check', timing: 'Month 1', detail: 'Scored 7 Chancenkarte points via degree, experience, and A1/A2 German.' },
      { phase: 'Opportunity Card Visa', timing: 'Month 2', detail: 'Blocked account setup and 1-year Chancenkarte visa stamped.' },
      { phase: 'Stuttgart Job Hunt', timing: 'Months 3–4', detail: 'Attended 9 interviews with Baden-Württemberg logistics firms.' },
      { phase: 'Full-Time Permit', timing: 'Month 5', detail: 'Signed Supply Chain Analyst offer and switched to residence work permit.' },
    ],
    enquiryService: 'Chancenkarte (Opportunity Card)',
    enquiryLanguage: 'A2',
    year: '2026',
    rating: 5,
  },
  {
    id: 'work-nikhil',
    category: 'work',
    categoryLabel: 'Chancenkarte & Work Visa',
    name: 'Nikhil Kulkarni',
    initials: 'NK',
    avatarBg: 'from-fuchsia-600 to-purple-700',
    originCity: 'Bengaluru, KA',
    destinationCity: 'Nuremberg',
    destinationState: 'Bavaria',
    programTitle: 'Skilled Mechanical Engineer Work Visa',
    outcomeBadge: 'Permanent Contract · Bavaria',
    timelineTotal: '4.5 Months',
    germanLevel: 'Goethe B1',
    keyMetricLabel: 'Permit Type',
    keyMetricValue: 'Section 18b Skilled Visa',
    quote:
      'They coordinated directly with my German HR team to ensure the Federal Employment Agency pre-approval and my degree recognition matched word for word.',
    challengeSolved:
      'Prevented visa rejection due to mismatched job-title vs. university specialization codes.',
    milestones: [
      { phase: 'German B1 Polish', timing: 'Months 1–2', detail: 'Completed technical B1 speaking practice for engineering interviews.' },
      { phase: 'ZAB & BA Approval', timing: 'Month 3', detail: 'Aligned job contract with ZAB Statement of Comparability.' },
      { phase: 'Visa Stamping', timing: 'Month 4', detail: 'Obtained Section 18b visa cleanly on first submission.' },
      { phase: 'Nuremberg Settlement', timing: 'Month 5', detail: 'Started R&D role and transitioned smoothly into Bavarian life.' },
    ],
    enquiryService: 'Work Visa (EU Blue Card)',
    enquiryLanguage: 'B1',
    year: '2025',
    rating: 5,
  },

  // ========================
  // 5. FAMILY REUNION & ARRIVAL (3)
  // ========================
  {
    id: 'family-lakshmi-harish',
    category: 'family-arrival',
    categoryLabel: 'Family Reunion & Arrival',
    name: 'Lakshmi & Harish Babu',
    initials: 'LH',
    avatarBg: 'from-emerald-500 to-teal-600',
    originCity: 'Anantapur, AP',
    destinationCity: 'Düsseldorf',
    destinationState: 'North Rhine-Westphalia',
    programTitle: 'Spouse Reunion Visa + Goethe A1',
    outcomeBadge: 'Reunited in Düsseldorf',
    timelineTotal: '4.5 Months',
    germanLevel: 'Goethe A1',
    keyMetricLabel: 'Day-2 Milestone',
    keyMetricValue: 'Anmeldung Completed Day 2',
    quote:
      'We handled both my wife’s Goethe A1 coaching in Anantapur and the apostille/marriage verification file together. Our Düsseldorf arrival team even helped us finish Anmeldung on day two.',
    challengeSolved:
      'Avoided long marriage verification delays by preparing complete civil & municipal records upfront.',
    milestones: [
      { phase: 'A1 & Civil Docs', timing: 'Months 1–2', detail: 'Cleared Goethe A1 and completed MEA apostille on marriage records.' },
      { phase: 'Embassy Filing', timing: 'Month 3', detail: 'Submitted housing proof, salary slips, and spouse visa file.' },
      { phase: 'Visa Issued', timing: 'Month 4', detail: 'Received national D-visa for family reunification without verification hold.' },
      { phase: 'Düsseldorf Arrival', timing: 'Month 4.5', detail: 'Airport pickup, family health insurance, and Anmeldung done in 48 hours.' },
    ],
    enquiryService: 'Spouse / Family Reunion Visa',
    enquiryLanguage: 'A1',
    year: '2026',
    rating: 5,
  },
  {
    id: 'family-farhan-ayesha',
    category: 'family-arrival',
    categoryLabel: 'Family Reunion & Arrival',
    name: 'Farhan & Ayesha Begum',
    initials: 'FA',
    avatarBg: 'from-teal-500 to-emerald-700',
    originCity: 'Guntur, AP',
    destinationCity: 'Cologne',
    destinationState: 'North Rhine-Westphalia',
    programTitle: 'Family Relocation & Arrival Package',
    outcomeBadge: 'Full Setup in 5 Days',
    timelineTotal: '3 Months',
    germanLevel: 'Goethe A1',
    keyMetricLabel: 'Settlement Speed',
    keyMetricValue: 'Flat, Bank & Insurance in 5 Days',
    quote:
      'Landing in Germany with luggage and a child can be stressful. Having someone receive us at Frankfurt Airport, guide our ICE train to Cologne, and set up our bank and flat was priceless.',
    challengeSolved:
      'Eliminated first-week housing scams and German bureaucracy confusion for a young family.',
    milestones: [
      { phase: 'Pre-Departure Prep', timing: 'Month 1', detail: 'Verified temporary furnished apartment lease and landlord Wohnungsgeberbestätigung.' },
      { phase: 'Dependent Visa', timing: 'Month 2', detail: 'Coordinated embassy slots and travel insurance coverage.' },
      { phase: 'Airport Reception', timing: 'Arrival Day', detail: 'Met at Frankfurt Airport with SIM cards and ICE train tickets to Cologne.' },
      { phase: '5-Day Settlement', timing: 'Week 1', detail: 'Anmeldung, TK health insurance, and German IBAN bank account activated.' },
    ],
    enquiryService: 'Germany Arrival Assistance',
    enquiryLanguage: 'A1',
    year: '2026',
    rating: 5,
  },
  {
    id: 'family-sravani-pranav',
    category: 'family-arrival',
    categoryLabel: 'Family Reunion & Arrival',
    name: 'Sravani & Pranav',
    initials: 'SP',
    avatarBg: 'from-cyan-600 to-teal-700',
    originCity: 'Vijayawada, AP',
    destinationCity: 'Dresden',
    destinationState: 'Saxony',
    programTitle: 'Accommodation, WG & Anmeldung Support',
    outcomeBadge: 'Zero-Stress Settlement',
    timelineTotal: '2 Months',
    germanLevel: 'Goethe A2',
    keyMetricLabel: 'Housing Verified',
    keyMetricValue: 'Legal Lease + Anmeldung Ready',
    quote:
      'Finding verified housing from India is the hardest part of moving to Germany. Their German ground team inspected our lease, picked us up, and guided every form in Dresden.',
    challengeSolved:
      'Screened rental contracts in German and secured legitimate landlord confirmation for registration.',
    milestones: [
      { phase: 'Housing Search', timing: 'Weeks 1–3', detail: 'Shortlisted verified apartments near TU Dresden & city center.' },
      { phase: 'Lease Verification', timing: 'Week 4', detail: 'Reviewed Mietvertrag clauses, deposit rules, and utility splits.' },
      { phase: 'Airport & Rail', timing: 'Arrival Day', detail: 'Smooth airport reception and door-to-door transit guidance.' },
      { phase: 'Bureaucracy Done', timing: 'Week 1 in Germany', detail: 'Bürgerbüro Anmeldung, Rundfunkbeitrag setup, and bank activation.' },
    ],
    enquiryService: 'Germany Arrival Assistance',
    enquiryLanguage: 'A2',
    year: '2025',
    rating: 5,
  },
];
