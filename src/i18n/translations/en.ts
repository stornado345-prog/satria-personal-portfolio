export type Language = 'en' | 'id';

export type ProjectCategoryId =
  | 'all'
  | 'android'
  | 'web'
  | '3d-art'
  | 'unity-ar-vr'
  | 'web-3d';

export type CertificateCategoryId =
  | 'all'
  | 'android'
  | 'web-uiux'
  | '3d-blender'
  | 'language'
  | 'work-experience';

export interface TranslationSchema {
  seo: {
    title: string;
    description: string;
  };
  languageSwitcher: {
    groupLabel: string;
    enLabel: string;
    idLabel: string;
    mobileLabel: string;
  };
  nav: {
    ariaPrimary: string;
    ariaMobile: string;
    home: string;
    about: string;
    expertise: string;
    projects: string;
    experience: string;
    certificates: string;
    contact: string;
    activeBadge: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    location: string;
    availability: string;
    roleSummary: string;
    headline: string;
    secondaryHeadline: string;
    focusLabel: string;
    animatedRoles: string[];
    shortIntro: string;
    exploreCta: string;
    contactCta: string;
    viewCvCta: string;
    connectLabel: string;
    portraitCaptionSub: string;
    portraitAlt: string;
    summaryStrip: {
      kicker: string;
      title: string;
      detail: string;
    }[];
  };
  about: {
    eyebrow: string;
    heading: string;
    subheading: string;
    cvCta: string;
    paragraphs: string[];
    educationLabel: string;
    educationLocation: string;
    continuingEducation: string;
    languagesLabel: string;
    languages: { name: string; level: string }[];
  };
  expertise: {
    eyebrow: string;
    heading: string;
    subheading: string;
    specializationTag: string;
    categories: {
      index: string;
      title: string;
      subtitle: string;
      accent: 'cyan' | 'blue' | 'purple';
      skills: string[];
    }[];
  };
  techStack: {
    eyebrow: string;
    heading: string;
    subheading: string;
    categories: {
      category: string;
      tools: {
        name: string;
        iconKey: string;
        role: string;
      }[];
    }[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    subheading: string;
    githubAllCta: string;
    filterAriaLabel: string;
    categories: { id: ProjectCategoryId; label: string }[];
    releaseLabel: string;
    liveDemoBadge: string;
    repoBadge: string;
    stackPrefix: string;
    detailsButton: string;
    repoButton: string;
    releaseButtonPrefix: string;
    liveDemoButton: string;
    missingNotices: {
      '3d-art': {
        context: string;
        title: string;
        message: string;
      };
      'unity-ar-vr': {
        context: string;
        title: string;
        message: string;
      };
      'web-3d': {
        context: string;
        title: string;
        message: string;
      };
    };
    youtubeChannelCta: string;
    behanceCta: string;
    studioExperienceCta: string;
    modal: {
      closeAriaLabel: string;
      overviewHeading: string;
      featuresHeading: string;
      architectureHeading: string;
      technologiesPrefix: string;
      repoButton: string;
      releasePrefix: string;
      liveDemoButton: string;
      sourceRepositoryLabel: string;
      releaseLabel: string;
    };
    items: Record<
      string,
      {
        categoryLabel: string;
        summary: string;
        description: string;
        features: string[];
        architectureNote: string;
        screenshotNote: string;
        highlights: { label: string; value: string }[];
      }
    >;
  };
  experience: {
    eyebrow: string;
    heading: string;
    subheading: string;
    viewCertificateButton: string;
    items: Record<
      string,
      {
        location: string;
        period: string;
        role: string;
        responsibilities: string[];
      }
    >;
  };
  certificates: {
    eyebrow: string;
    heading: string;
    subheading: string;
    openBundleCta: string;
    formalEducationLabel: string;
    credentialsIndexedSuffix: string;
    filterAriaLabel: string;
    categories: { id: CertificateCategoryId; label: string }[];
    viewButton: string;
    previewAriaPrefix: string;
    modal: {
      closeAriaLabel: string;
      instructorPrefix: string;
      verifiedNote: string;
      openBundleCta: string;
    };
    items: Record<
      string,
      {
        title: string;
        provider: string;
        completionDate: string;
        duration?: string;
        instructor?: string;
      }
    >;
  };
  services: {
    eyebrow: string;
    heading: string;
    subheading: string;
    ctaKicker: string;
    ctaHeading: string;
    ctaDescription: string;
    emailButtonPrefix: string;
    formButton: string;
    emailSubject: string;
    items: {
      index: string;
      title: string;
      description: string;
      deliverables: string[];
    }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    subheading: string;
    directEmailLabel: string;
    sendEmailCta: string;
    copyAddressCta: string;
    copiedCta: string;
    locationNote: string;
    formHeading: string;
    formSubheadingPrefix: string;
    formSubheadingSuffix: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    noServerNote: string;
    draftNoticePrefix: string;
    draftNoticeSuffix: string;
    mailtoGreeting: string;
    mailtoFields: {
      name: string;
      replyEmail: string;
      topic: string;
      message: string;
    };
    validation: {
      nameRequired: string;
      emailInvalid: string;
      topicRequired: string;
      messageTooShort: string;
    };
  };
  footer: {
    ariaNav: string;
    rightsReserved: string;
    backToTopAria: string;
  };
}

export const en: TranslationSchema = {
  seo: {
    title: 'Satria Tornado — Android, Web & 3D Creative Developer',
    description:
      'Portfolio of Satria Tornado — Android Developer (Kotlin & Jetpack Compose), Web Developer, and 3D Artist based in Palembang, Indonesia.',
  },
  languageSwitcher: {
    groupLabel: 'Select language',
    enLabel: 'Switch to English',
    idLabel: 'Switch to Indonesian',
    mobileLabel: 'Language',
  },
  nav: {
    ariaPrimary: 'Primary Navigation',
    ariaMobile: 'Mobile Navigation',
    home: 'Home',
    about: 'About',
    expertise: 'Expertise',
    projects: 'Projects',
    experience: 'Experience',
    certificates: 'Certificates',
    contact: 'Contact',
    activeBadge: 'Active',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  hero: {
    location: 'Palembang, South Sumatra, Indonesia',
    availability: 'Available for freelance opportunities',
    roleSummary: 'Android Developer | Web Developer | 3D Artist',
    headline: 'Building Digital Experiences.',
    secondaryHeadline: 'From Android Applications to Interactive 3D Worlds.',
    focusLabel: 'Focus:',
    animatedRoles: [
      'Android Developer (Kotlin & Jetpack Compose)',
      'Web Developer & UI/UX Designer',
      '3D Artist & AR/VR Creative Developer',
    ],
    shortIntro:
      'Android Developer focused on Kotlin, Jetpack Compose, and clean offline-first mobile architecture — combined with hands-on production experience across modern web interfaces, 3D modeling, and AR/VR assets.',
    exploreCta: 'Explore My Work',
    contactCta: 'Contact Me',
    viewCvCta: 'View CV',
    connectLabel: 'Connect:',
    portraitCaptionSub: 'Kotlin · Jetpack Compose · Web & 3D',
    portraitAlt: 'Satria Tornado — Android Developer, Web Developer, and 3D Artist',
    summaryStrip: [
      {
        kicker: 'Primary Focus',
        title: 'Kotlin & Jetpack Compose',
        detail: 'MVVM, Room DB, StateFlow & Material 3',
      },
      {
        kicker: 'Web Engineering',
        title: 'React, Tailwind & Node.js',
        detail: 'Responsive SPAs & interactive product UI',
      },
      {
        kicker: '3D & Spatial',
        title: 'Blender, Unity & AR/VR',
        detail: 'Modeling, texturing & Web 3D optimization',
      },
      {
        kicker: 'Production Track',
        title: 'Kuala Lumpur & Palembang',
        detail: 'Folie A Trois (2025) & PT. Anisa Cahaya Agung',
      },
    ],
  },
  about: {
    eyebrow: 'About Me',
    heading: 'Engineering practical mobile & visual software.',
    subheading:
      'Combining structured Android engineering with hands-on web development and 3D creative production.',
    cvCta: 'Download / View Full CV',
    paragraphs: [
      'I am an Android Developer based in Palembang, Indonesia, specializing in Kotlin and Jetpack Compose with practical experience building offline-first mobile applications backed by MVVM architecture, Room Database, Coroutines, and StateFlow.',
      'Alongside native Android engineering, I design and build responsive web applications using React, TypeScript, Tailwind CSS, Framer Motion, and Node.js. Before focusing heavily on mobile software engineering, I worked across creative technology teams in Indonesia and Malaysia producing 3D models, realistic renders, Web 3D animations, AR/VR assets, and UI/UX prototypes.',
      'My goal is to bridge solid software architecture with thoughtful visual craft — delivering clean, practical, and reliable digital products for international engineering teams, studios, and freelance clients.',
    ],
    educationLabel: 'Education',
    educationLocation: 'Palembang, South Sumatra, Indonesia',
    continuingEducation:
      'Completed specialized training in Jetpack Compose Android Development, Frontend Web Engineering, Figma UI/UX Design, and Blender 3D Production.',
    languagesLabel: 'Languages',
    languages: [
      { name: 'Indonesian', level: 'Native' },
      { name: 'English', level: 'Basic (Active study — Speaking Partner Basic 1)' },
    ],
  },
  expertise: {
    eyebrow: 'My Expertise',
    heading: 'Three core disciplines across mobile, web, and 3D.',
    subheading:
      'Focused capabilities built through production studio work and dedicated mobile engineering projects.',
    specializationTag: 'SPECIALIZATION',
    categories: [
      {
        index: '01',
        title: 'Android Developer',
        subtitle: 'Native Kotlin & modern Jetpack Compose engineering with local-first architecture.',
        accent: 'cyan',
        skills: [
          'Kotlin',
          'Jetpack Compose',
          'Material 3',
          'MVVM Architecture',
          'Room Database',
          'Coroutines',
          'StateFlow',
          'Navigation Compose',
          'Android UI/UX',
          'Offline-first applications',
        ],
      },
      {
        index: '02',
        title: 'Web Developer',
        subtitle: 'Responsive, component-driven web interfaces and interactive frontend applications.',
        accent: 'blue',
        skills: [
          'HTML5',
          'CSS3',
          'JavaScript',
          'Tailwind CSS',
          'Framer Motion',
          'React',
          'Node.js',
          'SQL',
          'Responsive Web Design',
          'Interactive Web Applications',
        ],
      },
      {
        index: '03',
        title: '3D Artist & Creative Developer',
        subtitle: 'Production-ready 3D assets, optimization, and interactive spatial experiences.',
        accent: 'purple',
        skills: [
          'Blender',
          '3D Modeling',
          'Texturing',
          'Rendering',
          'Unity 3D',
          'AR/VR Assets',
          'Web 3D',
          '3D Application Assets',
          '3D Visualization',
        ],
      },
    ],
  },
  techStack: {
    eyebrow: 'Technology Stack & Tools',
    heading: 'Production languages, frameworks, and creative software.',
    subheading: 'Daily engineering and creative production environment organized by discipline.',
    categories: [
      {
        category: 'Programming',
        tools: [
          { name: 'Kotlin', iconKey: 'kotlin', role: 'Primary Mobile Language' },
          { name: 'JavaScript', iconKey: 'javascript', role: 'Web Logic & Interactivity' },
          { name: 'SQL', iconKey: 'sql', role: 'Relational Queries & Room' },
          { name: 'Node.js', iconKey: 'nodejs', role: 'JavaScript Runtime' },
          { name: 'HTML', iconKey: 'html', role: 'Semantic Markup' },
          { name: 'CSS', iconKey: 'css', role: 'Layout & Styling' },
        ],
      },
      {
        category: 'Android Development',
        tools: [
          { name: 'Android Studio', iconKey: 'androidstudio', role: 'IDE & Profiling' },
          { name: 'Jetpack Compose', iconKey: 'compose', role: 'Declarative Mobile UI' },
        ],
      },
      {
        category: 'Web Development',
        tools: [
          { name: 'VS Code', iconKey: 'vscode', role: 'Primary Web Editor' },
          { name: 'React', iconKey: 'react', role: 'Component Architecture' },
          { name: 'Tailwind CSS', iconKey: 'tailwind', role: 'Utility-First Design System' },
          { name: 'Framer Motion', iconKey: 'framer', role: 'UI Motion & Transitions' },
        ],
      },
      {
        category: 'AI & Automation',
        tools: [
          { name: 'Google AI Studio', iconKey: 'aistudio', role: 'AI Prototyping Workflow' },
          { name: 'Hermes', iconKey: 'hermes', role: 'Automation & Tooling' },
        ],
      },
      {
        category: 'UI/UX Design',
        tools: [{ name: 'Figma', iconKey: 'figma', role: 'Wireframes & Prototypes' }],
      },
      {
        category: '3D Development',
        tools: [
          { name: 'Blender', iconKey: 'blender', role: 'Modeling, Texturing & Render' },
          { name: 'Unity', iconKey: 'unity', role: 'Real-Time 3D & AR/VR' },
        ],
      },
      {
        category: 'Video Editing',
        tools: [
          { name: 'Adobe Premiere Pro', iconKey: 'premiere', role: 'Commercial Video Editing' },
          { name: 'CapCut', iconKey: 'capcut', role: 'Short-Form Motion Cuts' },
        ],
      },
      {
        category: 'Image Editing',
        tools: [{ name: 'Adobe Photoshop', iconKey: 'photoshop', role: 'Textures & Visual Assets' }],
      },
    ],
  },
  projects: {
    eyebrow: 'Featured Projects',
    heading: 'Verified GitHub repositories, releases, and live demos.',
    subheading:
      'Real Android, web, and AR projects inspected directly from GitHub—complete with APK release pages where published.',
    githubAllCta: 'View All on GitHub',
    filterAriaLabel: 'Filter projects by category',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'android', label: 'Android Applications' },
      { id: 'web', label: 'Web Applications' },
      { id: '3d-art', label: '3D Art' },
      { id: 'unity-ar-vr', label: 'Unity / AR / VR' },
      { id: 'web-3d', label: 'Web 3D' },
    ],
    releaseLabel: 'GitHub Release',
    liveDemoBadge: 'Live Web Deployment',
    repoBadge: 'GitHub Source Repository',
    stackPrefix: 'Stack:',
    detailsButton: 'Project Details',
    repoButton: 'Repo',
    releaseButtonPrefix: 'Release',
    liveDemoButton: 'Live Demo',
    missingNotices: {
      '3d-art': {
        context: 'Blender 3D Modeling · Stylized Texturing · Realistic Rendering',
        title: '3D Art Renders & Turntables Ready to Attach',
        message:
          'High-resolution Blender render stills and video reels are not yet uploaded to this workspace. You can review my verified 3D production experience at Folie A Trois Solution (2025) and PT. Anisa Cahaya Agung (2021–2023), or browse published reels on YouTube and Behance.',
      },
      'unity-ar-vr': {
        context: 'Unity 3D · AR/VR Assets · Interactive Spatial Prototyping',
        title: 'Unity / AR / VR Showcase Media Pending Upload',
        message:
          'Interactive Unity and AR/VR demo captures are awaiting upload. You can inspect my verified AR/VR asset production work at Folie A Trois Solution (2025) in the Experience section or view published reels on YouTube and Behance.',
      },
      'web-3d': {
        context: 'Web 3D Animation · Asset Optimization · Interactive Web Integration',
        title: 'Web 3D Asset & Animation Showcase',
        message:
          'Interactive Web 3D (.glb / Three.js) embeds are awaiting final client-cleared asset exports from my Web 3D & AR/VR production work at Folie A Trois Solution. See my Experience section or request private showreel links via email.',
      },
    },
    youtubeChannelCta: 'YouTube Portfolio Channel',
    behanceCta: 'Behance Showcase',
    studioExperienceCta: 'View Studio Experience',
    modal: {
      closeAriaLabel: 'Close project details',
      overviewHeading: 'Project Overview',
      featuresHeading: 'Key Features',
      architectureHeading: 'Architecture & Stack',
      technologiesPrefix: 'Technologies:',
      repoButton: 'GitHub Repository',
      releasePrefix: 'Release',
      liveDemoButton: 'Open Live Demo',
      sourceRepositoryLabel: 'Source Repository',
      releaseLabel: 'Release',
    },
    items: {
      'smart-expense-tracker': {
        categoryLabel: 'Android Applications',
        summary:
          'Personal finance management Android application with offline local persistence, category filtering, and spending analytics.',
        description:
          'Built with Kotlin and Jetpack Compose, SmartExpense Tracker helps users record, organize, and review daily financial activity through a Material 3 interface backed by Room Database and reactive StateFlow updates.',
        features: [
          'Add, edit, and delete daily expense transactions',
          'Expense categorization with instant search and filtering',
          'Date-based spending tracking and overview statistics',
          'Offline-first local persistence via Room and SQLite',
        ],
        architectureNote: 'MVVM with Repository pattern, Room DAO, Coroutines, and StateFlow UI state.',
        screenshotNote:
          'Source code, showcase cover, and debug APK release verified on GitHub.',
        highlights: [
          { label: 'Platform', value: 'Android SDK' },
          { label: 'Storage', value: 'Offline Room DB' },
          { label: 'Release', value: 'v.1.0.0 APK' },
        ],
      },
      gudangku: {
        categoryLabel: 'Android Applications',
        summary:
          'Offline-first Android inventory management application featuring reactive product search and critical stock alerts.',
        description:
          'GudangKu enables small businesses and warehouse operators to add, update, and monitor product stock levels without requiring a cloud connection, structured cleanly around MVVM and Kotlin Flow.',
        features: [
          'Product CRUD management (add, edit, delete inventory items)',
          'Reactive real-time search powered by Room DAO and Kotlin Flow',
          'Critical stock threshold monitoring for low-inventory alerts',
          'Local SQLite persistence for reliable offline operation',
        ],
        architectureNote: 'Jetpack Compose UI -> ViewModel -> Repository -> Room DAO -> Local SQLite.',
        screenshotNote:
          'Source repository, showcase cover, and APK release v1.0.0 verified on GitHub.',
        highlights: [
          { label: 'Platform', value: 'Android SDK' },
          { label: 'Search', value: 'Reactive Flow' },
          { label: 'Release', value: 'v1.0.0 APK' },
        ],
      },
      noteme: {
        categoryLabel: 'Android Applications',
        summary:
          'Clean everyday note-taking Android application designed around Material Design and Jetpack Compose ergonomics.',
        description:
          'Noteme focuses on distraction-free everyday note capture and organization, implemented in Kotlin with Jetpack Compose declarative UI components and Material Design principles.',
        features: [
          'Create, organize, and manage personal notes',
          'Minimalist, responsive Jetpack Compose layout',
          'Structured for everyday mobile productivity',
        ],
        architectureNote: 'Kotlin + Jetpack Compose single-activity structure with Material Design UI.',
        screenshotNote:
          'Source code, showcase cover, and v.1.0.0 APK release verified on GitHub.',
        highlights: [
          { label: 'Platform', value: 'Android SDK' },
          { label: 'UI Kit', value: 'Jetpack Compose' },
          { label: 'Release', value: 'v.1.0.0 APK' },
        ],
      },
      habitflow: {
        categoryLabel: 'Android Applications',
        summary:
          'Gamified offline-first Android habit tracker with streak monitoring, XP leveling, coin rewards, and statistics.',
        description:
          'HabitFlow combines daily habit tracking with motivating progression mechanics—including streaks, XP levels, and coin rewards—built with MVVM, Room Database, Coroutines, and Material 3.',
        features: [
          'Create and track daily habits with streak counters',
          'XP leveling and coin reward progression system',
          'Personal consistency statistics dashboard',
          'Offline-first architecture with reactive Flow state',
        ],
        architectureNote: 'MVVM reactive state pipeline using Room persistence and Kotlin Flow.',
        screenshotNote: 'Active Android source repository on GitHub (no public APK release published yet).',
        highlights: [
          { label: 'Platform', value: 'Android SDK' },
          { label: 'Architecture', value: 'MVVM + Room' },
          { label: 'Status', value: 'Repository' },
        ],
      },
      'smart-cyclist-maps': {
        categoryLabel: 'Android Applications',
        summary:
          'Location-aware cycling companion app integrating Google Maps, Play Services Location, and Compose UI.',
        description:
          'Designed around cyclist navigation and route awareness, SmartCyclistMaps combines Google Maps Compose UI with Fused Location services, local Room caching, and Retrofit/OkHttp networking.',
        features: [
          'Interactive Google Maps visualization inside Jetpack Compose',
          'Device location tracking via Google Play Services Location',
          'Local route/data storage with Room and Moshi JSON parsing',
        ],
        architectureNote: 'Compose UI paired with Play Services Location, Room, and Retrofit/Moshi.',
        screenshotNote: 'Source repository verified on GitHub (no public APK release published yet).',
        highlights: [
          { label: 'Platform', value: 'Android SDK' },
          { label: 'Mapping', value: 'Google Maps' },
          { label: 'Status', value: 'Repository' },
        ],
      },
      'putra-food-pos': {
        categoryLabel: 'Android Applications',
        summary:
          'Landscape Android tablet self-order & POS application for restaurants with interactive cart, table selection, and order flow.',
        description:
          'Poetra Food_ Apps POS is an Android tablet self-service kiosk and POS application built in Kotlin and Jetpack Compose featuring adaptive landscape UI, customizable food and drink categories, table selection, review & payment screens, and local Room persistence.',
        features: [
          'Landscape tablet kiosk UI with category sidebar and live cart sidebar',
          'Customizable menu items across Burger, Chicken, Rice, Fingerfood, and Drink',
          'Table selector dialog, order review, payment, and order status screens',
          'Local SQLite persistence via Room Database and repository pattern',
        ],
        architectureNote:
          'Clean MVVM architecture with KioskViewModel, Navigation Compose, Room DAO, and Repository layer.',
        screenshotNote:
          'Source repository and application showcase cover verified.',
        highlights: [
          { label: 'Platform', value: 'Android Tablet' },
          { label: 'Storage', value: 'Room DB' },
          { label: 'Status', value: 'Repository' },
        ],
      },
      'gudangku-landing': {
        categoryLabel: 'Web Applications',
        summary:
          'Responsive product showcase website for the GudangKu Android app built with React, TypeScript, and Tailwind CSS.',
        description:
          'A dedicated product landing site introducing GudangKu’s inventory features, architecture, and mobile workflow through responsive layouts and subtle UI motion.',
        features: [
          'Responsive multi-device layout across desktop, tablet, and mobile',
          'Component-based React & TypeScript architecture',
          'Static deployment configured for GitHub Pages',
        ],
        architectureNote: 'Modular React SPA bundled with Vite and styled with Tailwind CSS.',
        screenshotNote: 'Live GitHub Pages demo and source repository verified.',
        highlights: [
          { label: 'Stack', value: 'React + TS' },
          { label: 'Hosting', value: 'GitHub Pages' },
          { label: 'Access', value: 'Live Demo' },
        ],
      },
      'aam-interior-landing': {
        categoryLabel: 'Web Applications',
        summary:
          'Responsive landing page for A.A.M Interior Palembang, showcasing custom kitchen sets and interior design services.',
        description:
          'A business website that presents A.A.M Interior’s services, project portfolio, work process, and contact options, including direct WhatsApp consultation.',
        features: [
          'Hero presentation for custom kitchen sets and interior design in Palembang',
          'Sections for company profile, services, portfolio, work process, and contact',
          'Direct WhatsApp consultation call to action',
        ],
        architectureNote: 'Built with React, TypeScript, Vite, and Tailwind CSS; deployed on GitHub Pages.',
        screenshotNote: 'Live website and source repository verified.',
        highlights: [
          { label: 'Stack', value: 'React + TS' },
          { label: 'Focus', value: 'Interior Design' },
          { label: 'Access', value: 'Live Demo' },
        ],
      },
      'melody-baby-shop': {
        categoryLabel: 'Web Applications',
        summary:
          'Responsive product catalog for Melody Baby Shop in Palembang, with product categories and WhatsApp inquiries.',
        description:
          'A baby-shop website concept featuring product categories, searchable and sortable listings, product details, and direct WhatsApp inquiries. It also presents store details, opening hours, location, and Instagram. Catalog items, prices, and stock can be aligned with the shop’s official information.',
        features: [
          'Product search, category filters, and sorting options',
          'Product details in a modal window',
          'WhatsApp button for product inquiries',
          'Store information, opening hours, map, and Instagram',
          'Responsive layouts for mobile and desktop',
        ],
        architectureNote: 'React and TypeScript with Vite, Tailwind CSS, and Motion; deployed as a static GitHub Pages site.',
        screenshotNote: 'Live demo and source repository are available. Catalog details can be updated with the shop’s official products.',
        highlights: [
          { label: 'Stack', value: 'React + TS' },
          { label: 'Focus', value: 'Retail Catalog' },
          { label: 'Access', value: 'Live Demo' },
        ],
      },
      'movexa-landing': {
        categoryLabel: 'Web Applications',
        summary:
          'Interactive web concept for a touchscreen cinema ticketing kiosk covering movie, seat, and digital payment flows.',
        description:
          'MOVEXA models an end-to-end self-service cinema kiosk journey—from film and schedule selection to interactive seat mapping, QRIS/Virtual Account payment concepts, and digital ticket generation.',
        features: [
          'Guided movie, schedule, and studio selection flow',
          'Interactive seat picker interface concept',
          'QRIS & Virtual Account checkout and ticket generation concept',
        ],
        architectureNote: 'Lightweight vanilla HTML/CSS/JS interactive kiosk presentation.',
        screenshotNote: 'Live GitHub Pages demo and source repository verified.',
        highlights: [
          { label: 'Concept', value: 'Kiosk UI/UX' },
          { label: 'Hosting', value: 'GitHub Pages' },
          { label: 'Access', value: 'Live Demo' },
        ],
      },
      'baitullah-journey': {
        categoryLabel: 'Web Applications',
        summary:
          'Full-stack Indonesian Umroh travel web platform with package catalogs, departure schedules, and validated pilgrim registration.',
        description:
          'Baitullah Journey is a full-stack Umroh travel web application built with React, TypeScript, Tailwind CSS, Express.js, and dual-mode MySQL/SQLite persistence—featuring curated Umroh package listings, departure quota tracking, and Zod-validated registration flows.',
        features: [
          'Umroh travel package catalog and departure schedule browser with quota tracking',
          'Pilgrim interest registration form with React Hook Form and Zod validation',
          'Express.js REST API secured with Helmet, CORS, and rate limiting',
          'Dual-mode SQL database support (MySQL and automatic SQLite fallback)',
        ],
        architectureNote:
          'React 19 + Vite + Tailwind CSS frontend paired with modular Express.js API and SQL repository layer.',
        screenshotNote:
          'Live GitHub Pages demo, source repository, and showcase cover verified.',
        highlights: [
          { label: 'Stack', value: 'React + Express' },
          { label: 'Database', value: 'MySQL / SQLite' },
          { label: 'Access', value: 'Live Demo' },
        ],
      },
    },
  },
  experience: {
    eyebrow: 'Professional Experience',
    heading: 'Verified studio & agency production timeline.',
    subheading: 'Roles documented in CV and verified by official signed work experience certificates.',
    viewCertificateButton: 'View Experience Certificate',
    items: {
      'folie-a-trois': {
        location: 'Kuala Lumpur, Malaysia',
        period: 'January 2025 – December 2025',
        role: 'UI/UX Design, 3D Visualization, Video Editing, and Creative Design',
        responsibilities: [
          'Creating digital visual content for branding, marketing, and promotional purposes.',
          'Developing 3D models from scratch, including texturing and material configuration to deliver high-quality visuals.',
          'Crafting 3D animations tailored for Web 3D, augmented reality (AR), and virtual reality (VR) experiences.',
          'Optimizing 3D assets to ensure seamless performance on websites and real-time interactive platforms.',
          'Collaborating with designers and developers to seamlessly integrate 3D content into interactive web environments.',
          'Contributing to user interface (UI) and user experience (UX) design for web and digital products.',
          'Designing wireframes, user flows, and prototypes to effectively support and validate design concepts.',
        ],
      },
      'anisa-cahaya-agung': {
        location: 'Palembang, Indonesia',
        period: 'January 2021 – January 2023',
        role: 'Digital Artist, Video Editor, 3D Modeler & Rendering',
        responsibilities: [
          'Creating digital visual content for local projects, including graphic design, video editing, and 3D modeling.',
          'Generating high-quality 3D models and realistic renderings for various visual and promotional needs.',
          'Editing videos for marketing, promotional purposes, and creative content.',
        ],
      },
    },
  },
  certificates: {
    eyebrow: 'Certificates & Education',
    heading: 'Verified credentials, courses & work letters.',
    subheading: 'Every certificate shown below is extracted directly from uploaded official documents.',
    openBundleCta: 'Open Full PDF Bundle',
    formalEducationLabel: 'Formal Education',
    credentialsIndexedSuffix: 'Verified Credentials Indexed',
    filterAriaLabel: 'Filter certificates by category',
    categories: [
      { id: 'all', label: 'All' },
      { id: 'android', label: 'Android' },
      { id: 'web-uiux', label: 'Web & UI/UX' },
      { id: '3d-blender', label: '3D & Blender' },
      { id: 'language', label: 'Language' },
      { id: 'work-experience', label: 'Work Experience' },
    ],
    viewButton: 'View Certificate',
    previewAriaPrefix: 'Preview',
    modal: {
      closeAriaLabel: 'Close certificate preview',
      instructorPrefix: 'Instructor / Signatory:',
      verifiedNote: 'Verified document extracted from uploaded Experience & Certifications portfolio.',
      openBundleCta: 'Open Full PDF Bundle',
    },
    items: {
      'udemy-jetpack-compose-adv': {
        title: 'Jetpack Compose | Beginner to Advanced Android Development',
        provider: 'Udemy',
        completionDate: '17 May 2026',
        duration: '42 total hours',
        instructor: 'Oak Academy, OAK Academy Team',
      },
      'udemy-jetpack-compose-beg': {
        title: 'Belajar Android Jetpack Compose: Lengkap untuk Pemula (2025)',
        provider: 'Udemy',
        completionDate: '12 May 2026',
        duration: '6 total hours',
        instructor: 'Victor Ang',
      },
      'udemy-web-design-figma': {
        title: 'Become Web Design PRO with Figma in 2026',
        provider: 'Udemy',
        completionDate: '6 January 2026',
        duration: '19.5 total hours',
        instructor: 'Divyanshu Singh',
      },
      'udemy-figma-webflow': {
        title: 'Complete Web Design: from Figma to Webflow to Freelancing',
        provider: 'Udemy',
        completionDate: '5 February 2026',
        duration: '21.5 total hours',
        instructor: 'Vako Shvili',
      },
      'udemy-frontend-web': {
        title: 'Belajar Frontend Website (HTML, CSS dan Javascript)',
        provider: 'Udemy',
        completionDate: '20 February 2026',
        duration: '8 total hours',
        instructor: 'Sekolah Koding',
      },
      'udemy-blender-house': {
        title: 'Creating a Stylized House and Props in Blender 2026',
        provider: 'Udemy',
        completionDate: '6 January 2026',
        duration: '9.5 total hours',
        instructor: 'Art studio313',
      },
      'udemy-blender-texturing': {
        title: 'Stylized Texturing for Video Games with Blender',
        provider: 'Udemy',
        completionDate: '6 January 2026',
        duration: '10.5 total hours',
        instructor: 'The Parabox 3D, Sebastian Narvaez',
      },
      'speaking-partner-basic-1': {
        title: 'Speaking Partner — Basic 1 (English Speaking Course)',
        provider: 'Speaking Partner by Kampung Inggris',
        completionDate: '29 January 2026',
        duration: '1 month program',
        instructor: 'Kampung Inggris',
      },
      'exp-folie-a-trois': {
        title: 'Work Experience Certificate — Folie A Trois Solution',
        provider: 'Folie A Trois Solution (Kuala Lumpur)',
        completionDate: 'Jan 2025 – Dec 2025',
        instructor: 'Kyan Yup, Creative Director',
      },
      'exp-anisa-cahaya-agung': {
        title: 'Work Experience Certificate — PT. Anisa Cahaya Agung',
        provider: 'PT. Anisa Cahaya Agung (Palembang)',
        completionDate: 'Jan 2021 – Jan 2023',
        instructor: 'Dewi Kurniawati S.E, Director',
      },
    },
  },
  services: {
    eyebrow: 'Freelance Services',
    heading: 'End-to-end engineering & creative delivery.',
    subheading:
      'Available for international freelance engagements, contract collaborations, and full-time technical roles.',
    ctaKicker: 'Project Inquiry',
    ctaHeading: "Let's Build Something Great Together.",
    ctaDescription:
      'Need a native Kotlin Android application, a responsive product website, or optimized 3D assets for web and AR/VR? Send a brief directly to discuss timeline and scope.',
    emailButtonPrefix: 'Email',
    formButton: 'Open Inquiry Form',
    emailSubject: 'Freelance / Project Inquiry — Satria Tornado',
    items: [
      {
        index: '01',
        title: 'Android Application Development',
        description:
          'Native Kotlin & Jetpack Compose applications engineered with MVVM, Room Database, and Material 3.',
        deliverables: ['Offline-first local persistence', 'Clean MVVM & StateFlow', 'Play-ready APK builds'],
      },
      {
        index: '02',
        title: 'Website Development',
        description:
          'Modern, fast-loading websites and interactive web applications built with React, Tailwind CSS, and Node.js.',
        deliverables: ['Semantic HTML5 & TypeScript', 'Interactive product showcases', 'SEO-ready deployment'],
      },
      {
        index: '03',
        title: 'Responsive Web Design',
        description:
          'Mobile-first layouts engineered to stay legible, proportional, and accessible from smartphones to 1440px+ desktops.',
        deliverables: ['Adaptive grids & breakpoints', 'Touch-friendly navigation', 'Cross-device QA'],
      },
      {
        index: '04',
        title: 'UI/UX Design',
        description:
          'Structured wireframes, user flows, and high-fidelity Figma prototypes validated around clarity and usability.',
        deliverables: ['User flows & wireframing', 'Figma design systems', 'Interactive prototypes'],
      },
      {
        index: '05',
        title: '3D Modeling and Rendering',
        description:
          'Custom 3D props, architectural environments, stylized textures, and realistic visual renders in Blender.',
        deliverables: ['From-scratch 3D modeling', 'PBR & stylized texturing', 'Studio & product renders'],
      },
      {
        index: '06',
        title: 'Unity / AR / VR Asset Development',
        description:
          'Performance-optimized 3D meshes, animations, and spatial assets prepared for Unity, AR, VR, and Web 3D.',
        deliverables: ['Polygon & texture optimization', 'Real-time AR/VR animation', 'Web 3D integration'],
      },
      {
        index: '07',
        title: 'Digital Creative Production',
        description:
          'Promotional video editing, graphic design, and cohesive visual assets for digital campaigns and product launches.',
        deliverables: ['Premiere Pro & CapCut edits', 'Photoshop visual assets', 'Campaign-ready deliverables'],
      },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Start a conversation.',
    subheading:
      'Open to Android engineering roles, web development collaborations, 3D/AR/VR production, and freelance inquiries from international teams and clients.',
    directEmailLabel: 'Direct Email',
    sendEmailCta: 'Send Email',
    copyAddressCta: 'Copy Address',
    copiedCta: 'Copied',
    locationNote: 'Palembang, South Sumatra, Indonesia · Remote & International Ready',
    formHeading: 'Compose an Inquiry',
    formSubheadingPrefix: 'Validates your details and opens a pre-addressed email draft directly to',
    formSubheadingSuffix: 'in your email application.',
    nameLabel: 'Your Name',
    namePlaceholder: 'Alex Morgan',
    emailLabel: 'Your Email',
    emailPlaceholder: 'alex@company.com',
    topicLabel: 'Inquiry Topic',
    topics: [
      'Android Application Development',
      'Full-Time / Contract Recruitment',
      'Web Development & UI/UX',
      '3D Modeling / AR / VR / Web 3D',
      'Digital Creative Production',
    ],
    messageLabel: 'Project Details or Role Summary',
    messagePlaceholder: 'Share your goals, timeline, or engineering role details...',
    submitButton: 'Open Email Draft',
    noServerNote: 'Direct client mailto launch — no external data stored.',
    draftNoticePrefix: 'Your default email application has been triggered with a pre-filled draft to',
    draftNoticeSuffix:
      'If your browser does not have a mail handler configured, please copy the email address on the left.',
    mailtoGreeting: 'Hello Satria,',
    mailtoFields: {
      name: 'Name',
      replyEmail: 'Reply Email',
      topic: 'Topic',
      message: 'Message',
    },
    validation: {
      nameRequired: 'Please enter your name (at least 2 characters).',
      emailInvalid: 'Please enter a valid email address.',
      topicRequired: 'Please specify a project topic or role.',
      messageTooShort: 'Please include a short message (at least 10 characters).',
    },
  },
  footer: {
    ariaNav: 'Footer Navigation',
    rightsReserved: 'All rights reserved.',
    backToTopAria: 'Back to top',
  },
};
