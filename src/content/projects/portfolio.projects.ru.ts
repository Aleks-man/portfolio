export const russianProjects = {
  kicker: 'Избранные проекты',
  title: 'Проекты: от корпоративных сайтов до веб-систем.',
  action: 'Все проекты',
  challengeLabel: 'Задача',

  page: {
    kicker: 'Проекты',
    title: 'Выполненные проекты.',
    lead: 'Реальные задачи бизнеса, технические решения и стек технологий.',
    roleLabel: 'Роль',
    yearLabel: 'Год',
    statusLabel: 'Статус',
    resultLabel: 'Результат',
    featuresLabel: 'Ключевые функции',
    demoAction: 'Открыть демо',
    demoAccessLabel: 'Доступ к демо',
    demoAdminAction: 'Открыть админ-панель',
    demoLoginLabel: 'Логин',
    demoPasswordLabel: 'Пароль',
    copyLoginLabel: 'Скопировать логин',
    copyPasswordLabel: 'Скопировать пароль',
    credentialCopiedLabel: 'Скопировано',
    shareAction: 'Поделиться проектом',
    shareCopied: 'Ссылка скопирована',
    shareText: 'Посмотрите проект',
    inquiryTitle: 'Хотите похожий проект для своего бизнеса?',
    inquiryText: 'Расскажите о своей задаче — обсудим подходящий функционал, этапы и сроки.',
    inquiryAction: 'Обсудить похожий проект',
    inquiryMessage:
      'Здравствуйте! Посмотрел ваш проект «{project}» и хочу обсудить похожее решение для своего бизнеса.',
    detailsAction: 'Подробнее о проекте',
    backAction: 'Все проекты',
    projectNavigationLabel: 'Другие проекты',
    previousProjectLabel: 'Предыдущий проект',
    nextProjectLabel: 'Следующий проект',
    galleryLabel: 'Экраны проекта',
    coverImageLabel: 'Обложка проекта',
    openImageLabel: 'Открыть изображение',
    previousImageLabel: 'Предыдущее изображение',
    nextImageLabel: 'Следующее изображение',
    closeImageLabel: 'Закрыть изображение',
  },

  more: {
    kicker: 'Другие работы',
    title: 'Другие проекты и интерфейсы.',
    lead: 'Подборка сайтов и интерфейсных концепций для логистики, ресторанов, медицины, строительства, автосервисов и электронной коммерции.',
    stackLabel: 'React · TypeScript · Адаптивная вёрстка · SEO',
    items: [
      {
        title: 'Тихий сад',
        category: 'Цветочная мастерская',
        image: '/projects/design-projects/quiet-garden.jpg',
      },
      {
        title: 'Nova Trans',
        category: 'Логистика',
        image: '/projects/design-projects/nova-trans.jpg',
      },
      {
        title: 'Mare',
        category: 'Ресторан',
        image: '/projects/design-projects/mare.jpg',
      },
      {
        title: 'TeamHub',
        category: 'Админ-панель',
        image: '/projects/design-projects/teamhub.jpg',
      },
      {
        title: 'Dentalis',
        category: 'Медицина',
        image: '/projects/design-projects/dentalis.jpg',
      },
      {
        title: 'Drive & Go',
        category: 'Аренда автомобилей',
        image: '/projects/design-projects/drive-and-go.jpg',
      },
      {
        title: 'Мясо & Огонь',
        category: 'Ресторан',
        image: '/projects/design-projects/meat-and-fire.jpg',
      },
      {
        title: 'СтройПроект',
        category: 'Строительство',
        image: '/projects/design-projects/stroyproject.jpg',
      },
      {
        title: 'TechNova',
        category: 'Интернет-магазин',
        image: '/projects/design-projects/technova.jpg',
      },
    ],
  },

  items: [
    {
      slug: 'gentlemans-room',
      demoGuide: {
        title: 'Что посмотреть в демо',
        steps: [
          {
            title: 'Пройдите путь клиента',
            text: 'Откройте онлайн-запись, выберите услугу и мастера, затем посмотрите доступное время. Для знакомства с интерфейсом отправлять запись не обязательно.',
          },
          {
            title: 'Откройте кабинет администратора',
            text: 'Используйте демо-доступ ниже, чтобы посмотреть записи и управление расписанием.',
          },
          {
            title: 'Проверьте мобильную версию',
            text: 'Откройте сервис на телефоне и сравните, как устроены выбор услуги, мастера и времени на небольшом экране.',
          },
        ],
      },
      title: "Gentleman's Room",
      type: 'Сервис онлайн-записи для барбершопа',
      status: 'Рабочий MVP',
      cover: '/projects/barbershop/cover.jpg',
      thumbnail: '/projects/barbershop/cover-mobile.jpg',
      thumbnailSmall: '/projects/barbershop/cover-mobile-480.jpg',
      gallery: [
        {
          src: '/projects/barbershop/booking.jpg',
          caption: 'Онлайн-запись — выбор услуги, мастера и времени.',
        },
        {
          src: '/projects/barbershop/admin-dashboard.jpg',
          caption: 'Кабинет администратора — записи и расписание команды.',
        },
        {
          src: '/projects/barbershop/master-dashboard.jpg',
          caption: 'Кабинет мастера — расписание и записи клиентов.',
        },
      ],
      challenge:
        'Объединить презентационный сайт, онлайн-запись и управление расписанием в одном продукте без зависимости от сторонних сервисов бронирования.',
      solution:
        'Fullstack-система с публичными страницами, записью без регистрации, автоматическим расчётом свободного времени, кабинетами администратора и мастера, управлением расписанием и Telegram-уведомлениями.',
      result:
        'Создан единый сервис, в котором клиент выбирает услугу, мастера и время, а команда управляет расписанием и записями через собственную систему.',
      stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma'],
      role: 'Fullstack-разработка',
      year: '2026',
      features: [
        'Онлайн-запись и расчёт свободного времени',
        'Роли администратора и мастера',
        'Управление расписанием и закрытыми периодами',
        'Telegram-уведомления о новых записях',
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
      title: 'Куда.Крым',
      cover: '/projects/kuda-krym/cover.jpg',
      thumbnail: '/projects/kuda-krym/cover-mobile.jpg',
      thumbnailSmall: '/projects/kuda-krym/cover-mobile-480.jpg',
      gallery: [
        {
          src: '/projects/kuda-krym/recommendations.jpg',
          caption: 'Рекомендации пляжей с учётом условий поездки.',
        },
        { src: '/projects/kuda-krym/map.jpg', caption: 'Карта прибрежных локаций.' },
        {
          src: '/projects/kuda-krym/coastal-catalog.jpg',
          caption: 'Прибрежные локации по регионам Крыма.',
        },
        { src: '/projects/kuda-krym/beaches.jpg', caption: 'Каталог пляжей с фильтрами.' },
        {
          src: '/projects/kuda-krym/location.jpg',
          caption: 'Страница локации — погода и состояние моря.',
        },
        {
          src: '/projects/kuda-krym/current-weather.jpg',
          caption: 'Текущая погода и показатели состояния моря.',
        },
        { src: '/projects/kuda-krym/weekly-forecast.jpg', caption: 'Прогноз погоды на семь дней.' },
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
      linkLabel: 'Открыть сайт',
      demoAccess: null,
      type: 'Сервис выбора пляжей и прогноза погоды',
      status: 'Запущен и развивается',
      challenge:
        'Помочь выбрать, куда поехать к морю, без сравнения погоды, волн и маршрутов в нескольких разных сервисах.',
      solution:
        'Разработал веб-сервис, который объединяет погоду, состояние моря и время в дороге. Пользователь выбирает точку выезда, дату и приоритеты, а система сравнивает условия и предлагает подходящие пляжи.',
      result:
        'Запущен самостоятельный сервис с каталогом 50 пляжей, прогнозами на семь дней, картой 36 прибрежных локаций и погодой для 13 внутренних городов и посёлков Крыма. Продолжаю улучшать рекомендации и развивать проект.',
      role: 'Fullstack-разработка и развёртывание',
      features: [
        'Подбор пляжей по погоде, состоянию моря и времени в пути',
        'Почасовой прогноз на семь дней и текущие погодные условия',
        'Температура воды, волны, ветер и УФ-индекс',
        'Интерактивные карты, поиск населённых пунктов и фильтры пляжей',
        'Сравнение погодных моделей и отметки об актуальности данных',
        'Кеширование и сохранённый прогноз при сбоях источника',
        'Адаптивный интерфейс, автоматические тесты и CI/CD',
        'Развёртывание на собственном VPS в Docker',
      ],
    },
    {
      slug: 'projectflow',
      demoGuide: {
        title: 'Что посмотреть в демо',
        steps: [
          {
            title: 'Войдите в рабочее пространство',
            text: 'Используйте демо-доступ ниже и откройте проект: посмотрите этапы, прогресс и участников команды.',
          },
          {
            title: 'Посмотрите задачи команды',
            text: 'Попробуйте фильтры по статусу, приоритету и исполнителю, чтобы найти нужные задачи и увидеть распределение работы.',
          },
          {
            title: 'Изучите документы и историю',
            text: 'Откройте разделы документов и активности: они показывают, как материалы проекта и действия команды собраны в одной системе.',
          },
        ],
      },
      title: 'ProjectFlow',
      type: 'Система управления проектами',
      status: 'Доступно демо',
      cover: '/projects/construction-app/projects.jpg',
      thumbnail: '/projects/construction-app/projects-mobile.jpg',
      thumbnailSmall: '/projects/construction-app/projects-mobile-480.jpg',
      gallery: [
        { src: '/projects/construction-app/login.jpg', caption: 'Вход в рабочее пространство.' },
        {
          src: '/projects/construction-app/team-tasks.jpg',
          caption: 'Задачи команды — статусы, сроки и исполнители.',
        },
        {
          src: '/projects/construction-app/users.jpg',
          caption: 'Управление пользователями и ролями.',
        },
        {
          src: '/projects/construction-app/activity.jpg',
          caption: 'История действий участников проекта.',
        },
        {
          src: '/projects/construction-app/team-documents.jpg',
          caption: 'Документы команды в одном разделе.',
        },
        {
          src: '/projects/construction-app/project-stages.jpg',
          caption: 'Этапы проекта — задачи, документы и фильтры.',
        },
      ],
      challenge:
        'Объединить проекты, команды, этапы, задачи, документы и контроль прогресса в одном рабочем пространстве с разграничением доступа.',
      solution:
        'Fullstack-приложение с аутентификацией на основе JWT, ролевым доступом, управлением задачами, хранением документов и историей действий пользователей.',
      result:
        'Все ключевые процессы собраны в одной системе, где участники видят текущий прогресс, назначенные задачи, сроки и зоны ответственности.',
      stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Prisma'],
      role: 'Fullstack-разработка',
      year: '2026',
      features: [
        'Роли администратора, менеджера и исполнителя',
        'Проекты, этапы и назначенные задачи',
        'Фильтры по статусу, приоритету, исполнителю и срокам',
        'Документы проектов, этапов и задач',
        'История действий пользователей',
        'Русский и английский интерфейс',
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
      title: '1С в Крыму',
      type: 'Сайт услуг для бизнеса',
      status: 'Готовый frontend',
      cover: '/projects/1s-project/cover.jpg',
      thumbnail: '/projects/1s-project/cover-mobile.jpg',
      thumbnailSmall: '/projects/1s-project/cover-mobile-480.jpg',
      gallery: [
        { src: '/projects/1s-project/catalog.jpg', caption: 'Каталог решений 1С для бизнеса.' },
        { src: '/projects/1s-project/industries.jpg', caption: 'Решения 1С для разных отраслей.' },
        {
          src: '/projects/1s-project/catalog-page.jpg',
          caption: 'Страница каталога — выбор программ по задачам.',
        },
        {
          src: '/projects/1s-project/services.jpg',
          caption: 'Услуги внедрения и сопровождения 1С.',
        },
      ],
      challenge:
        'Понятно представить продажу, внедрение, настройку и сопровождение 1С и помочь бизнесу быстро подобрать подходящую конфигурацию.',
      solution:
        'Адаптивный многостраничный сайт с каталогом продуктов, отраслевыми решениями, страницами услуг и понятными сценариями перехода к обращению.',
      result:
        'Продукты и услуги 1С собраны в понятную структуру, которая помогает посетителю выбрать решение и перейти к консультации.',
      stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Адаптивная вёрстка', 'SEO'],
      role: 'Frontend-разработка',
      year: '2026',
      features: [
        'Каталог продуктов 1С с фильтрацией',
        'Навигация по отраслевым решениям',
        'Презентация внедрения и сопровождения',
        'Сценарии перехода к обращению',
        'Семантическая разметка и SEO-метаданные',
        'Архитектура под подключение API',
      ],
      demoHref: 'https://1s-project-vet.vercel.app/',
      demoAccess: null,
    },
    {
      slug: 'transgaz',
      title: 'СТО ТрансГаз',
      type: 'Сайт автомобильного сервиса',
      status: 'Готовый сайт',
      cover: '/projects/ugtransgas/cover.jpg',
      thumbnail: '/projects/ugtransgas/cover-mobile.jpg',
      thumbnailSmall: '/projects/ugtransgas/cover-mobile-480.jpg',
      gallery: [
        {
          src: '/projects/ugtransgas/services.jpg',
          caption: 'Услуги автосервиса и установки ГБО.',
        },
        { src: '/projects/ugtransgas/works.jpg', caption: 'Примеры выполненных установок ГБО.' },
        { src: '/projects/ugtransgas/pricing.jpg', caption: 'Стоимость оборудования и установки.' },
        {
          src: '/projects/ugtransgas/request-form.jpg',
          caption: 'Форма заявки на осмотр и расчёт стоимости.',
        },
        {
          src: '/projects/ugtransgas/vehicle-gallery.jpg',
          caption: 'Галерея установок на разных автомобилях.',
        },
        { src: '/projects/ugtransgas/contacts.jpg', caption: 'Контакты автосервиса.' },
        {
          src: '/projects/ugtransgas/cta-footer.jpg',
          caption: 'Заключительный блок обращения и контактов.',
        },
      ],
      challenge:
        'Создать современный сайт, который понятно представляет услуги по установке ГБО, показывает реальные работы и помогает получать заявки на осмотр и расчёт стоимости.',
      solution:
        'Адаптивный многостраничный сайт с описанием услуг, комплектами оборудования, галереей установок, отзывами, ценами и формами обращения.',
      result:
        'Услуги, оборудование, реальные работы и отзывы объединены в понятный путь от знакомства с компанией до записи на осмотр или запроса расчёта.',
      stack: ['React', 'TypeScript', 'Vite', 'React Router', 'Адаптивная вёрстка', 'SEO'],
      role: 'Frontend-разработка',
      year: '2026',
      features: [
        'Презентация услуг и оборудования',
        'Галерея установок по маркам автомобилей',
        'Сравнение комплектов и стоимости',
        'Формы записи на осмотр и запроса расчёта',
        'Контакты и элементы доверия',
        'Семантическая SEO-структура',
      ],
      demoHref: 'https://ugtransgas.vercel.app/',
      demoAccess: null,
    },
  ],
} as const
