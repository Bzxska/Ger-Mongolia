import type {
  GerEvent,
  MiniWorkshop,
  ProgramPillar,
  Testimonial,
  TournamentProject,
} from '../types';

export const ASSET_PATHS = {
  heroFoundry: './src/assets/images/hero_ger_foundry_1796042609996.jpg',
  educationSpotlight:
    './src/assets/images/education_center_spotlight_1796042610643.jpg',
  speakerHall: './src/assets/images/speaker_series_hall_1796042612418.jpg',
  engineeringLab: './src/assets/images/engineering_impact_lab_1796042616647.jpg',
  workshopSocratic:
    './src/assets/images/workshop_socratic_educator_1796053604417.jpg',
  workshopPitch:
    './src/assets/images/workshop_pitch_founder_1796053607046.jpg',
  workshopSensor:
    './src/assets/images/workshop_sensor_engineer_1796053606749.jpg',
  workshopSoftware:
    './src/assets/images/workshop_software_mentor_1796053608524.jpg',
} as const;

export const IMPACT_METRICS = [
  {
    value: '1,840+',
    label: 'Students mentored since 2023',
    context: 'Ulaanbaatar, Darkhan & Erdenet',
  },
  {
    value: '36',
    label: 'Speaker series & build labs',
    context: 'Open admission for youth ages 15–24',
  },
  {
    value: '₮48M',
    label: 'Annual micro-grant pool',
    context: 'Equity-free awards for student teams',
  },
  {
    value: '14',
    label: 'Student projects operating',
    context: 'Built through Ger Mongolia programs & labs',
  },
];

export const PROGRAM_PILLARS: ProgramPillar[] = [
  {
    id: 'pillar-education',
    index: '01',
    track: 'Education & Youth Development',
    title: 'Education & Youth Development',
    focus:
      'Academic support, scholarships, literacy, mentorship, and skill-building workshops.',
    bestFor: 'Programs aimed at students, schools, or lifelong learners.',
    summary:
      'Academic support, scholarships, literacy, mentorship, and skill-building workshops designed for students, schools, and lifelong learners.',
    deliverables: [
      'Socratic seminar and peer tutoring circles',
      'Youth scholarship & academic mentoring fellowships',
      'Practical skill-building weekend workshops',
    ],
    annualCadence: '14 programs / year · Open to students & educators',
    image: ASSET_PATHS.educationSpotlight,
    imageAlt:
      'Young Mongolian students engaged in an interactive academic learning and mentorship session in Ulaanbaatar',
  },
  {
    id: 'pillar-business',
    index: '02',
    track: 'Business & Economic Empowerment',
    title: 'Business & Economic Empowerment',
    focus:
      'Student trading competitions for high school and university students, entrepreneurship training, financial literacy, micro-grants, and startup incubation.',
    bestFor:
      'Students competing in live trading simulations, building ventures, or developing financial literacy.',
    summary:
      'Student trading competitions for high school and university students alongside entrepreneurship training, financial literacy, micro-grants, and startup incubation.',
    deliverables: [
      'High-school & university student trading competition',
      'Startup incubation and venture pitch clinics',
      'Unit economics, market risk & financial literacy workshops',
      'Equity-free micro-grants for youth founders',
    ],
    annualCadence: '12 incubations & trading rounds / year · Open to high school & university students',
    image: ASSET_PATHS.speakerHall,
    imageAlt:
      'A Mongolian founder speaking on stage during a Ger Mongolia youth economic seminar while attendees take notes',
  },
  {
    id: 'pillar-policy',
    index: '03',
    track: 'Policy, Governance & Civic Engagement',
    title: 'Policy, Governance & Civic Engagement',
    focus:
      'Political science mock trials, policy research, public policy advocacy, civic education, legal aid, and youth leadership in governance.',
    bestFor:
      'High school and university students debating mock trials, influencing systemic change, or training as future policymakers.',
    summary:
      'Political science mock trials, public policy advocacy, civic education, legal aid, and youth leadership in government and civic institutions.',
    deliverables: [
      'High-school & university Political Science Mock Trial tournament',
      'Municipal policy research & student working groups',
      'Civic education, legal advocacy & legislative debate summits',
    ],
    annualCadence: 'Mock trial season + 8 policy roundtables / year · Civic fellows',
  },
  {
    id: 'pillar-technology',
    index: '04',
    track: 'Technology & Innovation',
    title: 'Technology & Innovation',
    focus:
      'Digital literacy, coding bootcamps, AI education, sensor hardware labs, and tech-driven social solutions.',
    bestFor:
      'Bridging the digital divide and modernizing how communities build tools and access information.',
    summary:
      'Digital literacy, coding bootcamps, AI education, and tech-driven social solutions bridging the digital divide and modernizing community information access.',
    deliverables: [
      'Full-stack web development and AI literacy labs',
      '48-hour civic software and hardware hackathon sprints',
      'Open-source Mongolian language tool repositories',
    ],
    annualCadence: '10 technical labs / year · Beginners to builders',
    image: ASSET_PATHS.engineeringLab,
    imageAlt:
      'Young Mongolian software engineers collaborating on digital technology solutions in a modern tech studio',
  },
];

export const TOURNAMENT_STAGES = [
  {
    step: 'Round 01',
    title: 'Registration & Market Bootcamp',
    timeline: 'Weeks 1–2',
    description:
      'High school teams (1–3 students) and university teams (1–4 students) enroll in their division, receive virtual trading accounts, and join pre-competition workshops on equities, FX, commodities, and position sizing.',
  },
  {
    step: 'Round 02',
    title: 'Simulated Multi-Asset Trading',
    timeline: 'Weeks 3–6',
    description:
      'Teams trade across four scored market sessions responding to real-time macro releases, earnings catalysts, and regional commodity swings. Rankings reward risk-adjusted returns and drawdown discipline over reckless leverage.',
  },
  {
    step: 'Round 03',
    title: 'Live Finals & Strategy Defense',
    timeline: 'Jan 16, 2027',
    description:
      'Top high-school and university finalists compete in a live timed trading case at Ger Innovation Hall and defend their portfolio thesis and risk memo before practicing analysts and finance faculty for scholarships and awards.',
  },
];

export const INITIAL_PROJECTS: TournamentProject[] = [
  {
    id: 'proj-nomad-studio',
    title: 'Nomad Studio Learning Lab',
    founder: 'Tenuun Bat-Erdene',
    institution: 'National University of Mongolia',
    city: 'Ulaanbaatar',
    track: 'Education & Youth Development',
    cohort: 'Spring 2026 Finalist',
    stage: 'Active Organization',
    conventionalApproach:
      'Traditional private education centers pack 25–35 students into lecture rows, drilling standardized exam worksheets with passive note-taking and uniform pacing.',
    reimaginedApproach:
      'Runs eight-student Socratic project pods where teenagers learn mathematics and analytical writing by building bilingual software simulations, debating case briefs, and mentoring younger peers.',
    summary:
      'A student-founded Ulaanbaatar education center replacing rote test prep with small-group Socratic seminars, applied coding studios, and sliding-scale tuition that funds rural scholarship seats.',
    metrics: [
      { label: 'Active Learners', value: '142' },
      { label: '2-Semester Retention', value: '94%' },
      { label: 'Grant Awarded', value: '₮8.5M' },
    ],
    grantStatus: 'Cohort 04 Top Grant Recipient',
    endorsements: 64,
    featured: true,
    image: ASSET_PATHS.educationSpotlight,
    imageCaption:
      'Fig. 1 — Small-group Socratic mathematics and coding seminar inside Nomad Studio Learning Lab, Bayanzürkh District.',
  },
  {
    id: 'proj-salhi-sense',
    title: 'SalhiSense Community Grid',
    founder: 'Anujin Ganzorig & Bilguun T.',
    institution: 'Mongolian University of Science & Technology',
    city: 'Ulaanbaatar',
    track: 'Technology & Innovation',
    cohort: 'Spring 2026 Finalist',
    stage: 'Running Pilot',
    conventionalApproach:
      'City air-quality readings rely on sparse municipal towers that miss block-by-block winter smoke inversions inside residential ger neighborhoods.',
    reimaginedApproach:
      'Assembles sub-₮95,000 solar-assisted PM2.5 nodes built with high-school physics clubs, publishing open street-level winter alerts via SMS and lightweight Mongolian web maps.',
    summary:
      'Student-engineered particulate sensor network deployed across 18 schoolyards in Songinokhairkhan District so families and principals can schedule outdoor activities safely.',
    metrics: [
      { label: 'Active Nodes', value: '18' },
      { label: 'Unit Build Cost', value: '₮92k' },
      { label: 'SMS Subscribers', value: '620' },
    ],
    grantStatus: 'Hardware Prototyping Award',
    endorsements: 51,
  },
  {
    id: 'proj-bichig-code',
    title: 'BichigCode Interactive Lab',
    founder: 'Munkh-Orgil Enkhbat',
    institution: 'Shine Mongol Institute of Technology',
    city: 'Ulaanbaatar',
    track: 'Technology & Innovation',
    cohort: 'Autumn 2025 Alumni',
    stage: 'Active Organization',
    conventionalApproach:
      'Introductory computer science platforms assume fluent English vocabulary, shutting out provincial teenagers before they write their first loop.',
    reimaginedApproach:
      'Browser-based Python and web-engineering studio authored natively in Mongolian with offline-sync exercises tailored for aimag school computer labs on low-bandwidth connections.',
    summary:
      'Offline-resilient Mongolian programming curriculum used by nine provincial public schools without requiring high-speed fiber connections.',
    metrics: [
      { label: 'Partner Schools', value: '9' },
      { label: 'Completed Exercises', value: '11.4k' },
      { label: 'Grant Awarded', value: '₮6.0M' },
    ],
    grantStatus: 'Cohort 03 Winner',
    endorsements: 47,
  },
  {
    id: 'proj-kherlen-co-op',
    title: 'Kherlen Youth Dairy Ledger',
    founder: 'Saran-Gua Dorj',
    institution: 'University of Finance and Economics',
    city: 'Darkhan',
    track: 'Business & Economic Empowerment',
    cohort: 'Spring 2026 Finalist',
    stage: 'Running Pilot',
    conventionalApproach:
      'Small rural herding families sell raw milk to seasonal brokers with paper tallies, lacking verified quality logs needed to reach urban specialty buyers.',
    reimaginedApproach:
      'Student-managed cold-chain collection co-op pairing simple mobile batch tracking with transparent direct contracts to six Ulaanbaatar artisan bakeries.',
    summary:
      'Direct-to-bakery dairy cooperative improving household seasonal margins by 28% while training local university students in agricultural supply-chain finance.',
    metrics: [
      { label: 'Partner Herders', value: '24' },
      { label: 'Margin Lift', value: '+28%' },
      { label: 'Bakery Accounts', value: '6' },
    ],
    grantStatus: 'Social Enterprise Finalist',
    endorsements: 39,
  },
  {
    id: 'proj-altai-reading-trunk',
    title: 'Altai Traveling Science Trunks',
    founder: 'Chinguun Boldbaatar',
    institution: 'Orkhon Empathy School',
    city: 'Erdenet',
    track: 'Policy, Governance & Civic Engagement',
    cohort: 'Spring 2026 Finalist',
    stage: 'Active Organization',
    conventionalApproach:
      'Rural school donations often ship outdated textbooks that sit unused in storage without laboratory materials or local teacher facilitation.',
    reimaginedApproach:
      'Rotates durable birch-wood experimental kits—optics lenses, Arduino sensors, and Mongolian lab manuals—every six weeks between rural soum schools with student-led weekend workshops.',
    summary:
      'Circulating hands-on physics and biology trunks reaching 410 rural middle-schoolers across Bulgan and Orkhon provinces.',
    metrics: [
      { label: 'Students Reached', value: '410' },
      { label: 'Active Trunks', value: '12' },
      { label: 'Soum Schools', value: '7' },
    ],
    grantStatus: 'Regional Impact Grant',
    endorsements: 43,
  },
  {
    id: 'proj-tenger-debate-commons',
    title: 'Tenger Applied Economics Studio',
    founder: 'Nomin-Erdene Purev',
    institution: 'National University of Mongolia',
    city: 'Ulaanbaatar',
    track: 'Education & Youth Development',
    cohort: 'Autumn 2025 Alumni',
    stage: 'Running Pilot',
    conventionalApproach:
      'High-school civic and economics clubs emphasize abstract theoretical essays disconnected from municipal budgets or household business decisions.',
    reimaginedApproach:
      'Evening neighborhood workshops where high-schoolers audit real local micro-businesses, build plain-language financial models, and present proposals to small shop owners.',
    summary:
      'Applied economics education center bridging classroom theory and neighborhood entrepreneurship across Sukhbaatar and Chingeltei districts.',
    metrics: [
      { label: 'Workshop Fellows', value: '86' },
      { label: 'Local Shops Advised', value: '19' },
      { label: 'Grant Awarded', value: '₮5.0M' },
    ],
    grantStatus: 'Cohort 03 Finalist',
    endorsements: 33,
  },
];

export const INITIAL_EVENTS: GerEvent[] = [
  {
    id: 'evt-speaker-edtech',
    title: 'Rebuilding How Mongolia Learns: Beyond Lecture Halls',
    category: 'Speaker Series',
    dateLabel: 'Dec 12, 2026',
    timeLabel: '18:00 – 20:00 ULAT',
    venue: 'Ger Innovation Hall, Peace Avenue',
    city: 'Ulaanbaatar',
    speaker: 'Delgermaa Tsogtbaatar',
    speakerRole: 'Co-Founder, Steppe EdTech Collective & Former MIT Fellow',
    description:
      'An unfiltered fireside conversation and live Q&A on starting modern learning studios, designing project-based Mongolian curricula, and balancing social mission with sustainable tuition.',
    capacity: 120,
    seatsTaken: 94,
    track: 'Education & Youth Development',
  },
  {
    id: 'evt-comp-trading',
    title: 'Mongolia Youth Trading Competition (High School & University)',
    category: 'Competitions',
    dateLabel: 'Jan 16, 2027',
    timeLabel: '10:00 – 17:00 ULAT',
    venue: 'Ger Innovation Hall & Market Lab',
    city: 'Ulaanbaatar',
    speaker: 'Ger Mongolia Business & Finance Desk',
    speakerRole: 'Separate High-School & University Divisions',
    description:
      'A multi-round simulated equities, FX, and commodities trading competition for high school and university students. Teams manage portfolio risk, execute live market cases, and defend strategy memos before practicing analysts.',
    capacity: 150,
    seatsTaken: 86,
    track: 'Business & Economic Empowerment',
  },
  {
    id: 'evt-comp-mock-trial',
    title: 'Political Science & Civic Mock Trial Tournament',
    category: 'Competitions',
    dateLabel: 'Jan 30, 2027',
    timeLabel: '09:30 – 17:30 ULAT',
    venue: 'NUM Moot Courtroom, Building II',
    city: 'Ulaanbaatar',
    speaker: 'Ger Mongolia Policy & Law Fellows',
    speakerRole: 'Judged by Constitutional Scholars & Policy Practitioners',
    description:
      'Students step into the roles of prosecutors, defense counsel, and policy witnesses in a full-day political science mock trial—arguing constitutional and public-governance cases with written briefs and live cross-examination.',
    capacity: 100,
    seatsTaken: 62,
    track: 'Policy, Governance & Civic Engagement',
  },
  {
    id: 'evt-lab-solar-hardware',
    title: 'Cold-Climate Sensor & Solar Prototyping Weekend Lab',
    category: 'Workshops & Labs',
    dateLabel: 'Jan 09, 2027',
    timeLabel: '10:00 – 16:30 ULAT',
    venue: 'MUST Makerspace, Room 304',
    city: 'Ulaanbaatar',
    speaker: 'Bat-Ochir Namsrai',
    speakerRole: 'Lead Hardware Engineer, Gobi CleanTech',
    description:
      'Bring a laptop and build a working -30°C battery-managed sensor logger from schematic to PCB enclosure. All microcontrollers and sensor kits are provided free to youth attendees.',
    capacity: 40,
    seatsTaken: 31,
    track: 'Technology & Innovation',
  },
  {
    id: 'evt-speaker-software-export',
    title: 'Building Global Software Products from Ulaanbaatar',
    category: 'Speaker Series',
    dateLabel: 'Jan 23, 2027',
    timeLabel: '18:30 – 20:15 ULAT',
    venue: 'Ger Innovation Hall, Peace Avenue',
    city: 'Ulaanbaatar',
    speaker: 'Zolboo Altangerel',
    speakerRole: 'Principal Engineer, Nomadic Cloud Systems',
    description:
      'How Mongolian university engineers can contribute to international open-source ecosystems, architect resilient distributed software, and launch developer tools from Ulaanbaatar.',
    capacity: 110,
    seatsTaken: 78,
    track: 'Technology & Innovation',
  },
  {
    id: 'evt-comp-civic-case',
    title: 'Darkhan Regional Social Impact Case Competition',
    category: 'Competitions',
    dateLabel: 'Feb 06, 2027',
    timeLabel: '09:30 – 17:00 ULAT',
    venue: 'Darkhan Youth Cultural Center',
    city: 'Darkhan',
    speaker: 'Ger Mongolia Regional Fellows',
    speakerRole: 'Open to High-School & University Teams of 3–4',
    description:
      'One-day field research and solution sprint focused on rural youth STEM access, municipal governance efficiency, and student-run community learning hubs.',
    capacity: 80,
    seatsTaken: 54,
    track: 'Policy, Governance & Civic Engagement',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Before joining Ger Mongolia’s mentorship circles, Nomad Studio was just six folding chairs in a rented room and a hunch that students hated memorizing formulas. Weekly mentor critiques helped us structure our Socratic curriculum, publish clear outcomes, and grow to 142 students without losing our teaching intimacy.',
    name: 'Tenuun Bat-Erdene',
    role: 'Founder, Nomad Studio Learning Lab',
    organization: 'Cohort 04 Grant Recipient',
    outcome: 'Scaled from 12 to 142 learners with 28% full-scholarship seats',
  },
  {
    id: 'test-2',
    quote:
      'Most youth competitions reward polished slide decks that disappear the next Monday. At Ger Mongolia, mentors walked with us into Songinokhairkhan schoolyards in January cold to calibrate our enclosures until the sensors survived -32°C nights.',
    name: 'Anujin Ganzorig',
    role: 'Co-Founder, SalhiSense Community Grid',
    organization: 'MUST Electrical Engineering, Class of 2027',
    outcome: '18 live schoolyard air-quality nodes serving 620 families',
  },
  {
    id: 'test-3',
    quote:
      'Mentoring through the speaker series and student office hours has been the highest-leverage way to invest in Ulaanbaatar’s talent. These students are not asking for charity—they are asking for rigorous feedback and an honest stage.',
    name: 'Delgermaa Tsogtbaatar',
    role: 'Co-Founder',
    organization: 'Steppe EdTech Collective',
    outcome: 'Mentored 9 student teams across 3 consecutive cycles',
  },
];

export const INITIAL_MINI_WORKSHOPS: MiniWorkshop[] = [
  {
    id: 'ws-socratic-lesson',
    title: 'Designing a 45-Minute Socratic Lesson Plan',
    category: 'Workshops & Labs',
    workshopType: 'Interactive Teaching Seminar',
    sessionFormat: 'In-person roundtable · Live peer practice & critique',
    organizer: 'Ger Mongolia Education Circle & Nomad Studio',
    dateLabel: 'Dec 14, 2026',
    timeLabel: '17:30 – 19:00 ULAT',
    durationLabel: '90 min',
    level: 'Beginner-friendly',
    venue: 'Ger Innovation Hall, Room 2B',
    city: 'Ulaanbaatar',
    speaker: 'Tenuun Bat-Erdene',
    speakerRole: 'Founder, Nomad Studio Learning Lab',
    speakerPhoto: ASSET_PATHS.workshopSocratic,
    speakerPhotoAlt:
      'Tenuun Bat-Erdene leading a small-group Socratic teaching seminar beside a chalkboard diagram in Ulaanbaatar',
    description:
      'Turn a lecture-heavy math or language topic into an interactive eight-student seminar. Practice writing open questions, structuring peer critiques, and checking comprehension without worksheets.',
    deliverable: 'A ready-to-teach 45-minute Socratic discussion guide',
    capacity: 24,
    seatsTaken: 16,
    track: 'Education & Youth Development',
  },
  {
    id: 'ws-pitch-teardown',
    title: 'One-Page Venture Pitch & Unit Economics Clinic',
    category: 'Workshops & Labs',
    workshopType: 'Live Pitch & Economics Clinic',
    sessionFormat: 'In-person teardown · Bring a rough concept for live review',
    organizer: 'Ger Mongolia Venture Desk',
    dateLabel: 'Dec 17, 2026',
    timeLabel: '18:00 – 19:15 ULAT',
    durationLabel: '75 min',
    level: 'All Levels',
    venue: 'Ger Innovation Hall, Peace Avenue',
    city: 'Ulaanbaatar',
    speaker: 'Saran-Gua Dorj',
    speakerRole: 'Lead, Kherlen Youth Dairy Ledger',
    speakerPhoto: ASSET_PATHS.workshopPitch,
    speakerPhotoAlt:
      'Saran-Gua Dorj walking students through unit economics charts on a flipchart at Ger Innovation Hall',
    description:
      'Distill your student business or trading thesis into a crisp five-minute presentation backed by real cost, risk, and margin numbers. Bring a rough concept and test it live with peers.',
    deliverable: 'A sharp 5-slide pitch outline and simple break-even sheet',
    capacity: 30,
    seatsTaken: 21,
    track: 'Business & Economic Empowerment',
  },
  {
    id: 'ws-arduino-sensor',
    title: 'Breadboard to Working Air-Quality Sensor',
    category: 'Workshops & Labs',
    workshopType: 'Hands-On Hardware Build Lab',
    sessionFormat: 'In-person makerspace · Sensors, boards & tools provided',
    organizer: 'Ger Mongolia & MUST Makerspace',
    dateLabel: 'Jan 06, 2027',
    timeLabel: '16:00 – 18:00 ULAT',
    durationLabel: '120 min',
    level: 'Beginner-friendly',
    venue: 'MUST Makerspace, Room 304',
    city: 'Ulaanbaatar',
    speaker: 'Anujin Ganzorig',
    speakerRole: 'Co-Founder, SalhiSense Community Grid',
    speakerPhoto: ASSET_PATHS.workshopSensor,
    speakerPhotoAlt:
      'Anujin Ganzorig demonstrating a wired breadboard PM2.5 air-quality sensor circuit at the MUST Makerspace workbench',
    description:
      'Wire a low-cost PM2.5 laser particulate sensor to a microcontroller, read live indoor and outdoor readings over USB, and learn winter battery safety basics. All kits provided.',
    deliverable: 'A calibrated breadboard PM2.5 sensor circuit and wiring notes',
    capacity: 20,
    seatsTaken: 14,
    track: 'Technology & Innovation',
  },
  {
    id: 'ws-mongolian-webapp',
    title: 'Ship Your First Bilingual Web Page in 90 Minutes',
    category: 'Workshops & Labs',
    workshopType: 'Live Guided Coding Sprint',
    sessionFormat: 'In-person + live Q&A · Bring a laptop to code together',
    organizer: 'Ger Mongolia Dev Guild & BichigCode',
    dateLabel: 'Jan 16, 2027',
    timeLabel: '14:00 – 15:30 ULAT',
    durationLabel: '90 min',
    level: 'Beginner-friendly',
    venue: 'Ger Innovation Hall + Live Stream',
    city: 'Ulaanbaatar',
    speaker: 'Munkh-Orgil Enkhbat',
    speakerRole: 'Creator, BichigCode Interactive Lab',
    speakerPhoto: ASSET_PATHS.workshopSoftware,
    speakerPhotoAlt:
      'Munkh-Orgil Enkhbat mentoring a student beside an open laptop during a hands-on web development sprint in Ulaanbaatar',
    description:
      'Code and publish a clean Mongolian/English project site from scratch using modern HTML, CSS, and GitHub Pages—built for students launching clubs, learning centers, or hackathon prototypes.',
    deliverable: 'A live bilingual project website deployed on GitHub Pages',
    capacity: 35,
    seatsTaken: 24,
    track: 'Technology & Innovation',
  },
];

