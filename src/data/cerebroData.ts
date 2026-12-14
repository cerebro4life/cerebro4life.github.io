export interface TeamMember {
  name: string;
  initials: string;
}

export interface ProblemPoint {
  title: string;
  audience: "Students" | "Doctors" | "Campus Labs";
  description: string;
}

export interface SolutionPerspective {
  id: "students" | "doctors" | "universities" | "faculties";
  label: string;
  headline: string;
  summary: string;
  capabilities: {
    title: string;
    detail: string;
  }[];
}

export interface CompetitorCategory {
  id: string;
  code: string;
  name: string;
  examples: string;
  strengths: string;
  gaps: string;
}

export interface MatrixRow {
  feature: string;
  cerebro: string;
  labTools: string;
  examTools: string;
  lms: string;
  manualTools: string;
}

export interface CashFlowRow {
  year: string;
  universities: string;
  inflow: number;
  outflow: number;
  net: number;
  cumulative: number;
  note: string;
}

export interface CanvasBlock {
  key: string;
  title: string;
  group: "revenue" | "value" | "operations";
  items: string[];
}

export interface SwotItem {
  title: string;
  detail: string;
}

export const NAV_ITEMS = [
  { id: "introduction", label: "Introduction" },
  { id: "team", label: "Team" },
  { id: "problem", label: "Problem" },
  { id: "solution", label: "Solution" },
  { id: "comparison", label: "Comparison" },
  { id: "sdg", label: "SDG 4" },
  { id: "business", label: "Business" },
  { id: "swot", label: "SWOT" },
] as const;

export const TEAM_MEMBERS: TeamMember[] = [
  { name: "Omar Hossam", initials: "OH" },
  { name: "Omar Mohamed", initials: "OM" },
  { name: "Mariam Mostafa", initials: "MM" },
];

export const PROBLEM_POINTS: ProblemPoint[] = [
  {
    title: "Lab projects disappear when the session ends",
    audience: "Students",
    description:
      "Shared university lab computers reset or wipe files on restart, leaving students with no automatic way to save lecture projects to a personal account or continue working on them from home.",
  },
  {
    title: "Assignments scattered across disconnected platforms",
    audience: "Doctors",
    description:
      "There is no unified platform for assignments and tasks — one doctor posts files on Google Drive, another uses Google Classroom, and another relies on a separate portal or USB collection.",
  },
  {
    title: "Unmanaged Windows 10 PCs full of random files",
    audience: "Campus Labs",
    description:
      "Because lab computers run open, standard Windows 10 installations, students see random files left behind by previous classes and can even alter system settings across the OS, wasting time at the start of every session.",
  },
  {
    title: "Hard to find student info and course materials",
    audience: "Students",
    description:
      "Essential university information, schedules, and lecture materials live across fragmented portals, making everyday academic navigation confusing — especially for freshmen and non-technical faculties.",
  },
  {
    title: "Choosing a university major without real visibility",
    audience: "Students",
    description:
      "Early-year students rarely get structured access to coursework and materials from different majors before committing, contributing to late major switches and avoidable dropouts.",
  },
];

export const SOLUTION_PERSPECTIVES: SolutionPerspective[] = [
  {
    id: "students",
    label: "Students",
    headline: "Distraction-free labs that follow you home automatically",
    summary:
      "Every lab session opens into a clean, locked workspace connected to the student's account — no random files, no lost work, and no hunting across five platforms.",
    capabilities: [
      {
        title: "Auto-sync lab projects to personal companion app",
        detail:
          "Projects created during a lecture or lab are organized by session and synced straight to the student's personal web and mobile app so they can keep working from anywhere.",
      },
      {
        title: "One academic hub for materials and student info",
        detail:
          "Course slides, assignments, tasks, schedules, and university information live in one organized space instead of separate drives and portals.",
      },
      {
        title: "Progressive cross-major exploration",
        detail:
          "Early-year students can explore materials across all majors before committing; access narrows as they specialize to stay focused and align with university policy.",
      },
      {
        title: "University-verified project portfolio",
        detail:
          "Saved lab projects accumulate over Years 1 to 4 into a verified portfolio students can share for internships and graduate hiring.",
      },
    ],
  },
  {
    id: "doctors",
    label: "Doctors & TAs",
    headline: "Run teaching labs and practical exams from one console",
    summary:
      "Instead of juggling monitoring tools, exam browsers, and manual file transfers, doctors control the entire lab session smoothly from a single dashboard.",
    capabilities: [
      {
        title: "Push tasks and files to every lab PC instantly",
        detail:
          "Distribute starter code, CAD templates, datasets, or assignment briefs to 30–60 lab machines in one action.",
      },
      {
        title: "Live screen monitoring and broadcast",
        detail:
          "View student progress in real time or broadcast the doctor's screen directly to every station during demonstrations.",
      },
      {
        title: "Exam & focus app and web locking",
        detail:
          "Lock unauthorized applications and websites during supervised labs and practical exams without blocking required desktop software.",
      },
      {
        title: "Attendance logging and auto-collection",
        detail:
          "Record session attendance and automatically collect completed lab projects at the end of class — eliminating manual uploads and USB collection.",
      },
    ],
  },
  {
    id: "universities",
    label: "Universities",
    headline: "Replace 3–4 separate lab tools with one affordable layer",
    summary:
      "CEREBRO standardizes campus computer labs across faculties, keeps older machines clean and usable, and connects directly to existing university infrastructure.",
    capabilities: [
      {
        title: "OS-level standardization without wiping productivity",
        detail:
          "Locks down Windows lab PCs (with a lightweight Linux option for CS or general labs) so students cannot modify the underlying OS or leave clutter behind.",
      },
      {
        title: "Consolidates monitoring, exam lock, reset, and hub",
        detail:
          "Replaces disconnected licenses for lab control, exam lockdown, disk reset workflows, and ad-hoc file sharing under one predictable campus license.",
      },
      {
        title: "Connectors for existing campus systems",
        detail:
          "Designed to integrate with university SSO, student portals, Moodle, and Banner while maintaining campus IT security oversight.",
      },
      {
        title: "Anonymized retention and advising insights",
        detail:
          "Lab attendance, submissions, and freshman major exploration patterns help universities spot struggling or undecided students early.",
      },
    ],
  },
  {
    id: "faculties",
    label: "Multi-Faculty Apps",
    headline: "Built for real desktop software, not just web browsers",
    summary:
      "Browser-only lockdown tools fail in real practical courses. CEREBRO's OS lock layer runs cleanly alongside heavy faculty-specific desktop suites.",
    capabilities: [
      {
        title: "Computer Science & Software Labs",
        detail:
          "Full support for local coding IDEs, compilers, local runtimes, and session-tracked project folders.",
      },
      {
        title: "Engineering & Architecture Labs",
        detail:
          "Runs natively alongside AutoCAD, MATLAB, and simulation tools while capturing session drawings and models.",
      },
      {
        title: "Design & Media Labs",
        detail:
          "Supports Adobe Creative Cloud workflows with structured session saving straight to the student's cloud workspace.",
      },
      {
        title: "Business & General Computing Labs",
        detail:
          "Clean, guided desktop environment for Microsoft Office, analytics tools, and distraction-free practical exams.",
      },
    ],
  },
];

export const COMPETITOR_CATEGORIES: CompetitorCategory[] = [
  {
    id: "lab-mgmt",
    code: "A",
    name: "Classroom & Lab Management",
    examples: "Veyon, NetSupport School, LanSchool",
    strengths:
      "Live screen monitoring, broadcasting the doctor's screen, locking lab PCs, and pushing files to lab computers.",
    gaps:
      "Built only for basic IT and teacher control. No student companion web or mobile app, no automatic saving of session projects to personal accounts, no university info or course materials, and no cross-major exploration.",
  },
  {
    id: "exam-lock",
    code: "B",
    name: "Exam Lockdown Software",
    examples: "Safe Exam Browser, Respondus LockDown Browser",
    strengths:
      "Strict browser lockdown and cheating prevention during online exams.",
    gaps:
      "Useful only during exams, not daily teaching labs. No support for multi-faculty desktop apps (IDEs, AutoCAD, Adobe, MATLAB), session project tracking, or course material distribution.",
  },
  {
    id: "lms",
    code: "C",
    name: "University LMS Platforms",
    examples: "Moodle, Canvas, Blackboard",
    strengths:
      "Hosting lecture slides, announcements, grades, and manual assignment uploads.",
    gaps:
      "Web-only portals. Cannot lock lab computers, monitor student screens, or auto-collect files from lab PCs. Freshmen cannot explore materials across all majors before specializing.",
  },
  {
    id: "reset-manual",
    code: "D",
    name: "Lab Reset & Manual File Transfer",
    examples: "Deep Freeze + Google Drive, GitHub, USB Drives",
    strengths:
      "Deep Freeze wipes shared lab PCs on restart; Drive, GitHub, and USBs are free for moving files home.",
    gaps:
      "Fully disconnected. Students lose hours of work if they forget to back up before a reset. No automatic session history, and doctors get no lab control or attendance tracking.",
  },
];

export const FEATURE_MATRIX: MatrixRow[] = [
  {
    feature: "OS / App Lock Layer on Lab PCs",
    cerebro: "YES",
    labTools: "PARTIAL",
    examTools: "Exam Only",
    lms: "NO",
    manualTools: "NO",
  },
  {
    feature: "Push Tasks & Files to All Lab PCs",
    cerebro: "YES",
    labTools: "YES",
    examTools: "NO",
    lms: "Manual",
    manualTools: "NO",
  },
  {
    feature: "Live Screen Monitor & Broadcast",
    cerebro: "YES",
    labTools: "YES",
    examTools: "NO",
    lms: "NO",
    manualTools: "NO",
  },
  {
    feature: "Exam / Focus App & Web Locking",
    cerebro: "YES",
    labTools: "PARTIAL",
    examTools: "YES",
    lms: "NO",
    manualTools: "NO",
  },
  {
    feature: "Auto-Collect Lab Session Projects",
    cerebro: "YES",
    labTools: "BASIC",
    examTools: "NO",
    lms: "Manual",
    manualTools: "NO",
  },
  {
    feature: "Auto Sync Lab Projects to Personal App",
    cerebro: "YES",
    labTools: "NO",
    examTools: "NO",
    lms: "NO",
    manualTools: "Manual",
  },
  {
    feature: "Course Materials & University Info",
    cerebro: "YES",
    labTools: "NO",
    examTools: "NO",
    lms: "YES",
    manualTools: "NO",
  },
  {
    feature: "Progressive Cross-Major Exploration",
    cerebro: "YES",
    labTools: "NO",
    examTools: "NO",
    lms: "NO",
    manualTools: "NO",
  },
  {
    feature: "Multi-Faculty Desktop App Support (IDEs, CAD, Adobe)",
    cerebro: "YES",
    labTools: "YES",
    examTools: "NO",
    lms: "NO",
    manualTools: "NO",
  },
  {
    feature: "Pricing Model",
    cerebro: "All-in-one affordable",
    labTools: "Free / Paid (Lab Only)",
    examTools: "Free / Paid (Exam Only)",
    lms: "High (LMS Only)",
    manualTools: "Free (Unconnected)",
  },
];

export const COMPETITIVE_ADVANTAGES = [
  {
    title: "One platform instead of four",
    detail:
      "Lab monitoring, exam locking, file collection, and student materials live in one system so universities stop installing, paying for, and maintaining separate software.",
  },
  {
    title: "Built for multi-faculty real software",
    detail:
      "Unlike browser-only exam tools, CEREBRO works across CS, Engineering, Design, and Business labs using desktop apps like IDEs, AutoCAD, MATLAB, Adobe, and Office.",
  },
  {
    title: "Value for both sides of the lab",
    detail:
      "Doctors run sessions faster and fairer, while students keep their lab work, explore majors, and stay organized in their personal companion app.",
  },
  {
    title: "Strong switching protection",
    detail:
      "Once installed in campus labs and connected to student accounts, both doctors and students rely on CEREBRO every week — making single-purpose tools hard to substitute.",
  },
];

export const SDG4_PILLARS = [
  {
    title: "Cleaner, equitable lab access for every faculty",
    detail:
      "Shared lab computers are often cluttered and intimidating, especially for freshmen and non-technical faculties. CEREBRO's clean lock layer removes confusion and eliminates wasted time at the start of every session.",
  },
  {
    title: "Extending the lifespan of older lab hardware",
    detail:
      "A lightweight lock layer — and a lightweight Linux build option for CS and general labs — helps universities with smaller budgets keep older lab PCs fast, standardized, and usable.",
  },
  {
    title: "Continuous learning from campus lab to home",
    detail:
      "Automatic session cloud syncing ensures students never lose hours of classwork to shared-PC resets and can continue building their skills and verified portfolios from anywhere.",
  },
  {
    title: "Smarter major choices and stronger retention",
    detail:
      "Giving early-year students guided access to materials across majors helps them choose the right field with confidence, reducing late switches and university dropouts.",
  },
];

export const CASH_FLOW_ROWS: CashFlowRow[] = [
  {
    year: "Year 0",
    universities: "MVP Build",
    inflow: 0,
    outflow: 17000,
    net: -17000,
    cumulative: -17000,
    note: "MVP engineering, legal setup, branding, and test lab PCs.",
  },
  {
    year: "Year 1",
    universities: "1 Pilot University",
    inflow: 14360,
    outflow: 39600,
    net: -25240,
    cumulative: -42240,
    note: "Pilot university receives 50% discount while validating CEREBRO live on campus.",
  },
  {
    year: "Year 2",
    universities: "4 Universities",
    inflow: 102000,
    outflow: 92400,
    net: 9600,
    cumulative: -32640,
    note: "First profitable operating year with 4 universities paying full license pricing.",
  },
  {
    year: "Year 3",
    universities: "10 Universities",
    inflow: 252000,
    outflow: 186000,
    net: 66000,
    cumulative: 33360,
    note: "All startup costs recovered; positive cumulative cash flow of +$33,360.",
  },
];

export const REVENUE_STREAMS = [
  {
    name: "University License",
    share: "~75%",
    price: "$6 / student / year + $2,000 setup",
    detail:
      "Core campus SaaS subscription (e.g., $18,000/year for 3,000 students) plus a one-time campus installation and integration fee; 50% first-year pilot discount.",
  },
  {
    name: "Student Pro Add-On",
    share: "~15%",
    price: "$2 / month ($24 / year)",
    detail:
      "Core lab layer and companion app stay free for all students. Optional Pro tier unlocks extra cloud storage, custom portfolio themes, and lifetime post-graduation archiving.",
  },
  {
    name: "Employer Talent Portal",
    share: "~10%",
    price: "$1,200 / year per company",
    detail:
      "Recruiter dashboard to discover university-verified student project portfolios and post major-targeted internships.",
  },
];

export const BUSINESS_CANVAS_BLOCKS: CanvasBlock[] = [
  {
    key: "value-propositions",
    title: "Value Propositions",
    group: "value",
    items: [
      "Universities: one affordable platform replacing 3–4 lab tools (monitoring, exam lock, disk reset/session tracking, advising) while keeping older PCs clean and reducing dropouts.",
      "Doctors & TAs: run the entire lab from one dashboard — push tasks and files, lock apps/sites in exams, monitor/broadcast screens, log attendance, and auto-collect projects.",
      "Students: distraction-free lab PCs, auto-synced session projects in their companion app, and one hub for materials, university info, and cross-major exploration.",
      "Employers: university-verified student projects instead of relying on CVs alone.",
    ],
  },
  {
    key: "customer-segments",
    title: "Customer Segments",
    group: "value",
    items: [
      "Public and private universities: administration, deans, IT departments, and lab coordinators (paying).",
      "Daily lab operators: doctors and teaching assistants running practical labs and exams.",
      "Daily learners: college students in Years 1–4 across CS, Engineering, Design, and Business.",
      "Employers and recruiters seeking interns and graduates with verified project work (paying).",
    ],
  },
  {
    key: "channels",
    title: "Channels",
    group: "value",
    items: [
      "Direct B2B outreach and campus pilot agreements.",
      "Built directly into university lab PCs and used every session.",
      "Companion web and mobile app (App Store, Google Play, Web).",
      "Orientation weeks, student clubs, campus ambassadors, career fairs, portfolio links, and EdTech events.",
    ],
  },
  {
    key: "customer-relationships",
    title: "Customer Relationships",
    group: "value",
    items: [
      "Universities: dedicated installation, tech support, security onboarding, and quarterly usage/retention reports.",
      "Doctors & TAs: onboarding workshops, quick-start guides, and priority support during exam periods.",
      "Students: self-service companion app, in-app guidance, and campus ambassadors.",
      "Employers: self-service recruiter talent dashboard.",
    ],
  },
  {
    key: "key-partners",
    title: "Key Partners",
    group: "operations",
    items: [
      "Pilot university IT departments, deans, and academic advising offices.",
      "Cloud infrastructure providers (AWS / Google Cloud / Azure startup credits).",
      "Student unions and campus ambassadors.",
      "Incubators, education NGOs, and UN SDG 4 grant programs.",
      "Tech companies and recruiters offering internships and graduate roles.",
    ],
  },
  {
    key: "key-activities",
    title: "Key Activities",
    group: "operations",
    items: [
      "Build and harden the OS lock layer across Windows updates alongside IDEs, AutoCAD, Adobe, MATLAB, and Office.",
      "Develop and maintain the student companion web/mobile app and cloud sync.",
      "Execute lab installations, IT security audits, and campus system integrations.",
      "Run the Year 1 pilot university and expand to 4 then 10 universities nationwide.",
      "Measure SDG 4 impact across accessibility, lab efficiency, and student retention.",
    ],
  },
  {
    key: "key-resources",
    title: "Key Resources",
    group: "operations",
    items: [
      "CEREBRO lab OS/lock layer (Windows shell + lightweight Linux build) and doctor control console.",
      "Student companion app with session-organized cloud storage.",
      "University connectors (SSO, student portals, Moodle, Banner).",
      "Core engineering, security, and B2B onboarding team.",
      "Pilot case studies and anonymized lab-usage insights.",
    ],
  },
  {
    key: "cost-structure",
    title: "Cost Structure",
    group: "revenue",
    items: [
      "Fixed: core team (OS/lock-layer engineering, web/mobile dev, security, B2B sales) — largest driver, scaling from $24k to $108k.",
      "Fixed: base cloud servers, security testing, development tools, legal/data-privacy compliance, university IP agreements, and B2B demos.",
      "Variable: cloud storage and bandwidth per university, campus support, ambassador incentives, and payment processing fees.",
    ],
  },
];

export const SWOT_DATA: Record<
  "strengths" | "weaknesses" | "opportunities" | "threats",
  { label: string; summary: string; items: SwotItem[] }
> = {
  strengths: {
    label: "Strengths",
    summary: "What CEREBRO uniquely delivers for both sides of the campus lab",
    items: [
      {
        title: "One system for both students and doctors",
        detail:
          "Combines lab control, exam security, university info, course materials, and student projects in one unified interface.",
      },
      {
        title: "Students never lose their lab work",
        detail:
          "Organizes lab projects by session and syncs them automatically to the student's personal web/mobile app before shared PCs reset.",
      },
      {
        title: "Easier and cleaner lab experience (SDG 4)",
        detail:
          "Replaces messy shared desktops with a clean lock layer that simplifies labs for freshmen and non-technical faculties while cutting wasted start-of-session time.",
      },
      {
        title: "Smarter way to choose a major",
        detail:
          "Progressive cross-major access lets early-year students inspect fields before committing, then narrows focus as they specialize.",
      },
      {
        title: "Saves doctors time and keeps exams fair",
        detail:
          "App/web locking, attendance tracking, live screen monitoring, and automatic project collection from one console make practical exams far more reliable.",
      },
    ],
  },
  weaknesses: {
    label: "Weaknesses",
    summary: "Real engineering, bandwidth, and adoption hurdles we plan for openly",
    items: [
      {
        title: "Hard to build and maintain at the OS level",
        detail:
          "Engineering a lock layer that coexists smoothly with IDEs, AutoCAD, Adobe, MATLAB, and Office is far more complex than building a web app.",
      },
      {
        title: "The Windows vs. Linux trade-off",
        detail:
          "A custom Linux OS cannot run Windows-only tools like AutoCAD or Adobe, while a Windows lock layer requires ongoing hardening across Windows updates.",
      },
      {
        title: "Heavy network and cloud storage needs",
        detail:
          "Live screen monitoring across 30–60 lab PCs taxes local lab bandwidth, and syncing large CAD or design files increases cloud storage costs.",
      },
      {
        title: "Slow university IT approval",
        detail:
          "System-level monitoring, app locking, and campus integrations require strict university IT security audits that can extend rollout timelines.",
      },
      {
        title: "Could feel too restrictive if designed poorly",
        detail:
          "If monitoring, blocking, or narrowing major access feels harsh, students could perceive CEREBRO as a lockdown tool rather than a supportive workspace.",
      },
    ],
  },
  opportunities: {
    label: "Opportunities",
    summary: "Institutional trends accelerating demand for unified lab infrastructure",
    items: [
      {
        title: "Replacing multiple lab tools with one",
        detail:
          "Most universities pay for or maintain 3–4 separate tools (lab monitoring, exam lockdown, disk reset, and LMS) that CEREBRO can consolidate.",
      },
      {
        title: "Growing need for in-person practical exams",
        detail:
          "As AI makes take-home assignments easier to cheat on, universities are returning to supervised, locked-down lab sessions and practical exams.",
      },
      {
        title: "Building real student portfolios",
        detail:
          "Multi-year lab work saved in the companion app grows into a university-verified portfolio students can present for internships and jobs.",
      },
      {
        title: "Making older lab PCs useful again (SDG 4)",
        detail:
          "A lightweight lock layer and optional lightweight Linux build help budget-constrained universities extend older hardware life and qualify for SDG 4 grants.",
      },
      {
        title: "Actionable insights for universities",
        detail:
          "Attendance, submission, and cross-major exploration trends help campuses spot struggling or undecided students early and reduce dropouts.",
      },
    ],
  },
  threats: {
    label: "Threats",
    summary: "External market, security, and campus-policy risks to mitigate",
    items: [
      {
        title: "Existing free and paid lab software",
        detail:
          "Incumbents like Veyon, Safe Exam Browser, Moodle, NetSupport School, and LanSchool are entrenched; convincing IT teams to switch takes proof.",
      },
      {
        title: "Students trying to bypass the lock layer",
        detail:
          "Tech-savvy CS and Engineering students will test shortcuts, Task Manager, USB booting, and network tricks — any public bypass risks campus trust.",
      },
      {
        title: "OS updates and antivirus conflicts",
        detail:
          "Major Windows updates, campus Group Policy changes, or university antivirus tools can unexpectedly break lock screens or screen sharing.",
      },
      {
        title: "Privacy and university IP concerns",
        detail:
          "Screen monitoring, attendance logging, and syncing campus work to personal accounts require clear data-privacy rules and university IP agreements.",
      },
      {
        title: "Shift toward BYOD or cloud labs",
        detail:
          "Universities moving toward Bring Your Own Device policies or cloud virtual desktops could reduce reliance on physical lab PCs over time.",
      },
    ],
  },
};

export const SOCIAL_LINKS = [
  {
    name: "TikTok",
    handle: "@cerebro4life",
    href: "https://www.tiktok.com/@cerebro4life",
    icon: "tiktok" as const,
  },
  {
    name: "Instagram",
    handle: "@cerebro4life",
    href: "https://www.instagram.com/cerebro4life/",
    icon: "instagram" as const,
  },
  {
    name: "YouTube",
    handle: "@cerebro4life",
    href: "https://www.youtube.com/@cerebro4life",
    icon: "youtube" as const,
  },
  {
    name: "Facebook",
    handle: "CEREBRO",
    href: "https://www.facebook.com/profile.php?id=61597176193129",
    icon: "facebook" as const,
  },
];
