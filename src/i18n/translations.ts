import {
  IMPACT_METRICS,
  INITIAL_EVENTS,
  INITIAL_MINI_WORKSHOPS,
  INITIAL_PROJECTS,
  PROGRAM_PILLARS,
  TESTIMONIALS,
  TOURNAMENT_STAGES,
} from '../data/seedData';
import type {
  EventCategory,
  EventCategoryFilter,
  GerEvent,
  Language,
  MentorApplicationInput,
  MentorStatus,
  MiniWorkshop,
  PageId,
  PitchReviewStatus,
  ProgramPillar,
  ProjectStage,
  RsvpInput,
  Testimonial,
  TournamentProject,
  Track,
  TrackFilter,
  WorkshopLevel,
} from '../types';

export const UI_COPY = {
  en: {
    brand: 'Ger Mongolia',
    nav: {
      home: 'Home',
      programs: 'Programs',
      tournament: 'Tournament',
      projects: 'Projects',
      events: 'Events',
      impact: 'Impact',
    } as Record<PageId, string>,
    submitPitchCta: 'Submit a Pitch',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    dismissNotice: 'Dismiss notification',
    utility: {
      languageLabel: 'Language',
      signIn: 'Sign in with Google',
      signingIn: 'Signing in...',
      signOut: 'Sign out',
      organizerPanel: 'Organizer Review',
      sharedSynced: 'Live community directory synced',
    },
    tracks: {
      All: 'All',
      Education: 'Education',
      Business: 'Business',
      Engineering: 'Engineering',
      Software: 'Software',
      'Social Impact': 'Social Impact',
    } as Record<TrackFilter, string>,
    stages: {
      'Idea & Prototype': 'Idea & Prototype',
      'Running Pilot': 'Running Pilot',
      'Active Organization': 'Active Organization',
    } as Record<ProjectStage, string>,
    eventCategories: {
      All: 'All',
      'Speaker Series': 'Speaker Series',
      'Workshops & Labs': 'Workshops & Labs',
      Competitions: 'Competitions',
    } as Record<EventCategoryFilter, string>,
    rsvpRoles: {
      Student: 'Student',
      Educator: 'Educator',
      'Founder / Mentor': 'Founder / Mentor',
      'Community Guest': 'Community Guest',
    } as Record<RsvpInput['role'], string>,
    contributionTypes: {
      'Weekly Office Hours': 'Weekly Office Hours',
      'Speaker Series': 'Speaker Series',
      'Tournament Judge': 'Tournament Judge',
    } as Record<MentorApplicationInput['contributionType'], string>,
    reviewStatuses: {
      submitted: 'Submitted',
      finalist: 'Finalist',
      awarded: 'Awarded',
      archived: 'Archived',
    } as Record<PitchReviewStatus, string>,
    mentorStatuses: {
      pending: 'Pending',
      approved: 'Approved',
      declined: 'Declined',
    } as Record<MentorStatus, string>,
    hero: {
      eyebrow: 'Ulaanbaatar, Mongolia · Youth Education & Venture NGO',
      headline: 'Where Mongolia’s next generation builds ideas that last.',
      body: 'Ger Mongolia runs open speaker series, engineering and software labs, and social impact competitions for students across Mongolia—anchored by Ger Foundry, our Y-Combinator-style tournament where student teams pitch and test reimagined ventures from education centers to clean hardware.',
      primaryCta: 'Enter the 2026 Tournament',
      secondaryCta: (count: number) => `View Upcoming Events (${count})`,
      photoCaption:
        'Cohort 04 student founders preparing prototypes during weekly office hours at Ger Innovation Hall, Ulaanbaatar.',
      exploreEyebrow: 'Explore Ger Mongolia',
      exploreHeading: 'Jump directly into programs, pitches, or upcoming events.',
      directorySummary: (projects: number, events: number) =>
        `${projects} active student pitches · ${events} open events`,
      destinations: [
        {
          id: 'programs' as PageId,
          index: '01',
          title: 'Educational Pillars',
          description:
            'Hands-on tracks in Business, Engineering, Software, and Social Impact mentored by local operators.',
          cta: 'Explore Programs',
        },
        {
          id: 'tournament' as PageId,
          index: '02',
          title: 'Ger Foundry Tournament',
          description:
            'Our Y-Combinator-style 11-week cohort where students pitch reimagined ventures—including Nomad Studio Learning Lab.',
          cta: 'View Tournament Format',
        },
        {
          id: 'projects' as PageId,
          index: '03',
          title: 'Cohort Pitch Directory',
          description:
            'Browse student-led ideas and operating organizations by track, inspect pitch briefs, and endorse finalists.',
          cta: 'Browse Student Pitches',
        },
        {
          id: 'events' as PageId,
          index: '04',
          title: 'Speaker Series & Labs',
          description:
            'Reserve free youth seats for upcoming Ulaanbaatar and Darkhan fireside talks, weekend labs, and Demo Day.',
          cta: 'See Event Schedule',
        },
      ],
    },
    programs: {
      eyebrow: 'Educational Pillars · Open Admission Programs',
      heading: 'Four disciplines built around practical work, not passive lectures.',
      body: 'Every Ger Mongolia workshop, speaker series, and weekend lab pairs students with practicing engineers, founders, and educators so theory turns into shipped projects.',
      seeProjectsByTrack: {
        Business: 'See Business Projects',
        Engineering: 'See Engineering Projects',
        Software: 'See Software Projects',
        'Social Impact': 'See Impact Projects',
        Education: 'See Education Projects',
      } as Record<Track, string>,
      miniWorkshops: {
        eyebrow: 'Mini Workshops · Live Practical Sessions · Seat Registration',
        heading: 'Short, hands-on workshops you attend live—not pre-recorded videos.',
        body: 'Register for a small-group evening session led in person by a Ger Foundry speaker and organizer. See the workshop format and host below, then reserve your seat.',
        ledBy: 'Speaker:',
        organizedBy: 'Organized by',
        formatLabel: 'Workshop format',
        deliverableLabel: 'What you leave with',
        filterAriaLabel: 'Filter mini workshops by track',
        emptyHeading: 'No mini workshops scheduled in this track yet.',
        emptyAction: 'Show All Workshops',
      },
    },
    workshopLevels: {
      'Beginner-friendly': 'Beginner-friendly',
      'All Levels': 'All Levels',
      Intermediate: 'Intermediate',
    } as Record<WorkshopLevel, string>,
    tournament: {
      eyebrow: 'Flagship Venture Tournament · Y-Combinator-Style Student Cohorts',
      heading:
        'Ger Foundry: Pitch an existing problem, reimagined from first principles.',
      body: 'Students do not need to invent an unfamiliar industry to enter. Some of our strongest finalists take an everyday institution—like an education center, rural supply co-op, or civic tool—and completely rethink its content, teaching style, or delivery economics.',
      cta: 'Submit Your Cohort 05 Pitch',
      featuredLabel: 'Featured Tournament Case Study',
      foundedBy: 'Founded by',
      conventionalLabel: 'The Conventional Education Center',
      reimaginedLabel: 'The Reimagined Approach',
      readBrief: 'Read Full Pitch Brief',
      exploreAll: (count: number) =>
        `Explore all ${count} cohort finalists and live student pitches`,
      exploreAllSub:
        'Filter by Education, Business, Engineering, Software, or Social Impact and endorse student teams.',
      openDirectory: 'Open Pitch Directory',
    },
    projects: {
      eyebrow: 'Student Cohort Archive · Live Submissions',
      heading: 'Tournament Pitch Directory',
      body: 'Review student ventures and community initiatives across Mongolia—each explaining how its content, engineering, or delivery style improves on the conventional model.',
      showingPrefix: 'Showing',
      of: 'of',
      studentPitches: 'student pitches',
      addPitch: 'Add Your Pitch',
      searchPlaceholder: 'Search title, founder, or approach...',
      clearSearch: 'Clear search query',
      emptyHeading: 'No student pitches match your current filter.',
      emptyBody:
        'Try clearing your search term, switching tracks, or submitting a new project idea.',
      resetFilters: 'Reset Filters',
      differentApproach: 'Different approach',
      inspectBrief: 'Inspect Pitch Brief',
      endorse: 'Endorse',
      endorsed: 'Endorsed',
      communitySubmission: 'Live Submission',
    },
    events: {
      eyebrow: 'Winter 2026 – Spring 2027 Schedule · Free Youth Admission',
      heading: 'Speaker series, hands-on build labs, and regional competitions.',
      seatsLeft: (n: number) => `${n} seats left`,
      ofTotal: (cap: number, track: string) => `of ${cap} total · ${track}`,
      seatReserved: 'Seat Reserved',
      cancelReservation: 'Cancel reservation',
      reserveSeat: 'Reserve Seat',
      waitlistFull: 'Waitlist Full',
      miniWorkshopsCallout: 'Looking for 90-minute Mini Workshops?',
      miniWorkshopsLink: 'Browse Mini Workshops',
    },
    impact: {
      eyebrow: 'Community Outcomes · Founders & Mentors',
      heading:
        'Built with Mongolian founders, engineers, and educators who stay involved.',
      outcomeLabel: 'Outcome:',
      mentorEyebrow: 'Join the Mentor & Speaker Network',
      mentorHeading:
        'Speak at a session, judge Demo Day, or advise a student cohort.',
      mentorBody:
        'Ger Mongolia is an independent non-profit supported by local engineers, university alumni, and diaspora professionals. We ask mentors for concrete, practical time: one speaker talk, a Saturday lab, or one hour a week of cohort office hours.',
      activeMentors: 'Active Mentors',
      partnerAimags: 'Partner Aimags',
      recordedLabel: 'Mentor interest recorded',
      thankYou: (name: string) => `Thank you, ${name}.`,
      recordedBody:
        'Our Ulaanbaatar program coordinators have logged your details and will match you with the upcoming Winter 2026 Speaker Series or Cohort 05 office hours schedule.',
      submitAnother: 'Submit Another Nomination',
      fullName: 'Full Name',
      fullNamePlaceholder: 'e.g. Batbayar Enkhbold',
      email: 'Email Address',
      emailPlaceholder: 'name@organization.mn',
      organization: 'Organization',
      organizationPlaceholder: 'Company or University',
      expertise: 'Primary Field',
      contribution: 'How You Can Help',
      topics: 'Topics or Experience You Would Share',
      topicsPlaceholder:
        'Briefly describe the technical, pedagogical, or venture topics you can advise students on...',
      footerNote:
        'Open to Ulaanbaatar, regional, and international Mongolian mentors.',
      submitCta: 'Join Mentor Network',
      submitting: 'Submitting...',
      signInToApply: 'Sign in with Google to submit your mentor application.',
    },
    modals: {
      closeBrief: 'Close pitch brief',
      conventionalApproach: 'Conventional Approach',
      reimaginedApproach: 'Reimagined Content & Style',
      status: 'Status:',
      endorseProject: 'Endorse Project',
      endorsed: 'Endorsed',
      done: 'Done',
      pitchEyebrow: 'Ger Foundry · Cohort 05 Application',
      pitchHeading: 'Submit Your Student Pitch',
      pitchIntro:
        'Tell us about your project or student organization—especially how your content, pedagogy, engineering, or delivery style breaks away from the conventional approach.',
      projectTitle: 'Project or Venture Name',
      projectTitlePlaceholder: 'e.g. Steppe Socratic Math Center',
      founder: 'Founder or Team Lead',
      founderPlaceholder: 'e.g. Temuulen Batbold',
      institution: 'School or University',
      institutionPlaceholder: 'e.g. National University of Mongolia',
      city: 'City or Aimag',
      cityPlaceholder: 'Ulaanbaatar, Darkhan, Erdenet...',
      track: 'Tournament Track',
      stage: 'Current Stage',
      contactEmail: 'Contact Email',
      contactEmailPlaceholder: 'you@school.edu.mn',
      conventionalQuestion:
        'How is this typically done today? (Conventional Approach)',
      conventionalPlaceholder:
        'e.g. Most local centers rely on large lecture classes and rote test worksheets...',
      reimaginedQuestion:
        'How are you approaching it differently? (Content, Style, or Delivery)',
      reimaginedPlaceholder:
        'e.g. We teach in 6-student Socratic project pods where learners build working software and mentor younger peers...',
      cancel: 'Cancel',
      publishPitch: 'Publish Pitch to Directory',
      publishing: 'Publishing...',
      rsvpHeading: 'Reserve Your Seat',
      seatsRemaining: (n: number) => `${n} seats remaining`,
      schoolOrOrg: 'School or Organization',
      schoolPlaceholder: 'e.g. MUST / School No. 1',
      attendeeRole: 'Attendee Role',
      confirmSeat: 'Confirm Seat',
      confirming: 'Confirming...',
      signInRequiredPitch:
        'Sign in with Google to publish your pitch to the shared Cohort 05 directory.',
      signInRequiredRsvp:
        'Sign in with Google to reserve your seat and sync live event capacity.',
      privacyNote:
        'Your email is stored privately for Ger Mongolia organizers and never shown publicly.',
    },
    organizer: {
      eyebrow: 'Organizer Console · Verified Admin',
      heading: 'Cohort 05 & Community Review',
      tabPitches: 'Student Pitches',
      tabRsvps: 'Event RSVPs',
      tabMentors: 'Mentor Applications',
      emptyPitches: 'No live student pitches submitted to Firestore yet.',
      emptyRsvps: 'No live event seat reservations recorded yet.',
      emptyMentors: 'No mentor applications received yet.',
      applicantEmail: 'Private Email:',
      reviewStatus: 'Review Stage',
      grantLabel: 'Grant / Cohort Label',
      saveUpdate: 'Save Status',
      saved: 'Saved',
      approve: 'Approve',
      decline: 'Decline',
      close: 'Close',
    },
    notices: {
      pitchPublished: (title: string) =>
        `"${title}" has been published to the shared Cohort 05 Pitch Directory.`,
      seatReserved: (name: string, eventTitle: string) =>
        `Seat reserved for ${name} at "${eventTitle}".`,
      seatCancelled: (eventTitle: string) =>
        `Reservation cancelled for "${eventTitle}".`,
      signInNeededEndorse:
        'Sign in with Google to endorse live community submissions.',
      authFailed:
        'Google Sign-In could not complete. Please allow popups and try again.',
      signedInAs: (name: string) => `Signed in as ${name}.`,
      signedOut: 'You have been signed out.',
      pitchUpdated: (title: string) => `Updated organizer status for "${title}".`,
      mentorUpdated: (name: string) => `Updated mentor status for ${name}.`,
    },
    footer: {
      description:
        'Non-governmental youth education and venture organization headquartered on Peace Avenue, Sukhbaatar District, Ulaanbaatar, Mongolia.',
      pagesHeading: 'Pages',
      pages: [
        { id: 'home' as PageId, label: 'Home Overview' },
        { id: 'programs' as PageId, label: 'Educational Pillars' },
        { id: 'tournament' as PageId, label: 'Ger Foundry Tournament' },
        { id: 'projects' as PageId, label: 'Cohort Pitch Directory' },
        { id: 'events' as PageId, label: 'Speaker Series & Labs' },
        { id: 'impact' as PageId, label: 'Community Impact & Mentors' },
      ],
      cohortHeading: 'Cohort 05 Cycle',
      cohortBody:
        'Applications are open for high-school and university student teams across all 21 Mongolian aimags.',
      copyright:
        '© 2026 Ger Mongolia NGO · Registered Non-Profit Youth Organization',
      cities: 'Ulaanbaatar · Darkhan · Erdenet',
    },
    errorBoundary: {
      heading: 'Something interrupted the data connection.',
      body: 'Please refresh the page or sign in again if this issue continues.',
      reload: 'Reload Page',
    },
  },
  mn: {
    brand: 'Гэр Монгол',
    nav: {
      home: 'Нүүр',
      programs: 'Хөтөлбөр',
      tournament: 'Тэмцээн',
      projects: 'Төслүүд',
      events: 'Эвент',
      impact: 'Нөлөөлөл',
    } as Record<PageId, string>,
    submitPitchCta: 'Төсөл илгээх',
    openMenu: 'Цэс нээх',
    closeMenu: 'Цэс хаах',
    dismissNotice: 'Мэдэгдэл хаах',
    utility: {
      languageLabel: 'Хэл',
      signIn: 'Google-ээр нэвтрэх',
      signingIn: 'Нэвтэрч байна...',
      signOut: 'Гарах',
      organizerPanel: 'Зохион байгуулагч',
      sharedSynced: 'Нийтийн мэдээллийн сантай холбогдсон',
    },
    tracks: {
      All: 'Бүгд',
      Education: 'Боловсрол',
      Business: 'Бизнес',
      Engineering: 'Инженерчлэл',
      Software: 'Программ хангамж',
      'Social Impact': 'Нийгмийн нөлөөлөл',
    } as Record<TrackFilter, string>,
    stages: {
      'Idea & Prototype': 'Санаа ба туршилтын загвар',
      'Running Pilot': 'Туршилтын шат',
      'Active Organization': 'Үйл ажиллагаатай байгууллага',
    } as Record<ProjectStage, string>,
    eventCategories: {
      All: 'Бүгд',
      'Speaker Series': 'Илтгэлийн цуврал',
      'Workshops & Labs': 'Практик лаб',
      Competitions: 'Уралдаан тэмцээн',
    } as Record<EventCategoryFilter, string>,
    rsvpRoles: {
      Student: 'Оюутан / Сурагч',
      Educator: 'Багш / Сурган хүмүүжүүлэгч',
      'Founder / Mentor': 'Үүсгэн байгуулагч / Ментор',
      'Community Guest': 'Олон нийтийн зочин',
    } as Record<RsvpInput['role'], string>,
    contributionTypes: {
      'Weekly Office Hours': 'Долоо хоногийн ментор цаг',
      'Speaker Series': 'Илтгэлийн цуврал',
      'Tournament Judge': 'Тэмцээний шүүгч',
    } as Record<MentorApplicationInput['contributionType'], string>,
    reviewStatuses: {
      submitted: 'Илгээгдсэн',
      finalist: 'Финалист',
      awarded: 'Тэтгэлэг авсан',
      archived: 'Архивласан',
    } as Record<PitchReviewStatus, string>,
    mentorStatuses: {
      pending: 'Хүлээгдэж буй',
      approved: 'Батлагдсан',
      declined: 'Татгалзсан',
    } as Record<MentorStatus, string>,
    hero: {
      eyebrow: 'Улаанбаатар, Монгол · Залуучуудын боловсрол, санаачилгын ТББ',
      headline: 'Монголын шинэ үе удаан орших санаагаа энд бүтээнэ.',
      body: 'Гэр Монгол нь оюутан, сурагчдад зориулсан нээлттэй илтгэлийн цуврал, инженерчлэл ба программ хангамжийн лаб, нийгмийн нөлөөллийн уралдаанууд зохион байгуулдаг. Гол цөм нь Y-Combinator загварын «Гэр Фаундри» тэмцээн бөгөөд сурагчид сургалтын төвөөс эхлээд цэвэр технологийн төхөөрөмж хүртэл шинэ арга барилаар шийдсэн санаагаа танилцуулдаг.',
      primaryCta: '2026 оны тэмцээнд оролцох',
      secondaryCta: (count: number) => `Удахгүй болох эвентүүд (${count})`,
      photoCaption:
        '4-р ээлжийн оюутан багууд Улаанбаатарын Гэр Инновацын Танхимд долоо хоногийн ментор уулзалтын үеэр туршилтын загвараа бэлдэж буй нь.',
      exploreEyebrow: 'Гэр Монголтой танилцах',
      exploreHeading: 'Хөтөлбөр, төслийн сан эсвэл эвент рүү шууд шилжих.',
      directorySummary: (projects: number, events: number) =>
        `Идэвхтэй ${projects} оюутны төсөл · Нээлттэй ${events} эвент`,
      destinations: [
        {
          id: 'programs' as PageId,
          index: '01',
          title: 'Боловсролын чиглэлүүд',
          description:
            'Бизнес, инженерчлэл, программ хангамж, нийгмийн нөлөөллийн практик хөтөлбөрүүд.',
          cta: 'Хөтөлбөр үзэх',
        },
        {
          id: 'tournament' as PageId,
          index: '02',
          title: 'Гэр Фаундри тэмцээн',
          description:
            'Y-Combinator загварын 11 долоо хоногийн хурдасгуур ба «Номад Студио» сургалтын төвийн жишээ.',
          cta: 'Тэмцээний бүтэц үзэх',
        },
        {
          id: 'projects' as PageId,
          index: '03',
          title: 'Оролцогч төслийн сан',
          description:
            'Оюутнуудын шинэ санаа, ажиллаж буй байгууллагуудыг чиглэлээр шүүж, дэмжлэг өгөх.',
          cta: 'Төслүүдийг үзэх',
        },
        {
          id: 'events' as PageId,
          index: '04',
          title: 'Илтгэл ба практик лаб',
          description:
            'Улаанбаатар, Дарханд болох нээлттэй уулзалт, амралтын өдрийн лаб, Demo Day-д үнэ төлбөргүй суудал захиалах.',
          cta: 'Хуваарь харах',
        },
      ],
    },
    programs: {
      eyebrow: 'Боловсролын чиглэлүүд · Нээлттэй элсэлт',
      heading: 'Идэвхгүй лекц биш, бодит бүтээл дээр тулгуурласан дөрвөн чиглэл.',
      body: 'Гэр Монголын сургалт, илтгэл, амралтын өдрийн лаб бүр оюутан сурагчдыг салбартаа ажиллаж буй инженер, үүсгэн байгуулагч, багш нартай холбож онолыг бодит бүтээл болгодог.',
      seeProjectsByTrack: {
        Business: 'Бизнесийн төслүүд үзэх',
        Engineering: 'Инженерчлэлийн төслүүд үзэх',
        Software: 'Программын төслүүд үзэх',
        'Social Impact': 'Нийгмийн нөлөөллийн төслүүд',
        Education: 'Боловсролын төслүүд үзэх',
      } as Record<Track, string>,
      miniWorkshops: {
        eyebrow: 'Богино воркшопууд · Биечлэн оролцох дадлага · Суудлын бүртгэл',
        heading: 'Видео бичлэг биш, ментортой шууд хамтран хийх богино воркшопууд.',
        body: 'Гэр Фаундрийн илтгэгч, зохион байгуулагчидтай танхимаар болон шууд уулзан ажиллах жижиг бүлгийн сургалтад суудлаа захиалан бүртгүүлээрэй.',
        ledBy: 'Илтгэгч:',
        organizedBy: 'Зохион байгуулагч:',
        formatLabel: 'Воркшопын хэлбэр',
        deliverableLabel: 'Оролцоод авах үр дүн',
        filterAriaLabel: 'Богино воркшопыг чиглэлээр шүүх',
        emptyHeading: 'Энэ чиглэлд одоогоор товлогдсон богино воркшоп алга.',
        emptyAction: 'Бүх воркшоп харах',
      },
    },
    workshopLevels: {
      'Beginner-friendly': 'Анхан шатанд ээлтэй',
      'All Levels': 'Бүх түвшинд',
      Intermediate: 'Дунд шат',
    } as Record<WorkshopLevel, string>,
    tournament: {
      eyebrow: 'Гол тэмцээн · Y-Combinator загварын оюутны хурдасгуур',
      heading:
        'Гэр Фаундри: Байгаа асуудлыг үндсээс нь өөр арга барилаар шийд.',
      body: 'Оролцохын тулд цоо шинэ салбар зохиох албагүй. Бидний шилдэг финалистууд сургалтын төв, хөдөөгийн хоршоо эсвэл иргэний үйлчилгээ зэрэг энгийн салбарыг агуулга, заах хэв маяг, хүргэлтийн бүтцээр нь шинэчилдэг.',
      cta: '5-р ээлжид төсөл илгээх',
      featuredLabel: 'Онцлох тэмцээний жишээ',
      foundedBy: 'Үүсгэн байгуулагч:',
      conventionalLabel: 'Уламжлалт сургалтын төвийн загвар',
      reimaginedLabel: 'Шинэчилсэн арга барил',
      readBrief: 'Төслийн дэлгэрэнгүй унших',
      exploreAll: (count: number) =>
        `Нийт ${count} финалист болон шинэ оюутны төсөлтэй танилцах`,
      exploreAllSub:
        'Боловсрол, Бизнес, Инженерчлэл, Программ, Нийгмийн нөлөөллөөр шүүж оюутны багуудыг дэмжээрэй.',
      openDirectory: 'Төслийн сан нээх',
    },
    projects: {
      eyebrow: 'Оюутны төслийн архив · Шууд бүртгэл',
      heading: 'Тэмцээний төслийн сан',
      body: 'Монгол даяарх оюутнуудын санаачилга, төслүүдийг судалж, уламжлалт загвараас агуулга, инженерчлэл эсвэл заах арга барилаараа хэрхэн ялгарч буйг харьцуулж үзээрэй.',
      showingPrefix: 'Нийт',
      of: '-аас',
      studentPitches: 'төсөл харагдаж байна',
      addPitch: 'Төсөл нэмэх',
      searchPlaceholder: 'Нэр, санаачлагч эсвэл арга барилаар хайх...',
      clearSearch: 'Хайлтыг цэвэрлэх',
      emptyHeading: 'Таны шүүлтүүрт тохирох төсөл олдсонгүй.',
      emptyBody:
        'Хайлтын үгээ цэвэрлэх, өөр чиглэл сонгох эсвэл шинэ төслийн санаагаа илгээж үзнэ үү.',
      resetFilters: 'Шүүлтүүр цэвэрлэх',
      differentApproach: 'Ялгарах арга барил',
      inspectBrief: 'Дэлгэрэнгүй үзэх',
      endorse: 'Дэмжих',
      endorsed: 'Дэмжсэн',
      communitySubmission: 'Шинэ бүртгэл',
    },
    events: {
      eyebrow: '2026 өвөл – 2027 хаврын хуваарь · Залуучуудад үнэ төлбөргүй',
      heading: 'Илтгэлийн цуврал, практик лаб, бүсийн уралдаанууд.',
      seatsLeft: (n: number) => `${n} суудал үлдсэн`,
      ofTotal: (cap: number, track: string) => `нийт ${cap} суудлаас · ${track}`,
      seatReserved: 'Суудал баталгаажсан',
      cancelReservation: 'Захиалга цуцлах',
      reserveSeat: 'Суудал захиалах',
      waitlistFull: 'Суудал дүүрсэн',
      miniWorkshopsCallout: '90 минутын богино воркшоп хайж байна уу?',
      miniWorkshopsLink: 'Богино воркшоп үзэх',
    },
    impact: {
      eyebrow: 'Олон нийтийн үр дүн · Үүсгэн байгуулагч ба менторууд',
      heading:
        'Бодитоор хамтран оролцдог Монголын инженер, багш, үүсгэн байгуулагчидтай бүтээв.',
      outcomeLabel: 'Үр дүн:',
      mentorEyebrow: 'Ментор ба илтгэгчийн сүлжээнд нэгдэх',
      mentorHeading:
        'Илтгэл тавих, Demo Day шүүх эсвэл оюутны багт зөвлөгөө өгөх.',
      mentorBody:
        'Гэр Монгол нь дотоодын инженерүүд, их сургуулийн төгсөгчид, гадаадад ажиллаж буй монгол мэргэжилтнүүдийн дэмжлэгтэй бие даасан ТББ юм. Нэг илтгэл, бямба гарагийн лаб эсвэл долоо хоногт нэг цагийн ментор уулзалт хийх боломжтой.',
      activeMentors: 'Идэвхтэй ментор',
      partnerAimags: 'Хамтрагч аймаг',
      recordedLabel: 'Менторын хүсэлт бүртгэгдлээ',
      thankYou: (name: string) => `Баярлалаа, ${name}.`,
      recordedBody:
        'Улаанбаатар дахь хөтөлбөрийн зохицуулагчид таны мэдээллийг хүлээн авсан бөгөөд 2026 оны өвлийн илтгэлийн цуврал эсвэл 5-р ээлжийн ментор цагийн хуваарьтай холбох болно.',
      submitAnother: 'Өөр хүсэлт илгээх',
      fullName: 'Овог нэр',
      fullNamePlaceholder: 'ж.нь: Энхболдын Батбаяр',
      email: 'И-мэйл хаяг',
      emailPlaceholder: 'name@organization.mn',
      organization: 'Байгууллага',
      organizationPlaceholder: 'Компани эсвэл их сургууль',
      expertise: 'Үндсэн чиглэл',
      contribution: 'Оролцох хэлбэр',
      topics: 'Хуваалцах сэдэв ба туршлага',
      topicsPlaceholder:
        'Оюутан сурагчдад зөвлөж чадах технологи, сургалт эсвэл бизнесийн сэдвээ товч бичнэ үү...',
      footerNote:
        'Улаанбаатар, орон нутаг болон гадаадад буй монгол менторуудад нээлттэй.',
      submitCta: 'Ментор сүлжээнд нэгдэх',
      submitting: 'Илгээж байна...',
      signInToApply:
        'Менторын хүсэлтээ хадгалахын тулд Google хаягаараа нэвтэрнэ үү.',
    },
    modals: {
      closeBrief: 'Төслийн мэдээллийг хаах',
      conventionalApproach: 'Уламжлалт арга барил',
      reimaginedApproach: 'Шинэчилсэн агуулга ба хэв маяг',
      status: 'Төлөв:',
      endorseProject: 'Төслийг дэмжих',
      endorsed: 'Дэмжсэн',
      done: 'Хаах',
      pitchEyebrow: 'Гэр Фаундри · 5-р ээлжийн бүртгэл',
      pitchHeading: 'Оюутны төслөө илгээх',
      pitchIntro:
        'Өөрийн төсөл эсвэл сурагчдын байгууллагын талаар танилцуулна уу—ялангуяа агуулга, заах арга барил, инженерчлэл эсвэл хүргэлт нь уламжлалт загвараас юугаараа өөр болохыг онцлоорой.',
      projectTitle: 'Төсөл эсвэл байгууллагын нэр',
      projectTitlePlaceholder: 'ж.нь: Тал нутгийн Сократ Математикийн Төв',
      founder: 'Үүсгэн байгуулагч / Багийн ахлагч',
      founderPlaceholder: 'ж.нь: Батболдын Тэмүүлэн',
      institution: 'Сургууль эсвэл их сургууль',
      institutionPlaceholder: 'ж.нь: Монгол Улсын Их Сургууль',
      city: 'Хот эсвэл аймаг',
      cityPlaceholder: 'Улаанбаатар, Дархан, Эрдэнэт...',
      track: 'Тэмцээний чиглэл',
      stage: 'Одоогийн шат',
      contactEmail: 'Холбоо барих и-мэйл',
      contactEmailPlaceholder: 'you@school.edu.mn',
      conventionalQuestion:
        'Энэ салбарт одоо хэрхэн хийдэг вэ? (Уламжлалт арга барил)',
      conventionalPlaceholder:
        'ж.нь: Ихэнх сургалтын төвүүд олон сурагчтай лекц орж, шалгалтын тест цээжлүүлдэг...',
      reimaginedQuestion:
        'Та үүнийг хэрхэн өөрөөр хийж байна вэ? (Агуулга, хэв маяг, хүргэлт)',
      reimaginedPlaceholder:
        'ж.нь: 6 сурагчтай Сократ хэлэлцүүлгийн бүлгээр бодит программ бүтээж, дүү нартаа багшлах байдлаар суралцдаг...',
      cancel: 'Болих',
      publishPitch: 'Төслийн санд нийтлэх',
      publishing: 'Нийтэлж байна...',
      rsvpHeading: 'Суудал захиалах',
      seatsRemaining: (n: number) => `${n} суудал үлдсэн`,
      schoolOrOrg: 'Сургууль эсвэл байгууллага',
      schoolPlaceholder: 'ж.нь: ШУТИС / 1-р сургууль',
      attendeeRole: 'Оролцогчийн төрөл',
      confirmSeat: 'Суудал баталгаажуулах',
      confirming: 'Баталгаажуулж байна...',
      signInRequiredPitch:
        '5-р ээлжийн нийтийн төслийн санд бүртгүүлэхийн тулд Google хаягаараа нэвтэрнэ үү.',
      signInRequiredRsvp:
        'Суудал захиалж, бодит цагийн тоолуурт бүртгүүлэхийн тулд Google хаягаараа нэвтэрнэ үү.',
      privacyNote:
        'Таны и-мэйл хаяг зөвхөн Гэр Монголын зохион байгуулагчдад нууцлалтай хадгалагдана.',
    },
    organizer: {
      eyebrow: 'Зохион байгуулагчийн самбар · Баталгаажсан админ',
      heading: '5-р ээлж ба олон нийтийн хяналт',
      tabPitches: 'Оюутны төслүүд',
      tabRsvps: 'Эвент бүртгэл',
      tabMentors: 'Менторын хүсэлт',
      emptyPitches: 'Одоогоор Firestore-д илгээгдсэн шинэ төсөл алга.',
      emptyRsvps: 'Одоогоор бүртгэгдсэн суудлын захиалга алга.',
      emptyMentors: 'Одоогоор менторын хүсэлт ирээгүй байна.',
      applicantEmail: 'Хувийн и-мэйл:',
      reviewStatus: 'Шалгаруулалтын төлөв',
      grantLabel: 'Тэтгэлэг / төлөвийн тайлбар',
      saveUpdate: 'Хадгалах',
      saved: 'Хадгалагдлаа',
      approve: 'Зөвшөөрөх',
      decline: 'Татгалзах',
      close: 'Хаах',
    },
    notices: {
      pitchPublished: (title: string) =>
        `"${title}" төсөл 5-р ээлжийн нийтийн санд амжилттай нийтлэгдлээ.`,
      seatReserved: (name: string, eventTitle: string) =>
        `${name} таны суудал "${eventTitle}" эвентэд баталгаажлаа.`,
      seatCancelled: (eventTitle: string) =>
        `"${eventTitle}" эвентийн суудлын захиалга цуцлагдлаа.`,
      signInNeededEndorse:
        'Шинэ төслүүдийг дэмжихийн тулд Google хаягаараа нэвтэрнэ үү.',
      authFailed:
        'Google-ээр нэвтрэх үед алдаа гарлаа. Popup цонхыг зөвшөөрөөд дахин оролдоно уу.',
      signedInAs: (name: string) => `${name} нэрээр амжилттай нэвтэрлээ.`,
      signedOut: 'Та системээс гарлаа.',
      pitchUpdated: (title: string) =>
        `"${title}" төслийн шалгаруулалтын төлөвийг шинэчиллээ.`,
      mentorUpdated: (name: string) => `${name}-н менторын төлөвийг шинэчиллээ.`,
    },
    footer: {
      description:
        'Монгол Улс, Улаанбаатар хот, Сүхбаатар дүүрэг, Энхтайвны өргөн чөлөөнд төвтэй залуучуудын боловсрол, санаачилгын төрийн бус байгууллага.',
      pagesHeading: 'Хуудсууд',
      pages: [
        { id: 'home' as PageId, label: 'Нүүр хуудас' },
        { id: 'programs' as PageId, label: 'Боловсролын чиглэлүүд' },
        { id: 'tournament' as PageId, label: 'Гэр Фаундри тэмцээн' },
        { id: 'projects' as PageId, label: 'Оролцогч төслийн сан' },
        { id: 'events' as PageId, label: 'Илтгэл ба практик лаб' },
        { id: 'impact' as PageId, label: 'Нөлөөлөл ба менторууд' },
      ],
      cohortHeading: '5-р ээлжийн бүртгэл',
      cohortBody:
        'Монгол Улсын 21 аймгийн ахлах анги болон их сургуулийн оюутны багуудад бүртгэл нээлттэй.',
      copyright:
        '© 2026 Гэр Монгол ТББ · Залуучуудын ашгийн бус боловсролын байгууллага',
      cities: 'Улаанбаатар · Дархан · Эрдэнэт',
    },
    errorBoundary: {
      heading: 'Мэдээллийн холболтод саатал гарлаа.',
      body: 'Хуудсаа дахин ачаалах эсвэл Google хаягаараа дахин нэвтэрнэ үү.',
      reload: 'Хуудас дахин ачаалах',
    },
  },
} as const;

export function getLocalizedMetrics(lang: Language) {
  if (lang === 'en') return IMPACT_METRICS;
  return [
    {
      value: '1,840+',
      label: '2023 оноос хойш менторлуулсан сурагч',
      context: 'Улаанбаатар, Дархан ба Эрдэнэт',
    },
    {
      value: '36',
      label: 'Илтгэлийн цуврал ба бүтээлийн лаб',
      context: '15–24 насны залуучуудад нээлттэй',
    },
    {
      value: '₮48 сая',
      label: 'Жилийн бичил тэтгэлгийн сан',
      context: 'Хувьцаа шаардахгүй оюутны шагнал',
    },
    {
      value: '14',
      label: 'Ажиллаж буй оюутны санаачилга',
      context: 'Гэр Фаундри ээлжүүдээс төрөн гарсан',
    },
  ];
}

export function getLocalizedPillars(lang: Language): ProgramPillar[] {
  if (lang === 'en') return PROGRAM_PILLARS;
  return [
    {
      ...PROGRAM_PILLARS[0],
      title: 'Бизнес ба Венчур стратеги',
      summary:
        'Тогтвортой байгууллага бодитоор хэрхэн ажилладгийг суралцана: үнийн бодлого, Монголын хэрэглэгчидтэй хийх хээрийн ярилцлага, санхүүгийн тооцоолол болон итгэл төрүүлэх танилцуулга.',
      deliverables: [
        'Дотоодын бизнес эрхлэгчдийн сар бүрийн задаргаа уулзалт',
        'Нэгжийн эдийн засаг ба тэтгэлэгт бэлтгэх клиник',
        'Хээрийн туршилт дээр суурилсан кейс тэмцээн',
      ],
      annualCadence: 'Жилд 12 удаа · Ахлах анги ба их сургуулийн багуудад нээлттэй',
    },
    {
      ...PROGRAM_PILLARS[1],
      title: 'Инженерчлэл ба Техник лаб',
      summary:
        'Монголын бодит орчны сорилтод чиглэсэн бүтээлийн цикл—хүйтэн уур амьсгалын нарны халаалт, өртөг багатай агаарын PM2.5 мэдрэгч, гэр хорооллын ус шүүх шийдэл.',
      deliverables: [
        'Электроник ба CAD менторуудтай нээлттэй ажлын цаг',
        'Өвлийн дулаан хадгалалтын туршилтын спринт',
        'Ажиллах загварт зориулсан эд ангийн бичил тэтгэлэг',
      ],
      annualCadence: 'Жилд 8 амралтын өдрийн лаб · Тоног төхөөрөмжийн дэмжлэгтэй',
    },
    {
      ...PROGRAM_PILLARS[2],
      title: 'Технологи ба Программ хангамж',
      summary:
        'Оюутнуудыг энгийн дасгалаас хэтрүүлж бодит веб апп, монгол хэл дээрх сургалтын хэрэгсэл, иргэний нээлттэй өгөгдлийн платформ хөгжүүлэх практик лаб.',
      deliverables: [
        'Full-stack архитектур ба кодын хяналтын бүлгэм',
        'Улаанбаатарын 48 цагийн иргэний хакатон',
        'Ахлах хөгжүүлэгчдийн долоо хоногийн ментор цаг',
      ],
      annualCadence: 'Жилд 10 техникийн лаб · Анхан шатнаас бүтээгч хүртэл',
    },
    {
      ...PROGRAM_PILLARS[3],
      title: 'Нийгмийн нөлөөллийн төслүүд',
      summary:
        'Залуучуудын санаачилж удирддаг олон нийтийн төслүүд—аймгийн сургуулиудад явуулын STEM иж бүрдэл хүргэх, үе тэнгийн сургалтын хоршоо, агаарын чанарын боловсролын аян.',
      deliverables: [
        '6 аймгийн сургуулиудад хүрэх бүсийн тэтгэлэг',
        'Нийтийн ашиг тустай төслийн зураглал ба үр нөлөөний хэмжилт',
        'Орон нутгийн ТББ-уудтай шууд түншлэлийн холбоос',
      ],
      annualCadence: 'Жилийн турш · 6 орон нутгийн хамтрагч аймаг',
    },
  ];
}

export function getLocalizedTournamentStages(lang: Language) {
  if (lang === 'en') return TOURNAMENT_STAGES;
  return [
    {
      step: 'Үе шат 01',
      title: 'Асуудлын товчлол ба шалгаруулалт',
      timeline: '1–2 дахь долоо хоног',
      description:
        'Ганцаараа эсвэл 4 хүртэлх хүнтэй оюутны баг санаа эсвэл ажиллаж буй төслөө илгээнэ—одоогийн салбар хэрхэн ажилладаг, харин өөрсдөө агуулга, бүтэц, хүргэлтийг юугаар өөрчилж байгаагаа тайлбарлана.',
    },
    {
      step: 'Үе шат 02',
      title: 'Найман долоо хоногийн Фаундри спринт',
      timeline: '3–10 дахь долоо хоног',
      description:
        'Шалгарсан багууд Монголын инженер, багш, үүсгэн байгуулагчидтай долоо хоног бүр Y-Combinator загварын зөвлөх уулзалтад орж, 7 хоног тутам бодит хэрэглэгч дээр туршин ахицаа тайлагнана.',
    },
    {
      step: 'Үе шат 03',
      title: 'Улаанбаатарын Demo Day',
      timeline: '11 дэх долоо хоног',
      description:
        'Финалистууд шүүгчид, их сургуулийн деканууд, хандивлагчдын өмнө 5 минутын шууд танилцуулга, 3 минутын асуулт хариулт хийж хувьцаа шаардахгүй ₮4–₮10 саяын хэрэгжүүлэлтийн тэтгэлгийн төлөө өрсөлдөнө.',
    },
  ];
}

const MN_PROJECT_OVERRIDES: Record<
  string,
  Pick<
    TournamentProject,
    | 'title'
    | 'institution'
    | 'city'
    | 'cohort'
    | 'conventionalApproach'
    | 'reimaginedApproach'
    | 'summary'
    | 'metrics'
    | 'grantStatus'
    | 'imageCaption'
  >
> = {
  'proj-nomad-studio': {
    title: 'Номад Студио Сургалтын Лаб',
    institution: 'Монгол Улсын Их Сургууль',
    city: 'Улаанбаатар',
    cohort: '2026 Хаврын Финалист',
    conventionalApproach:
      'Уламжлалт хувийн сургалтын төвүүд 25–35 сурагчийг нэг ангид суулган лекц уншиж, шалгалтын тестийг ижил хурдаар цээжлүүлдэг.',
    reimaginedApproach:
      '8 сурагчтай Сократ хэлэлцүүлгийн жижиг бүлгээр математик болон задлан шинжлэх бичлэгийг хос хэлний программ загварчлан, кейс мэтгэлцэж, дүү нартаа багшлах замаар эзэмшүүлдэг.',
    summary:
      'Цээжлэлтэд суурилсан шалгалтын бэлтгэлийг жижиг бүлгийн Сократ семинар, код бичих студи болон орон нутгийн сурагчдад тэтгэлэг олгодог уян хатан төлбөрийн загвараар сольсон оюутны сургалтын төв.',
    metrics: [
      { label: 'Идэвхтэй сурагч', value: '142' },
      { label: '2 улирлын тогтворжилт', value: '94%' },
      { label: 'Олгосон тэтгэлэг', value: '₮8.5 сая' },
    ],
    grantStatus: '4-р ээлжийн тэргүүн тэтгэлэгт',
    imageCaption:
      'Зураг 1 — Баянзүрх дүүрэг дэх Номад Студио Сургалтын Лабын жижиг бүлгийн математик ба кодчилолын семинар.',
  },
  'proj-salhi-sense': {
    title: 'СалхиСенс Олон Нийтийн Сүлжээ',
    institution: 'Шинжлэх Ухаан Технологийн Их Сургууль',
    city: 'Улаанбаатар',
    cohort: '2026 Хаврын Финалист',
    conventionalApproach:
      'Хотын агаарын чанарын станцууд сийрэг байрладаг тул гэр хорооллын гудамж бүрийн өвлийн утааны огцом өөрчлөлтийг нарийн харуулж чаддаггүй.',
    reimaginedApproach:
      'Ахлах сургуулийн физикийн дугуйлантай хамтран ₮95,000-аас доош өртөгтэй нарны эрчим хүчтэй PM2.5 мэдрэгч угсарч, гудамжны түвшний сэрэмжлүүлгийг SMS болон хөнгөн веб газрын зургаар түгээдэг.',
    summary:
      'Сонгинохайрхан дүүргийн 18 сургуулийн хашаанд суурилуулсан оюутнуудын бүтээсэн нарийн ширхэгт тоосонцрын сүлжээ нь эцэг эх, сургуулиудад гадаах үйл ажиллагааг аюулгүй төлөвлөхөд тусалдаг.',
    metrics: [
      { label: 'Ажиллаж буй мэдрэгч', value: '18' },
      { label: 'Нэгж бүтээх өртөг', value: '₮92мянга' },
      { label: 'SMS захиалагч', value: '620' },
    ],
    grantStatus: 'Техник туршилтын шагнал',
  },
  'proj-bichig-code': {
    title: 'БичигКод Интерактив Лаб',
    institution: 'Шинэ Монгол Технологийн Дээд Сургууль',
    city: 'Улаанбаатар',
    cohort: '2025 Намрын Төгсөгч',
    conventionalApproach:
      'Программчлалын анхан шатны платформууд англи хэлний өндөр мэдлэг шаарддаг тул орон нутгийн сурагчид эхний кодоо бичихээсээ өмнө шантардаг.',
    reimaginedApproach:
      'Интернэт хурд багатай аймгийн сургуулийн компьютерын танхимд оффлайн синхрончлолтой ажилладаг, эх монгол хэл дээрх Python болон веб хөгжүүлэлтийн хөтөч дээрх студи.',
    summary:
      'Өндөр хурдны шилэн кабель шаардахгүйгээр 9 аймгийн улсын сургуульд ашиглагдаж буй монгол хэл дээрх программчлалын сургалтын орчин.',
    metrics: [
      { label: 'Хамтрагч сургууль', value: '9' },
      { label: 'Бодсон дасгал', value: '11.4мянга' },
      { label: 'Олгосон тэтгэлэг', value: '₮6.0 сая' },
    ],
    grantStatus: '3-р ээлжийн ялагч',
  },
  'proj-kherlen-co-op': {
    title: 'Хэрлэн Залуучуудын Сүүний Бүртгэл',
    institution: 'Санхүү Эдийн Засгийн Их Сургууль',
    city: 'Дархан',
    cohort: '2026 Хаврын Финалист',
    conventionalApproach:
      'Жижиг малчин өрхүүд түүхий сүүгээ улирлын ченжүүдэд цаасан бүртгэлээр өгдөг тул хотын нарийн боовны газруудад шаардлагатай чанарын баталгаа бүрдүүлдэггүй.',
    reimaginedApproach:
      'Оюутнуудын удирддаг хүйтэн хэлхээний хоршоо нь гар утасны багцын бүртгэлийг Улаанбаатарын 6 гар аргаар нарийн боов үйлдвэрлэгчийн шууд гэрээтэй холбосон.',
    summary:
      'Малчин өрхийн улирлын цэвэр орлогыг 28%-иар өсгөж, орон нутгийн оюутнуудыг хөдөө аж ахуйн нийлүүлэлтийн санхүүд сургаж буй шууд хоршоо.',
    metrics: [
      { label: 'Хамтрагч малчин', value: '24' },
      { label: 'Орлогын өсөлт', value: '+28%' },
      { label: 'Талх, нарийн боовны газар', value: '6' },
    ],
    grantStatus: 'Нийгмийн энтерпрайз финалист',
  },
  'proj-altai-reading-trunk': {
    title: 'Алтай Явуулын Шинжлэх Ухааны Авдар',
    institution: 'Орхон Эмпати сургууль',
    city: 'Эрдэнэт',
    cohort: '2026 Хаврын Финалист',
    conventionalApproach:
      'Орон нутгийн сургуульд хандивласан хуучин сурах бичгүүд туршилтын хэрэгсэл, багшийн гарын авлагагүй тул агуулахад ашиглагдалгүй үлддэг.',
    reimaginedApproach:
      'Хус модон бат бөх авдарт оптикийн линз, Arduino мэдрэгч, монгол хэлний туршилтын гарын авлага багтаан 6 долоо хоног тутам сумын сургуулиудаар ээлжлэн аялуулж амралтын өдрийн дадлага хийдэг.',
    summary:
      'Булган, Орхон аймгийн 410 дунд ангийн сурагчдад хүрч буй физик, биологийн явуулын туршилтын багц.',
    metrics: [
      { label: 'Хамрагдсан сурагч', value: '410' },
      { label: 'Эргэлдэж буй авдар', value: '12' },
      { label: 'Сумын сургууль', value: '7' },
    ],
    grantStatus: 'Бүсийн нөлөөллийн тэтгэлэг',
  },
  'proj-tenger-debate-commons': {
    title: 'Тэнгэр Хэрэглээний Эдийн Засгийн Студи',
    institution: 'Монгол Улсын Их Сургууль',
    city: 'Улаанбаатар',
    cohort: '2025 Намрын Төгсөгч',
    conventionalApproach:
      'Ахлах сургуулийн иргэний боловсрол, эдийн засгийн дугуйлангууд өрхийн бизнес, дүүргийн төсвөөс хөндий онолын эсээ бичихэд төвлөрдөг.',
    reimaginedApproach:
      'Оройн хорооллын воркшопоор ахлах ангийн сурагчид ойролцоох жижиг дэлгүүр, цехийн бодит тооцоог шинжилж, энгийн санхүүгийн загвар боловсруулан эздэд нь танилцуулдаг.',
    summary:
      'Сүхбаатар, Чингэлтэй дүүрэгт танхимын онолыг хорооллын бичил бизнес эрхлэлттэй холбож буй хэрэглээний эдийн засгийн сургалтын төв.',
    metrics: [
      { label: 'Хөтөлбөрийн оролцогч', value: '86' },
      { label: 'Зөвлөгөө өгсөн дэлгүүр', value: '19' },
      { label: 'Олгосон тэтгэлэг', value: '₮5.0 сая' },
    ],
    grantStatus: '3-р ээлжийн финалист',
  },
};

export function getLocalizedSeedProjects(lang: Language): TournamentProject[] {
  if (lang === 'en') {
    return INITIAL_PROJECTS.map((p) => ({ ...p, source: 'seed' }));
  }
  return INITIAL_PROJECTS.map((project) => {
    const override = MN_PROJECT_OVERRIDES[project.id];
    if (!override) return { ...project, source: 'seed' };
    return {
      ...project,
      ...override,
      source: 'seed',
    };
  });
}

const MN_EVENT_OVERRIDES: Record<
  string,
  Pick<
    GerEvent,
    | 'title'
    | 'dateLabel'
    | 'timeLabel'
    | 'venue'
    | 'city'
    | 'speaker'
    | 'speakerRole'
    | 'description'
  >
> = {
  'evt-speaker-edtech': {
    title: 'Монголын сурах соёлыг шинэчлэх нь: Лекцийн танхимаас гадна',
    dateLabel: '2026.12.12',
    timeLabel: '18:00 – 20:00 УБ',
    venue: 'Гэр Инновацын Танхим, Энхтайвны өргөн чөлөө',
    city: 'Улаанбаатар',
    speaker: 'Цогтбаатарын Дэлгэрмаа',
    speakerRole: 'Steppe EdTech Collective хамтран үүсгэн байгуулагч, MIT-ийн төгсөгч',
    description:
      'Орчин үеийн сургалтын студи эхлүүлэх, төсөлд суурилсан монгол хөтөлбөр зохиох, нийгмийн зорилгоо санхүүгийн тогтвортой байдалтай тэнцвэржүүлэх тухай нээлттэй ярилцлага.',
  },
  'evt-comp-foundry-demo': {
    title: 'Гэр Фаундри Өвлийн Demo Day ба Тэтгэлгийн шигшээ шат',
    dateLabel: '2026.12.19',
    timeLabel: '14:00 – 18:30 УБ',
    venue: 'МУИС-ийн Төв номын сангийн хурлын танхим',
    city: 'Улаанбаатар',
    speaker: '5-р ээлжийн шигшээ 10 оюутны баг',
    speakerRole: 'Монголын үүсгэн байгуулагчид, инженерүүд ба ТББ-ын түншүүд шүүнэ',
    description:
      'Боловсрол, программ хангамж, техник инженерчлэл, нийгмийн нөлөөллийн чиглэлээр 10 оюутны баг ₮24 саяын өвлийн бичил тэтгэлгийн төлөө 5 минутын шууд танилцуулга хийнэ.',
  },
  'evt-lab-solar-hardware': {
    title: 'Хүйтэн уур амьсгалын мэдрэгч ба нарны загварчлалын лаб',
    dateLabel: '2027.01.09',
    timeLabel: '10:00 – 16:30 УБ',
    venue: 'ШУТИС Мэйкерспэйс, 304 тоот',
    city: 'Улаанбаатар',
    speaker: 'Намсрайн Бат-Очир',
    speakerRole: 'Gobi CleanTech ахлах техник инженер',
    description:
      'Зөөврийн компьютертэйгээ ирээд -30°C хүйтэнд ажиллах батерей удирдлагатай орчны мэдрэгчийг схемээс их бие хүртэл угсраарай. Бүх микроконтроллер, мэдрэгчийг үнэгүй олгоно.',
  },
  'evt-speaker-software-export': {
    title: 'Улаанбаатараас дэлхийн программ хангамж бүтээх нь',
    dateLabel: '2027.01.23',
    timeLabel: '18:30 – 20:15 УБ',
    venue: 'Гэр Инновацын Танхим, Энхтайвны өргөн чөлөө',
    city: 'Улаанбаатар',
    speaker: 'Алтангэрэлийн Золбоо',
    speakerRole: 'Nomadic Cloud Systems ерөнхий инженер',
    description:
      'Монголын их сургуулийн инженерүүд олон улсын нээлттэй эхийн экосистемд хувь нэмэр оруулах, найдвартай тархмал систем бүтээх, хөгжүүлэгчийн хэрэгсэл гаргах туршлага.',
  },
  'evt-comp-civic-case': {
    title: 'Дарханы бүсийн нийгмийн нөлөөллийн кейс уралдаан',
    dateLabel: '2027.02.06',
    timeLabel: '09:30 – 17:00 УБ',
    venue: 'Дархан Залуучуудын Соёлын Төв',
    city: 'Дархан',
    speaker: 'Гэр Монголын Бүсийн Зохицуулагчид',
    speakerRole: 'Ахлах анги ба их сургуулийн 3–4 хүнтэй багуудад нээлттэй',
    description:
      'Орон нутгийн STEM боловсролын хүртээмж, усны хэмнэлт, оюутны удирдлагатай сургалтын төвүүдийн шийдэлд чиглэсэн нэг өдрийн хээрийн судалгаа ба уралдаан.',
  },
};

export function getLocalizedSeedEvents(lang: Language): GerEvent[] {
  if (lang === 'en') return INITIAL_EVENTS;
  return INITIAL_EVENTS.map((event) => {
    const override = MN_EVENT_OVERRIDES[event.id];
    if (!override) return event;
    return {
      ...event,
      ...override,
    };
  });
}

export function getLocalizedTestimonials(lang: Language): Testimonial[] {
  if (lang === 'en') return TESTIMONIALS;
  return [
    {
      id: 'test-1',
      quote:
        'Гэр Фаундригаас өмнө Номад Студио ердөө түрээсийн өрөөний зургаан эвхдэг сандал, сурагчид томьёо цээжлэх дургүй гэсэн таамаг төдий байлаа. Найман долоо хоногийн долоо хоног тутмын шүүмж зөвлөгөө бидэнд Сократ хөтөлбөрөө цэгцэлж, үр дүнгээ хэмжин, сургалтын чанараа алдалгүй 142 сурагчтай болоход тусалсан.',
      name: 'Бат-Эрдэнийн Тэнүүн',
      role: 'Үүсгэн байгуулагч, Номад Студио Сургалтын Лаб',
      organization: 'Гэр Фаундри 4-р ээлжийн тэтгэлэгт',
      outcome: '12-оос 142 сурагч болж өргөжин, 28% нь бүтэн тэтгэлэгтэй суралцдаг',
    },
    {
      id: 'test-2',
      quote:
        'Ихэнх залуучуудын тэмцээн гоёмсог слайд үзүүлээд даваа гарагт нь мартагддаг. Харин Гэр Монголын менторууд 1-р сарын жавраар бидэнтэй хамт Сонгинохайрханы сургуулиудын хашаанд очиж -32°C-д тэсвэртэй мэдрэгчийн гэрээ тохируулахад тусалсан.',
      name: 'Ганзоригийн Анужин',
      role: 'Хамтран үүсгэн байгуулагч, СалхиСенс',
      organization: 'ШУТИС Цахилгаан инженерчлэл, 2027 оны төгсөлт',
      outcome: '620 өрхөд үйлчилж буй 18 сургуулийн агаарын мэдрэгч',
    },
    {
      id: 'test-3',
      quote:
        'Илтгэлийн цуврал ба тэмцээний ментор цагт оролцох нь Улаанбаатарын шинэ үеийн инженерүүдэд хөрөнгө оруулах хамгийн үр өгөөжтэй зам байлаа. Эдгээр оюутнууд өрөвдүүлэх биш, харин бодитой шүүмж ба шударга тайз хүсэж байна.',
      name: 'Цогтбаатарын Дэлгэрмаа',
      role: 'Хамтран үүсгэн байгуулагч',
      organization: 'Steppe EdTech Collective',
      outcome: 'Дараалсан 3 ээлжид 9 оюутны багт менторлосон',
    },
  ];
}

export function getTrackLabel(track: TrackFilter, lang: Language): string {
  return UI_COPY[lang].tracks[track] ?? track;
}

export function getStageLabel(stage: ProjectStage, lang: Language): string {
  return UI_COPY[lang].stages[stage] ?? stage;
}

export function getEventCategoryLabel(
  category: EventCategory | EventCategoryFilter,
  lang: Language
): string {
  return UI_COPY[lang].eventCategories[category] ?? category;
}

export function getWorkshopLevelLabel(
  level: WorkshopLevel,
  lang: Language
): string {
  return UI_COPY[lang].workshopLevels[level] ?? level;
}

const MN_MINI_WORKSHOP_OVERRIDES: Record<
  string,
  Pick<
    MiniWorkshop,
    | 'title'
    | 'workshopType'
    | 'sessionFormat'
    | 'organizer'
    | 'dateLabel'
    | 'timeLabel'
    | 'durationLabel'
    | 'venue'
    | 'city'
    | 'speaker'
    | 'speakerRole'
    | 'speakerPhotoAlt'
    | 'description'
    | 'deliverable'
  >
> = {
  'ws-socratic-lesson': {
    title: '45 минутын Сократ хичээлийн төлөвлөгөө зохиох нь',
    workshopType: 'Интерактив багшлах семинар',
    sessionFormat: 'Танхимын дугуй ширээ · Амьд дадлага ба шүүмж',
    organizer: 'Гэр Монгол Боловсролын Хүрээлэн ба Номад Студио',
    dateLabel: '2026.12.14',
    timeLabel: '17:30 – 19:00 УБ',
    durationLabel: '90 мин',
    venue: 'Гэр Инновацын Танхим, 2Б өрөө',
    city: 'Улаанбаатар',
    speaker: 'Бат-Эрдэнийн Тэнүүн',
    speakerRole: 'Үүсгэн байгуулагч, Номад Студио Сургалтын Лаб',
    speakerPhotoAlt:
      'Бат-Эрдэнийн Тэнүүн Улаанбаатар хотын танхимд Сократ аргачлалын семинар удирдаж буй зураг',
    description:
      'Лекц давамгайлсан математик эсвэл хэлний сэдвийг 8 сурагчтай идэвхтэй хэлэлцүүлэг болгон хувиргах дадлага. Нээлттэй асуулт боловсруулах, үе тэнгийн шүүмж удирдах аргад суралцана.',
    deliverable: 'Шууд заахад бэлэн 45 минутын Сократ хэлэлцүүлгийн удирдамж',
  },
  'ws-pitch-teardown': {
    title: 'Нэг хуудас төслийн танилцуулга ба эдийн засгийн тооцоо',
    workshopType: 'Шууд питч ба эдийн засгийн клиник',
    sessionFormat: 'Танхимын задаргаа · Санаагаа авчирч шууд зөвлөгөө авна',
    organizer: 'Гэр Фаундри Төслийн Баг',
    dateLabel: '2026.12.17',
    timeLabel: '18:00 – 19:15 УБ',
    durationLabel: '75 мин',
    venue: 'Гэр Инновацын Танхим, Энхтайвны өргөн чөлөө',
    city: 'Улаанбаатар',
    speaker: 'Доржийн Саран-Гуа',
    speakerRole: 'Хэрлэн Залуучуудын Сүүний Бүртгэлийн ахлагч',
    speakerPhotoAlt:
      'Доржийн Саран-Гуа Гэр Инновацын Танхимд оюутнуудад нэгж эдийн засгийн тооцоо тайлбарлаж буй зураг',
    description:
      'Оюутны санаагаа зардал, ашгийн бодит тооцоонд тулгуурласан 5 минутын цэгцтэй Demo Day танилцуулга болгоно. Түүхий санаагаа авчирч бусад оролцогчидтой шууд туршаарай.',
    deliverable: '5 слайдын танилцуулгын бүтэц ба энгийн ашиг-зардлын хүснэгт',
  },
  'ws-arduino-sensor': {
    title: 'Туршилтын хавтангаас ажиллах агаарын мэдрэгч угсрах нь',
    workshopType: 'Гар дээрх техник хангамжийн лаб',
    sessionFormat: 'Мэйкерспэйс дадлага · Мэдрэгч, хавтан, багаж бэлэн',
    organizer: 'Гэр Монгол ба ШУТИС Мэйкерспэйс',
    dateLabel: '2027.01.06',
    timeLabel: '16:00 – 18:00 УБ',
    durationLabel: '120 мин',
    venue: 'ШУТИС Мэйкерспэйс, 304 тоот',
    city: 'Улаанбаатар',
    speaker: 'Ганзоригийн Анужин',
    speakerRole: 'Хамтран үүсгэн байгуулагч, СалхиСенс',
    speakerPhotoAlt:
      'Ганзоригийн Анужин ШУТИС Мэйкерспэйс дээр PM2.5 агаарын мэдрэгчийн хэлхээг үзүүлж буй зураг',
    description:
      'Өртөг багатай PM2.5 лазер мэдрэгчийг микроконтроллерт холбон USB-ээр бодит уншилт авч, өвлийн батерейн аюулгүй ажиллагааны үндсийг сурна. Бүх иж бүрдлийг газар дээр нь олгоно.',
    deliverable: 'Тохируулсан PM2.5 туршилтын хэлхээ ба холболтын схем',
  },
  'ws-mongolian-webapp': {
    title: '90 минутад анхны хос хэлний вэб хуудсаа байршуулах нь',
    workshopType: 'Шууд хамтарсан кодчлолын спринт',
    sessionFormat: 'Танхим + шууд асуулт хариулт · Зөөврийн компьютертэй ирнэ',
    organizer: 'Гэр Монгол Хөгжүүлэгчдийн Клуб ба БичигКод',
    dateLabel: '2027.01.16',
    timeLabel: '14:00 – 15:30 УБ',
    durationLabel: '90 мин',
    venue: 'Гэр Инновацын Танхим + Шууд дамжуулалт',
    city: 'Улаанбаатар',
    speaker: 'Энхбатын Мөнх-Оргил',
    speakerRole: 'БичигКод Интерактив Лабын санаачлагч',
    speakerPhotoAlt:
      'Энхбатын Мөнх-Оргил Улаанбаатар хотын студид оюутанд вэб хөгжүүлэлтийн зөвлөгөө өгч буй зураг',
    description:
      'HTML, CSS болон GitHub Pages ашиглан клуб, сургалтын төв эсвэл хакатоны төсөлдөө зориулсан цэгцтэй монгол/англи хэлтэй вэб хуудсыг тэгээс нь бичиж олон нийтэд нээлттэй байршуулна.',
    deliverable: 'GitHub Pages дээр байршуулсан бэлэн хос хэлний төслийн хуудас',
  },
};

export function getLocalizedMiniWorkshops(lang: Language): MiniWorkshop[] {
  if (lang === 'en') return INITIAL_MINI_WORKSHOPS;
  return INITIAL_MINI_WORKSHOPS.map((ws) => {
    const override = MN_MINI_WORKSHOP_OVERRIDES[ws.id];
    if (!override) return ws;
    return {
      ...ws,
      ...override,
    };
  });
}

