import smartwayLogo from '../assets/img/Smartway.png';
import dsntecLogo   from '../assets/img/Dsntec.jpg';
import wirallLogo   from '../assets/img/Wirall.jpg';
import tagLogo      from '../assets/img/Tag.png';
import hueneiLogo   from '../assets/img/Huenei.jpg';
import macenaLogo   from '../assets/img/Macena.jpg';
import utnLogo      from '../assets/img/UTN.jpg';
import cymImg       from '../assets/img/project2.png';
import avatelImg    from '../assets/img/Avatel.png';
import racoImg      from '../assets/img/Raco.png';
import molinosImg   from '../assets/img/Molinos.png';
import rodeoImg     from '../assets/img/ROdeo.png';
import gecrosImg    from '../assets/img/project-img1.png';
import uncLogo      from '../assets/img/unc.jpg';
import azureLogo    from '../assets/img/azure.jpg';
import udemyLogo    from '../assets/img/udemy.png';

/* ─── Work Experience ─────────────────────────────────────────────────── */
export const experiences = [
  {
    id: 1,
    company: 'Recursos Informáticos SRL',
    client: null,
    period: 'May 2026 – Present',
    duration: '7 months',
    location: 'Córdoba, Argentina',
    role: 'Software Engineer',
    logo: null,
    tech: ['.NET 10', 'C#', 'Angular', 'Oracle', 'REST APIs', 'Docker', 'JWT', 'Serilog', 'Swagger', 'Health Checks'],
    highlights: [
      'Developing enterprise web applications and banking integration services using .NET 10, C#, Angular and Oracle.',
      'Designed and built a Banking Gateway from the ground up, connecting internal systems with multiple banking providers through REST APIs and an adapter-based architecture.',
      'Responsible for application maintenance, evolution and technical support, ensuring stability and continuous improvement of business-critical systems.',
      'Leading and coordinating a development team: task assignment, technical guidance and delivery oversight.',
      'Using AI-assisted development tools such as OpenAI Codex and OpenCode, with custom skills, structured prompts and AI-driven workflows to accelerate delivery.',
      'Implemented JWT authentication, Serilog, Swagger and Health Checks for security, observability and reliability.',
    ],
  },
  {
    id: 2,
    company: 'SmartWay Studio',
    client: 'Avatel',
    period: 'May 2023 – Mar 2026',
    duration: '2 years 11 months',
    location: 'Remote',
    role: 'Full Stack Developer',
    logo: smartwayLogo,
    tech: ['.NET Core', 'C#', 'Vue.js', 'Docker', 'Oracle', 'Redis', 'Hangfire', 'RabbitMQ', 'Elasticsearch', 'Kong Gateway'],
    highlights: [
      'Developed and maintained a web application focused on telecommunication services using .NET Core and Vue.js in a fully dockerized environment.',
      'Implemented scalable architectures and high-performance REST APIs with C#.',
      'Integrated RabbitMQ messaging and Hangfire background jobs, improving system performance.',
      'Used Redis caching to enhance response times across critical flows.',
      'Monitoring and observability with Elasticsearch to detect bottlenecks and ensure system stability.',
      'Worked in agile environments using Scrum/Kanban with cross-functional teams.',
      'Maintained and optimized large-scale telecom operations: number porting, billing cycles and integrations for Avatel.',
    ],
  },
  {
    id: 3,
    company: 'Empact IT',
    client: 'DsnTec',
    period: 'Sept 2022 – May 2023',
    duration: '9 months',
    location: 'Córdoba, Argentina',
    role: 'Full Stack Developer',
    logo: dsntecLogo,
    tech: ['.NET Core', 'ASP.NET', 'C#', 'Flutter', 'SQL Server', 'Git'],
    highlights: [
      'Participated in the development of enterprise solutions using .NET Core and ASP.NET for internal process management.',
      'Designed and implemented secure, scalable REST APIs with C#, integrating external services.',
      'Developed dynamic and responsive web interfaces with a strong focus on user experience.',
      'Worked with SQL databases, optimizing queries and data structures.',
      'Developed a cross-platform mobile app from scratch with Flutter.',
      'Applied Git version control and Scrum best practices.',
    ],
  },
  {
    id: 4,
    company: 'Freelance Developer',
    client: null,
    period: 'Jun 2021 – May 2023',
    duration: '2 years',
    location: 'Remote',
    role: 'Independent Developer',
    logo: null,
    tech: ['.NET Core', 'Angular', 'React.js', 'Microsoft Azure', 'SQL Server', 'REST APIs'],
    highlights: [
      'Delivered custom software solutions for various clients, covering analysis, planning and full project execution.',
      'Developed full-stack web applications using .NET Core, Angular and React.js, tailored to business needs.',
      'Designed scalable architectures and maintained production systems.',
      'Integrated cloud services using Microsoft Azure and managed deployments.',
      'Handled SQL databases and optimized performance in existing applications.',
      'Worked independently with a strong focus on delivering value and meeting deadlines.',
    ],
  },
  {
    id: 5,
    company: 'Wirall',
    client: 'Raco',
    period: 'Feb 2022 – Sept 2022',
    duration: '8 months',
    location: 'Córdoba, Argentina',
    role: 'Full Stack Developer',
    logo: wirallLogo,
    tech: ['.NET Core 5', 'Angular 10', 'MySQL', 'Docker', 'Grafana', 'REST APIs'],
    highlights: [
      'Designed and developed new features for an alarm system, improving user experience and operational efficiency.',
      'Implemented modern interfaces and backend functionality using .NET Core and frontend technologies.',
      'Integrated external services and handled real-time event processing.',
      'Optimized SQL queries and improved overall system performance.',
      'Used Grafana to track system health and collaborated in agile Kanban teams.',
      'Led a full Java-to-.NET migration for the IoT fleet platform and modernized the Angular frontend.',
    ],
  },
  {
    id: 6,
    company: 'TAG Latam',
    client: null,
    period: 'Aug 2021 – Feb 2022',
    duration: '7 months',
    location: 'Córdoba, Argentina',
    role: 'Full Stack Developer',
    logo: tagLogo,
    tech: ['.NET Core', 'C#', 'Razor', 'SQL Server', 'PostgreSQL', 'Jenkins'],
    highlights: [
      'Developed new features and maintained a real estate management system using .NET Core and C#.',
      'Designed and improved user interface screens for web applications.',
      'Implemented continuous integration pipelines using Jenkins.',
      'Optimized database queries and backend processes.',
      'Worked in Scrum teams with iterative deliveries, focused on clean, maintainable and scalable code.',
    ],
  },
  {
    id: 7,
    company: 'Huenei IT Services',
    client: null,
    period: 'Jan 2021 – Aug 2021',
    duration: '8 months',
    location: 'Córdoba, Argentina',
    role: 'Full Stack Developer',
    logo: hueneiLogo,
    tech: ['C#', '.NET Framework', 'SQL Server', 'Stored Procedures', 'ASP.NET Web API'],
    highlights: [
      'Developed and maintained enterprise applications using C# and .NET.',
      'Designed and implemented advanced SQL Server queries and optimized Stored Procedures.',
      'Created APIs and backend services focused on system integration.',
      'Participated in requirements analysis and technical solution design.',
      'Collaborated in cross-functional Scrum teams.',
    ],
  },
  {
    id: 8,
    company: 'Macena.',
    client: null,
    period: 'Nov 2020 – Jan 2021',
    duration: '3 months',
    location: 'Provincia de Córdoba, Argentina',
    role: 'Full Stack Engineer',
    logo: macenaLogo,
    tech: ['C#', '.NET', 'Entity Framework', 'SQL Server', 'Git', 'Agile'],
    highlights: [
      'Worked across multiple technical roles, starting as a Business Intelligence Developer and transitioning into Full Stack development.',
      'Developed C#/.NET internal applications and APIs.',
      'Built reports and ETL processes for data analysis.',
      'Worked with Entity Framework and SQL databases, optimizing structures and queries.',
      'Improved performance and stability of existing systems using Git and agile practices.',
    ],
  },
  {
    id: 9,
    company: 'Macena.',
    client: null,
    period: 'Dec 2019 – Jan 2021',
    duration: '1 year 2 months',
    location: 'Provincia de Córdoba, Argentina',
    role: 'C# Developer',
    logo: macenaLogo,
    tech: ['C#', '.NET', 'REST', 'SQL Server', 'Agile'],
    highlights: [
      'Developed and maintained backend services and enterprise components with C# and .NET.',
      'Collaborated on REST API integration, database design and agile delivery.',
    ],
  },
  {
    id: 10,
    company: 'Macena.',
    client: null,
    period: 'Oct 2018 – Jan 2021',
    duration: '2 years 4 months',
    location: 'Provincia de Córdoba, Argentina',
    role: 'Business Intelligence Developer',
    logo: macenaLogo,
    tech: ['SQL Server', 'ETL', 'Pentaho', 'Saiku', 'ASP.NET Web API', 'Agile'],
    highlights: [
      'Built data warehouses, ETL processes and reports for business intelligence.',
      'Developed interactive dashboards enabling data-driven decisions.',
      'Worked with SQL Server, ASP.NET Web API and agile teams.',
    ],
  },
];

/* ─── Tech Stack ──────────────────────────────────────────────────────── */
export const techStack = [
  {
    category: 'Backend',
    color: 'blue',
    items: ['C#', '.NET 10', '.NET Core', 'ASP.NET Core', 'REST APIs', 'Microservices', 'Entity Framework'],
  },
  {
    category: 'Frontend',
    color: 'cyan',
    items: ['Angular', 'Vue.js', 'React.js', 'Razor', 'Flutter'],
  },
  {
    category: 'Databases',
    color: 'emerald',
    items: ['SQL Server', 'Oracle', 'PostgreSQL', 'MySQL', 'Redis', 'ETL'],
  },
  {
    category: 'DevOps & CI/CD',
    color: 'violet',
    items: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'GitFlow', 'Git'],
  },
  {
    category: 'Cloud & AI',
    color: 'amber',
    items: ['Microsoft Azure', 'Azure AI', 'OpenAI Codex', 'OpenCode', 'Serilog', 'Health Checks'],
  },
  {
    category: 'Tools & Messaging',
    color: 'rose',
    items: ['RabbitMQ', 'Hangfire', 'Elasticsearch', 'Grafana', 'Kong Gateway', 'Swagger', 'JWT'],
  },
];

export const skillLevels = [
  { label: '.NET / C#', value: 95 },
  { label: 'REST APIs & integrations', value: 92 },
  { label: 'SQL / Oracle / Data', value: 88 },
  { label: 'Angular / Vue / React', value: 78 },
  { label: 'Docker / CI-CD', value: 82 },
  { label: 'Microsoft Azure', value: 74 },
];

/* ─── Projects ────────────────────────────────────────────────────────── */
export const projects = [
  {
    id: 1,
    title: 'Avatel – Telecom Enterprise Platform',
    company: 'SMARTWAY · Avatel',
    category: 'Enterprise',
    image: avatelImg,
    description:
      'Large-scale telecom operations platform handling number porting, portability processes, billing cycles, and system integrations for a major Spanish telecom operator.',
    tech: ['.NET 6', 'Vue.js 2', 'Oracle', 'Redis', 'RabbitMQ', 'Elasticsearch', 'Docker'],
  },
  {
    id: 2,
    title: 'Raco – IoT Fleet Management Platform',
    company: 'WIRALL · Raco',
    category: 'IoT',
    image: racoImg,
    description:
      'Enterprise IoT platform for fleet and asset management. Migrated from Java to .NET Core 5 and modernized the Angular frontend while containerizing all services for better scalability.',
    tech: ['.NET Core 5', 'Angular 10', 'MySQL', 'Docker'],
  },
  {
    id: 3,
    title: 'Molinos – Agribusiness Data System',
    company: 'Molinos S.A',
    category: 'Data',
    image: molinosImg,
    description:
      'Enterprise data management system for agricultural operations, handling large volumes of transactional data, reporting workflows and integration with legacy ERP systems.',
    tech: ['ASP.NET', 'SQL Server', 'ETL', 'Pentaho'],
  },
  {
    id: 4,
    title: 'Rodeo – Management Platform',
    company: 'Rodeo Houston',
    category: 'Enterprise',
    image: rodeoImg,
    description:
      'Business management web platform with custom reporting, user management and a multi-module architecture, built with a .NET Core backend and a fully responsive frontend.',
    tech: ['.NET Core', 'Vue.js', 'SQL Server', 'REST API'],
  },
  {
    id: 5,
    title: 'Cym – Internal Management',
    company: 'Internal Project',
    category: 'Internal',
    image: cymImg,
    description:
      'Internal management tool with reporting, user administration and role-based screens, built with .NET Core, Vue.js and SQL Server.',
    tech: ['.NET Core', 'Vue.js', 'SQL Server', 'REST API'],
  },
  {
    id: 6,
    title: 'Gecros – Business Operations',
    company: 'Macena S.A.',
    category: 'Internal',
    image: gecrosImg,
    description:
      'Business operations system developed for Macena S.A., integrating transactional data, reporting processes and internal workflows on a .NET Core stack.',
    tech: ['.NET Core', 'Vue.js', 'SQL Server', 'ETL'],
  },
];

/* ─── Services / Impact ───────────────────────────────────────────────── */
export const services = [
  {
    icon: 'bolt',
    title: 'Process Automation',
    description:
      'Designed and implemented automated batch processing pipelines reducing manual intervention by over 80% in critical telecom billing and porting workflows. Leveraged Hangfire, RabbitMQ, and custom schedulers to orchestrate complex multi-step jobs.',
    tags: ['Hangfire', 'RabbitMQ', 'Batch Processing', 'Workflow Automation'],
  },
  {
    icon: 'chart',
    title: 'Performance Optimization',
    description:
      'Identified and resolved critical bottlenecks across SQL Server and Oracle databases, reducing query response times significantly. Implemented caching layers with Redis and optimized microservice communication patterns to improve overall system throughput.',
    tags: ['SQL Tuning', 'Redis Caching', 'Oracle', 'Profiling'],
  },
  {
    icon: 'code',
    title: 'Legacy System Migrations',
    description:
      'Led full Java-to-.NET migration for an IoT fleet management platform, modernizing architecture and improving maintainability. Also migrated a VB.NET monolith to .NET Core, reducing deployment complexity and enabling CI/CD adoption.',
    tags: ['.NET Migration', 'Refactoring', 'Docker', 'CI/CD'],
  },
  {
    icon: 'network',
    title: 'Microservices & Integrations',
    description:
      'Designed and maintained event-driven microservices architectures for large-scale telecom systems. Built reliable REST and messaging integrations using RabbitMQ, Elasticsearch, and Kong API Gateway.',
    tags: ['Microservices', 'Kong Gateway', 'Elasticsearch', 'REST APIs'],
  },
  {
    icon: 'database',
    title: 'Business Intelligence & ETL',
    description:
      'Built enterprise data warehouses and end-to-end ETL pipelines with Pentaho, enabling BI dashboards and data-driven reporting for agribusiness and logistics clients. Transformed raw transactional data into actionable insights.',
    tags: ['ETL', 'Pentaho', 'Data Warehouse', 'BI Dashboards'],
  },
  {
    icon: 'gear',
    title: 'DevOps & CI/CD Automation',
    description:
      'Containerized services with Docker and Kubernetes, reducing environment inconsistencies and deployment friction. Set up Jenkins and GitHub Actions pipelines that cut manual deployment effort and improved release confidence.',
    tags: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions'],
  },
];

/* ─── FAQ ─────────────────────────────────────────────────────────────── */
export const faqs = [
  {
    question: 'What kind of work do I do?',
    answer:
      'I design and build enterprise web applications, REST APIs and integration services, mainly with .NET/C#, Angular or Vue.js, SQL databases and Docker. I also lead technical delivery and coordinate development teams.',
  },
  {
    question: 'How much experience do I have?',
    answer:
      'My professional journey started in 2018 as a Business Intelligence Developer. Since then I have worked across BI, full stack development, migrations, microservices, cloud integrations and technical leadership for more than eight years.',
  },
  {
    question: 'Can I work remotely?',
    answer:
      'Yes. I am based in Córdoba, Argentina, and have worked remotely for teams in Argentina and Spain. I am open to remote positions worldwide and to hybrid arrangements in Córdoba.',
  },
  {
    question: 'Which tools do I use every day?',
    answer:
      'C#, .NET 10/.NET Core, Angular, Vue.js, SQL Server, Oracle, Docker, RabbitMQ, Hangfire, Redis, Jenkins, Git and Swagger, plus AI-assisted workflows with OpenAI Codex and OpenCode.',
  },
  {
    question: 'Do I work with agile teams?',
    answer:
      'Yes. I have worked in Scrum and Kanban teams with cross-functional stakeholders, participating in requirements analysis, estimations, iterative deliveries and technical design discussions.',
  },
];

/* ─── Education & Certifications ──────────────────────────────────────── */
export const certifications = [
  {
    title: 'Systems Engineer',
    institution: 'Universidad Tecnológica Nacional (UTN)',
    year: '2021',
    logo: utnLogo,
    status: 'completed',
  },
  {
    title: 'Azure AI-200 Certification',
    institution: 'Microsoft Azure',
    year: '2025',
    logo: azureLogo,
    status: 'in-progress',
  },
  {
    title: 'DevOps: Docker, Kubernetes, Jenkins & GitFlow CI/CD',
    institution: 'Online Certification',
    year: '2023',
    logo: udemyLogo,
    status: 'completed',
  },
  {
    title: 'English – Level 5',
    institution: 'Universidad Nacional de Córdoba (UNC)',
    year: '2024',
    logo: uncLogo,
    status: 'in-progress',
  },
];

export const socialLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/francisco-villagra' },
  { label: 'GitHub', href: 'https://github.com/franvillagra' },
];

export const cvUrl = 'https://drive.google.com/file/d/1F3TiJ5I-bm0hdzUBa8JxzQ8n-W6SMeBc/view?usp=drive_link';
export const email = 'fran96villagra@gmail.com';
export const whatsapp = 'https://wa.me/543512093371';
