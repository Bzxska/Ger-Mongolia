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
    label: 'Student ventures operating',
    context: 'Launched through Ger Foundry cohorts',
  },
];

export const PROGRAM_PILLARS: ProgramPillar[] = [
  {
    id: 'pillar-business',
    index: '01',
    track: 'Business',
    title: 'Business & Venture Strategy',
    summary:
      'Students learn how sustainable organizations actually run: pricing models, field interviews with real Mongolian customers, financial literacy, and clear investor communication.',
    deliverables: [
      'Monthly founder teardowns with local operators',
      'Unit economics & grant-readiness clinics',
      'Case competitions judged on field validation',
    ],
    annualCadence: '12 sessions / year · Open to high-school & university teams',
    image: ASSET_PATHS.speakerHall,
    imageAlt:
      'A Mongolian founder speaking on stage during a Ger Mongolia youth speaker series while students take notes',
  },
  {
    id: 'pillar-engineering',
    index: '02',
    track: 'Engineering',
    title: 'Engineering & Hardware Labs',
    summary:
      'Hands-on prototyping cycles focused on Mongolia’s physical challenges—cold-climate solar heating, low-cost particulate air sensors, and water filtration for peri-urban ger districts.',
    deliverables: [
      'Open workbench hours with electronics & CAD mentors',
      'Winter thermal-efficiency prototyping sprint',
      'Bill-of-materials micro-stipends for working prototypes',
    ],
    annualCadence: '8 weekend build labs / year · Hardware stipends included',
    image: ASSET_PATHS.engineeringLab,
    imageAlt:
      'Two young Mongolian engineering students inspecting a compact solar-powered environmental sensor prototype on a wooden workbench',
  },
  {
    id: 'pillar-software',
    index: '03',
    track: 'Software',
    title: 'Technology & Software',
    summary:
      'Practical engineering workshops moving students past tutorial exercises into shipping real web applications, Mongolian-language learning tools, and civic data platforms.',
    deliverables: [
      'Full-stack architecture & code review circles',
      '48-hour Ulaanbaatar civic software hackathons',
      'Peer engineering mentorship from senior developers',
    ],
    annualCadence: '10 technical labs / year · Beginners to builders',
  },
  {
    id: 'pillar-social-impact',
    index: '04',
    track: 'Social Impact',
    title: 'Social Impact Projects',
    summary:
      'Civic initiatives conceived and led by youth—connecting aimag schools with traveling STEM kits, peer tutoring cooperatives, and community air-quality literacy campaigns.',
    deliverables: [
      'Regional school outreach fellowships across 6 aimags',
      'Public-benefit project design & impact auditing',
      'Direct partnership introductions with local NGOs',
    ],
    annualCadence: 'Year-round fellowships · 6 rural partner provinces',
  },
];

export const TOURNAMENT_STAGES = [
  {
    step: 'Stage 01',
    title: 'Problem Brief & Selection',
    timeline: 'Weeks 1–2',
    description:
      'Student solo founders or teams of up to four submit a working idea or active project—explaining both how the field currently operates and what they are changing in content, structure, or delivery.',
  },
  {
    step: 'Stage 02',
    title: 'Eight-Week Foundry Sprint',
    timeline: 'Weeks 3–10',
    description:
      'Selected cohorts join weekly Y-Combinator-style office hours with Mongolian engineers, educators, and founders. Teams test prototypes with real users every seven days and present concise weekly progress logs.',
  },
  {
    step: 'Stage 03',
    title: 'Ulaanbaatar Demo Day',
    timeline: 'Week 11',
    description:
      'Finalists deliver a five-minute live pitch and three-minute Q&A before community judges, university deans, and philanthropic partners competing for equity-free ₮4M–₮10M execution grants.',
  },
];

export const INITIAL_PROJECTS: TournamentProject[] = [
  {
    id: 'proj-nomad-studio',
    title: 'Nomad Studio Learning Lab',
    founder: 'Tenuun Bat-Erdene',
    institution: 'National University of Mongolia',
    city: 'Ulaanbaatar',
    track: 'Education',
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
    track: 'Engineering',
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
    track: 'Software',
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
    track: 'Business',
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
    track: 'Social Impact',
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
    track: 'Education',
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
    track: 'Education',
  },
  {
    id: 'evt-comp-foundry-demo',
    title: 'Ger Foundry Winter Demo Day & Seed Grant Pitch Finals',
    category: 'Competitions',
    dateLabel: 'Dec 19, 2026',
    timeLabel: '14:00 – 18:30 ULAT',
    venue: 'NUM Central Library Auditorium',
    city: 'Ulaanbaatar',
    speaker: 'Cohort 05 Finalist Teams (10 Pitches)',
    speakerRole: 'Judged by Mongolian Founders, Engineers & NGO Partners',
    description:
      'Watch ten student-led teams present five-minute live pitches across education, software, hardware, and social impact—competing for ₮24M in Winter cycle micro-grants.',
    capacity: 220,
    seatsTaken: 188,
    track: 'Business',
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
      'Bring a laptop and build a working -30°C battery-managed environmental logger from schematic to PCB enclosure. All microcontrollers and sensor kits are provided free to youth attendees.',
    capacity: 40,
    seatsTaken: 31,
    track: 'Engineering',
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
    track: 'Software',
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
      'One-day field research and solution sprint focused on rural youth STEM access, municipal water efficiency, and student-run community learning hubs.',
    capacity: 80,
    seatsTaken: 54,
    track: 'Social Impact',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'Before Ger Foundry, Nomad Studio was just six folding chairs in a rented room and a hunch that students hated memorizing formulas. Eight weeks of weekly critiques helped us structure our Socratic curriculum, publish clear outcomes, and grow to 142 students without losing our teaching intimacy.',
    name: 'Tenuun Bat-Erdene',
    role: 'Founder, Nomad Studio Learning Lab',
    organization: 'Ger Foundry Cohort 04 Recipient',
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
      'Mentoring through the speaker series and tournament office hours has been the highest-leverage way to invest in Ulaanbaatar’s technical talent. These students are not asking for charity—they are asking for rigorous feedback and an honest stage.',
    name: 'Delgermaa Tsogtbaatar',
    role: 'Co-Founder',
    organization: 'Steppe EdTech Collective',
    outcome: 'Mentored 9 student teams across 3 consecutive cohorts',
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
    track: 'Education',
  },
  {
    id: 'ws-pitch-teardown',
    title: 'One-Page Venture Pitch & Unit Economics Clinic',
    category: 'Workshops & Labs',
    workshopType: 'Live Pitch & Economics Clinic',
    sessionFormat: 'In-person teardown · Bring a rough concept for live review',
    organizer: 'Ger Foundry Venture Desk',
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
      'Distill your student idea into a crisp five-minute Demo Day narrative backed by real cost and margin numbers. Bring a rough concept and test it live with peer founders.',
    deliverable: 'A sharp 5-slide pitch outline and simple break-even sheet',
    capacity: 30,
    seatsTaken: 21,
    track: 'Business',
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
    track: 'Engineering',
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
    track: 'Software',
  },
];

