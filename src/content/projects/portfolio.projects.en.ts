export const englishProjects = {
  kicker: 'Selected work',
  title: 'Projects: from corporate websites to web systems.',
  action: 'View all projects',
  challengeLabel: 'Challenge',
  page: {
    kicker: 'Projects',
    title: 'Completed projects.',
    lead: 'Real business challenges, technical solutions, and technology stacks.',
    roleLabel: 'Role',
    yearLabel: 'Year',
    statusLabel: 'Status',
    resultLabel: 'Result',
    featuresLabel: 'Key features',
    demoAction: 'Open demo',
    demoAccessLabel: 'Demo access',
    demoAdminAction: 'Open admin panel',
    demoLoginLabel: 'Login',
    demoPasswordLabel: 'Password',
    copyLoginLabel: 'Copy login',
    copyPasswordLabel: 'Copy password',
    credentialCopiedLabel: 'Copied',
    shareAction: 'Share project',
    shareCopied: 'Link copied',
    shareText: 'Take a look at the project',
    inquiryTitle: 'Want a similar project for your business?',
    inquiryText: 'Tell me about your goals and we can discuss the features, stages and timeline.',
    inquiryAction: 'Discuss a similar project',
    inquiryMessage:
      'Hi! I saw your project “{project}” and would like to discuss a similar solution for my business.',
    detailsAction: 'Project details',
    backAction: 'All projects',
    projectNavigationLabel: 'More projects',
    previousProjectLabel: 'Previous project',
    nextProjectLabel: 'Next project',
    galleryLabel: 'Project screens',
    coverImageLabel: 'Project cover',
    openImageLabel: 'Open image',
    previousImageLabel: 'Previous image',
    nextImageLabel: 'Next image',
    closeImageLabel: 'Close image',
  },
  more: {
    kicker: 'More work',
    title: 'More projects and interfaces.',
    lead: 'A selection of frontend concepts and business interfaces across logistics, hospitality, healthcare, construction, automotive, and commerce.',
    stackLabel: 'React · TypeScript · Responsive layout · SEO',
    items: [
      {
        title: 'Quiet Garden',
        category: 'Flower studio',
        image: '/projects/design-projects/quiet-garden.jpg',
      },
      {
        title: 'Nova Trans',
        category: 'Logistics',
        image: '/projects/design-projects/nova-trans.jpg',
      },
      {
        title: 'Mare',
        category: 'Restaurant',
        image: '/projects/design-projects/mare.jpg',
      },
      {
        title: 'TeamHub',
        category: 'Admin panel',
        image: '/projects/design-projects/teamhub.jpg',
      },
      {
        title: 'Dentalis',
        category: 'Healthcare',
        image: '/projects/design-projects/dentalis.jpg',
      },
      {
        title: 'Drive & Go',
        category: 'Car rental',
        image: '/projects/design-projects/drive-and-go.jpg',
      },
      {
        title: 'Мясо & Огонь',
        category: 'Restaurant',
        image: '/projects/design-projects/meat-and-fire.jpg',
      },
      {
        title: 'СтройПроект',
        category: 'Construction',
        image: '/projects/design-projects/stroyproject.jpg',
      },
      {
        title: 'TechNova',
        category: 'Online store',
        image: '/projects/design-projects/technova.jpg',
      },
    ],
  },
  items: [
    {
      slug: 'gentlemans-room',
      demoGuide: {
        title: 'What to explore in the demo',
        steps: [
          {
            title: 'Follow the client journey',
            text: 'Open online booking, choose a service and barber, then explore the available times. You can explore the interface without submitting an appointment.',
          },
          {
            title: 'Open the admin panel',
            text: 'Use the demo credentials below to explore appointments and schedule management.',
          },
          {
            title: 'Try the mobile version',
            text: 'Open the service on your phone and compare how service, barber and time selection work on a smaller screen.',
          },
        ],
      },
      title: "Gentleman's Room",
      type: 'Online booking service for a barbershop',
      status: 'Working MVP',
      cover: '/projects/barbershop/cover.jpg',
      thumbnail: '/projects/barbershop/cover-mobile.jpg',
      thumbnailSmall: '/projects/barbershop/cover-mobile-480.jpg',
      gallery: [
        {
          src: '/projects/barbershop/booking.jpg',
          caption: 'Online booking — service, barber and time selection.',
        },
        {
          src: '/projects/barbershop/admin-dashboard.jpg',
          caption: 'Admin dashboard — appointments and team schedules.',
        },
        {
          src: '/projects/barbershop/master-dashboard.jpg',
          caption: 'Barber dashboard — schedule and client appointments.',
        },
      ],
      challenge:
        'Combine a presentation website, online booking, and schedule management in one product without relying on third-party booking services.',
      solution:
        'A fullstack system with public pages, booking without registration, automatic availability calculation, admin and barber accounts, schedule management, and Telegram notifications.',
      result:
        'A single service where clients choose a service, barber, and time, while the team manages schedules and appointments through its own system.',
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma'],
      role: 'Fullstack development',
      year: '2026',
      features: [
        'Online booking and availability calculation',
        'Admin and barber roles',
        'Schedule and closed-period management',
        'Telegram notifications for new bookings',
      ],
      demoHref: 'https://barbershop-man.vercel.app/',
      demoAccess: {
        href: 'https://barbershop-man.vercel.app/admin',
        login: 'admin',
        password: 'admin123',
      },
    },
    {
      slug: 'kuda-krym',
      title: 'Kuda.Krym',
      cover: '/projects/kuda-krym/cover.jpg',
      thumbnail: '/projects/kuda-krym/cover-mobile.jpg',
      thumbnailSmall: '/projects/kuda-krym/cover-mobile-480.jpg',
      gallery: [
        {
          src: '/projects/kuda-krym/recommendations.jpg',
          caption: 'Beach recommendations based on trip conditions.',
        },
        { src: '/projects/kuda-krym/map.jpg', caption: 'Map of coastal locations.' },
        {
          src: '/projects/kuda-krym/coastal-catalog.jpg',
          caption: 'Coastal locations grouped by region of Crimea.',
        },
        { src: '/projects/kuda-krym/beaches.jpg', caption: 'Beach catalog with filters.' },
        {
          src: '/projects/kuda-krym/location.jpg',
          caption: 'Location page — weather and sea conditions.',
        },
        {
          src: '/projects/kuda-krym/current-weather.jpg',
          caption: 'Current weather and sea conditions.',
        },
        { src: '/projects/kuda-krym/weekly-forecast.jpg', caption: 'Seven-day weather forecast.' },
      ],
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Express',
        'PostgreSQL',
        'Prisma',
        'Redis',
        'Docker',
      ],
      year: '2026',
      demoHref: 'https://kudakrym.ru/',
      linkLabel: 'Visit website',
      demoAccess: null,
      type: 'Beach finder and weather forecast service',
      status: 'Live and evolving',
      challenge:
        'Help people choose where to spend a day by the sea without comparing weather, waves and routes across several separate services.',
      solution:
        'Built a web service combining weather, sea conditions and travel time. Users choose a starting point, date and preferences, and the system compares conditions to suggest suitable beaches.',
      result:
        'Launched an independent service featuring 50 beaches, seven-day forecasts, a map of 36 coastal locations and weather for 13 inland towns and settlements in Crimea. I continue to improve the recommendations and develop the project.',
      role: 'Fullstack development and deployment',
      features: [
        'Beach recommendations based on weather, sea conditions and travel time',
        'Seven-day hourly forecasts and current weather conditions',
        'Water temperature, waves, wind and UV index',
        'Interactive maps, location search and beach filters',
        'Weather model comparison and data freshness indicators',
        'Caching and saved forecasts during provider outages',
        'Responsive interface, automated tests and CI/CD',
        'Docker deployment on a self-managed VPS',
      ],
    },
    {
      slug: 'projectflow',
      demoGuide: {
        title: 'What to explore in the demo',
        steps: [
          {
            title: 'Enter the workspace',
            text: 'Use the demo credentials below and open a project to explore its stages, progress and team members.',
          },
          {
            title: 'Explore team tasks',
            text: 'Try the status, priority and assignee filters to find tasks and see how work is distributed.',
          },
          {
            title: 'Explore documents and activity',
            text: 'Open the documents and activity sections to see how project materials and team actions are brought together in one system.',
          },
        ],
      },
      title: 'ProjectFlow',
      type: 'Project management system',
      status: 'Live demo',
      cover: '/projects/construction-app/projects.jpg',
      thumbnail: '/projects/construction-app/projects-mobile.jpg',
      thumbnailSmall: '/projects/construction-app/projects-mobile-480.jpg',
      gallery: [
        { src: '/projects/construction-app/login.jpg', caption: 'Workspace sign-in.' },
        {
          src: '/projects/construction-app/team-tasks.jpg',
          caption: 'Team tasks — statuses, deadlines and assignees.',
        },
        { src: '/projects/construction-app/users.jpg', caption: 'User and role management.' },
        {
          src: '/projects/construction-app/activity.jpg',
          caption: 'Project team activity history.',
        },
        {
          src: '/projects/construction-app/team-documents.jpg',
          caption: 'Team documents in one place.',
        },
        {
          src: '/projects/construction-app/project-stages.jpg',
          caption: 'Project stages — tasks, documents and filters.',
        },
      ],
      challenge:
        'Bring projects, teams, stages, tasks, documents, and progress tracking into one role-aware workspace instead of scattered operational tools.',
      solution:
        'A fullstack application with JWT-based authentication, role-based access, task management, document storage, and user activity history.',
      result:
        'All key processes are brought together in one system where participants can see current progress, assigned tasks, deadlines, and areas of responsibility.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
      role: 'Fullstack development',
      year: '2026',
      features: [
        'Admin, manager, and worker roles',
        'Projects, stages, and assigned tasks',
        'Status, priority, assignee, and date filters',
        'Project, stage, and task documents',
        'User activity history',
        'English and Russian interface',
      ],
      demoHref: 'https://construction-app-mauve.vercel.app',
      demoAccess: {
        href: 'https://construction-app-mauve.vercel.app',
        login: 'admin@test.com',
        password: 'DemoAdmin_2026_App_passW',
      },
    },
    {
      slug: '1c-crimea',
      title: '1C Crimea',
      type: 'Business services website',
      status: 'Completed frontend',
      cover: '/projects/1s-project/cover.jpg',
      thumbnail: '/projects/1s-project/cover-mobile.jpg',
      thumbnailSmall: '/projects/1s-project/cover-mobile-480.jpg',
      gallery: [
        { src: '/projects/1s-project/catalog.jpg', caption: 'Catalog of 1C business solutions.' },
        {
          src: '/projects/1s-project/industries.jpg',
          caption: '1C solutions for different industries.',
        },
        {
          src: '/projects/1s-project/catalog-page.jpg',
          caption: 'Catalog page — software selection by business needs.',
        },
        {
          src: '/projects/1s-project/services.jpg',
          caption: '1C implementation and support services.',
        },
      ],
      challenge:
        'Clearly present 1C software sales, implementation, setup, and support, and help businesses quickly choose the right configuration.',
      solution:
        'A responsive multi-page website with a product catalog, industry solutions, service pages, and clear paths to making an enquiry.',
      result:
        '1C products and services are organised into a clear structure that helps visitors choose a solution and request a consultation.',
      stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Responsive layout', 'SEO'],
      role: 'Frontend development',
      year: '2026',
      features: [
        'Filterable 1C product catalog',
        'Industry-specific solution navigation',
        'Service and support presentation',
        'Clear paths to enquiry',
        'Semantic markup and SEO metadata',
        'Architecture prepared for API integration',
      ],
      demoHref: 'https://1s-project-vet.vercel.app/',
      demoAccess: null,
    },
    {
      slug: 'transgaz',
      title: 'TransGaz Service',
      type: 'Automotive service website',
      status: 'Completed website',
      cover: '/projects/ugtransgas/cover.jpg',
      thumbnail: '/projects/ugtransgas/cover-mobile.jpg',
      thumbnailSmall: '/projects/ugtransgas/cover-mobile-480.jpg',
      gallery: [
        {
          src: '/projects/ugtransgas/services.jpg',
          caption: 'Automotive and LPG installation services.',
        },
        {
          src: '/projects/ugtransgas/works.jpg',
          caption: 'Examples of completed LPG installations.',
        },
        { src: '/projects/ugtransgas/pricing.jpg', caption: 'Equipment and installation pricing.' },
        {
          src: '/projects/ugtransgas/request-form.jpg',
          caption: 'Inspection and price estimate request form.',
        },
        {
          src: '/projects/ugtransgas/vehicle-gallery.jpg',
          caption: 'Installation gallery across different vehicles.',
        },
        {
          src: '/projects/ugtransgas/contacts.jpg',
          caption: 'Automotive service contact details.',
        },
        {
          src: '/projects/ugtransgas/cta-footer.jpg',
          caption: 'Closing enquiry and contact section.',
        },
      ],
      challenge:
        'Create a modern website that clearly presents LPG installation services, showcases real work, and helps generate inspection and price estimate requests.',
      solution:
        'A responsive multi-page website with service descriptions, equipment packages, an installation gallery, reviews, pricing, and enquiry forms.',
      result:
        'Services, equipment, completed work, and reviews are combined into a clear journey from discovering the company to booking an inspection or requesting an estimate.',
      stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Responsive layout', 'SEO'],
      role: 'Frontend development',
      year: '2026',
      features: [
        'Service and equipment presentation',
        'Installation gallery by vehicle brand',
        'Package and pricing comparison',
        'Inspection and calculation request forms',
        'Contact details and trust signals',
        'Semantic SEO structure',
      ],
      demoHref: 'https://ugtransgas.vercel.app/',
      demoAccess: null,
    },
  ],
} as const
