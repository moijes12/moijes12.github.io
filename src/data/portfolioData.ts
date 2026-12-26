/**
 * Centralized source of truth for Alexander Dsouza's portfolio.
 * Reconciled from the attached resume and live public GitHub repositories.
 */

export type SkillCategoryId =
  | 'backend'
  | 'frontend'
  | 'data-cloud'
  | 'infra-devops'
  | 'observability'
  | 'core-expertise'
  | 'ai-ml';

export type QuestCategory = 'All' | 'Data & Cloud' | 'Open Source' | 'Full-Stack' | 'Systems';

export type ZoneId = 'spawn' | 'skills' | 'quests' | 'campaign' | 'comms';

export interface ProfileLink {
  id: 'linkedin' | 'github' | 'medium';
  label: string;
  handle: string;
  url: string;
}

export interface ProfileData {
  name: string;
  handle: string;
  roleClass: string;
  headline: string;
  summary: string;
  atsSummary: string;
  location: string;
  openToRoles: string[];
  targetMarkets: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  resumePdfUrl: string;
  avatarUrl: string;
  avatarAlt: string;
  heroGraphicUrl: string;
  canonicalUrl: string;
  links: ProfileLink[];
  quickStats: {
    id: string;
    label: string;
    value: string;
    detail: string;
  }[];
  education: {
    degree: string;
    institution: string;
  };
  zones: {
    id: ZoneId;
    key: string;
    code: string;
    rpgLabel: string;
    atsLabel: string;
    xp: number;
  }[];
}

export interface SkillItem {
  name: string;
  /** Optional short token used to cross-match quests and campaign roles. */
  note?: string;
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  rpgSlot: string;
  description: string;
  skills: SkillItem[];
}

export interface QuestPR {
  repo: 'mozilla/treeherder' | 'mozilla/perfcompare';
  number: number;
  title: string;
  date: string;
  url: string;
}

export interface ArchitectureStage {
  label: string;
  detail: string;
}

export interface Quest {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<QuestCategory, 'All'>;
  status: 'Active' | 'Completed' | 'Ongoing';
  rank: 'S-RANK' | 'A-RANK' | 'B-RANK';
  year: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  architectureNote?: string;
  architectureFlow?: ArchitectureStage[];
  skills: string[];
  links: {
    label: string;
    url: string;
    kind: 'repo' | 'live' | 'article' | 'prs';
  }[];
  featuredPRs?: QuestPR[];
}

export interface SubRole {
  company: string;
  title: string;
  highlights: string[];
  skills: string[];
  articleUrl?: string;
}

export interface CampaignRole {
  id: string;
  code: string;
  company: string;
  role: string;
  period: string;
  location: string;
  promotionTrack?: string[];
  summary: string;
  highlights: string[];
  architectureNotes: string[];
  skills: string[];
  subRoles?: SubRole[];
}

export interface Achievement {
  id: string;
  badge: string;
  title: string;
  detail: string;
  metric: string;
}

export interface PortfolioData {
  profile: ProfileData;
  skillCategories: SkillCategory[];
  quests: Quest[];
  campaign: CampaignRole[];
  achievements: Achievement[];
  seo: {
    lastUpdated: string;
    auditNotes: string[];
  };
}

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Alexander Dsouza',
    handle: 'moijes12',
    roleClass: 'Principal Engineer',
    headline: '15+ years building distributed systems, Python platforms, DevOps automation, and AI-first engineering.',
    summary:
      'Principal Engineer specializing in Python, distributed systems, DevOps, and AI-first workflows. Promoted twice over 7.5 years at Jeavio, leading SDN/WiFi telemetry platforms for IBM SevOne NMS and enterprise full-stack architecture. Recognized Top External Contributor to Mozilla CI.',
    atsSummary:
      'Principal Engineer with 15+ years building and scaling software systems, specializing in Python and DevOps. Proven track record architecting distributed systems and leading cross-functional teams. AI-first engineer skilled in prompt engineering and LLM integration. Recognized Top External Contributor to Mozilla CI. Open to Senior/Staff/Principal, Technical Lead, Full-Stack (Python + React/TypeScript), Backend/Platform, and Data Engineering roles across India and remote global markets (Bay Area / Europe).',
    location: 'Pune, India',
    openToRoles: [
      'Senior / Staff / Principal Engineer',
      'Technical Lead',
      'Full-Stack (Python + React/TS)',
      'Backend / Platform',
      'Data Engineering',
    ],
    targetMarkets: 'India & Remote Global (Bay Area / Europe)',
    phone: '+91-7722043357',
    phoneHref: 'tel:+917722043357',
    email: 'dsouza.alexander@gmail.com',
    emailHref: 'mailto:dsouza.alexander@gmail.com',
    resumePdfUrl: '/resume.pdf',
    avatarUrl: '/images/profile_pic.jpg',
    avatarAlt: 'Portrait of Alexander Dsouza, Principal Engineer',
    heroGraphicUrl: '/images/hero-telemetry.jpg',
    canonicalUrl: 'https://moijes12.github.io/',
    links: [
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/alexander-d-souza',
        url: 'https://www.linkedin.com/in/alexander-d-souza',
      },
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/moijes12',
        url: 'https://github.com/moijes12',
      },
      {
        id: 'medium',
        label: 'Medium',
        handle: 'medium.com/@moijes12',
        url: 'https://medium.com/@moijes12',
      },
    ],
    quickStats: [
      {
        id: 'experience',
        label: 'Experience',
        value: '15+ yrs',
        detail: 'Feb 2008 – Present',
      },
      {
        id: 'mozilla-prs',
        label: 'Mozilla PRs',
        value: '29 merged',
        detail: '19 Treeherder · 10 PerfCompare',
      },
      {
        id: 'issues',
        label: 'Legacy Issues',
        value: '21+ closed',
        detail: 'Mozilla Treeherder backlog',
      },
      {
        id: 'promotions',
        label: 'Jeavio Growth',
        value: '2x promo',
        detail: 'Sr QA → Sr SWE → Principal',
      },
    ],
    education: {
      degree: 'Bachelor of Engineering, Information Technology',
      institution: 'Mumbai University (FCRIT)',
    },
    zones: [
      { id: 'spawn', key: '1', code: 'Z-01', rpgLabel: 'Spawn Point', atsLabel: 'Summary', xp: 150 },
      { id: 'skills', key: '2', code: 'Z-02', rpgLabel: 'Skill Tree', atsLabel: 'Skills', xp: 200 },
      { id: 'quests', key: '3', code: 'Z-03', rpgLabel: 'Quest Log', atsLabel: 'Projects & OSS', xp: 250 },
      { id: 'campaign', key: '4', code: 'Z-04', rpgLabel: 'Campaign', atsLabel: 'Experience', xp: 250 },
      { id: 'comms', key: '5', code: 'Z-05', rpgLabel: 'Comms Beacon', atsLabel: 'Contact', xp: 150 },
    ],
  },

  skillCategories: [
    {
      id: 'backend',
      label: 'Backend',
      rpgSlot: 'PRIMARY WEAPON',
      description: 'High-throughput services, collectors, async APIs, and systems tooling.',
      skills: [
        { name: 'Python', note: '15+ yrs core runtime, async & collectors' },
        { name: 'Django', note: 'Treeherder backend & web services' },
        { name: 'FastAPI', note: 'Typed async REST services' },
        { name: 'Django REST Framework (DRF)', note: 'Enterprise API architecture' },
        { name: 'Pydantic', note: 'Strict payload & telemetry validation' },
        { name: 'Golang', note: 'SDN/WiFi collector rewrite & CLI tools' },
        { name: 'Rust', note: 'Systems programming & data CLI utilities' },
        { name: 'Node.js', note: 'Full-stack runtime & tooling' },
        { name: 'SQL', note: 'Relational modeling & query tuning' },
      ],
    },
    {
      id: 'frontend',
      label: 'Frontend',
      rpgSlot: 'INTERFACE DECK',
      description: 'Type-safe React applications, dashboards, and interactive maps.',
      skills: [
        { name: 'React', note: 'PerfCompare & full-stack apps' },
        { name: 'Redux', note: 'State management in PerfCompare' },
        { name: 'React Router', note: 'Client routing & view workflows' },
        { name: 'Vite', note: 'Fast modern build toolchain' },
        { name: 'Material UI (MUI)', note: 'Component systems & theme work' },
        { name: 'TypeScript', note: 'End-to-end type safety' },
        { name: 'Streamlit', note: 'Live geospatial data dashboards' },
        { name: 'PyDeck', note: 'WebGL geospatial flight/sensor maps' },
      ],
    },
    {
      id: 'data-cloud',
      label: 'Data Engineering & Cloud',
      rpgSlot: 'DATA PIPELINE',
      description: 'Event-driven ingestion, geospatial joins, warehousing, and GCP/SQL storage.',
      skills: [
        { name: 'Apache Beam', note: 'Streaming pipeline prototyping' },
        { name: 'Cloud Dataflow', note: 'Managed Beam execution on GCP' },
        { name: 'GCP Pub/Sub', note: 'Decoupled event streams' },
        { name: 'BigQuery GIS', note: 'Partitioned geospatial analytics' },
        { name: 'Cloud Run', note: 'Hourly serverless job execution' },
        { name: 'Cloud Storage', note: 'Raw snapshots & staging objects' },
        { name: 'PostgreSQL', note: 'Indexing, query optimization & scaling' },
        { name: 'AlloyDB', note: 'Managed PostgreSQL-compatible cloud DB' },
        { name: 'DuckDB', note: 'Parquet profiling & local OLAP' },
      ],
    },
    {
      id: 'infra-devops',
      label: 'Infrastructure & DevOps',
      rpgSlot: 'DEPLOYMENT RIG',
      description: 'Multi-repo CI/CD, containerization, IaC installers, and cloud delivery.',
      skills: [
        { name: 'Kubernetes (k3s/GKE)', note: 'Container orchestration' },
        { name: 'Docker', note: 'Collector & full-stack packaging' },
        { name: 'AWS', note: 'SOC 2 production upgrades & cloud' },
        { name: 'Ansible', note: 'End-to-end collector installation playbooks' },
        { name: 'Helm', note: 'Kubernetes release charts' },
        { name: 'CI/CD (GitHub Actions, GitLab)', note: 'Multi-repo pipelines & migrations' },
      ],
    },
    {
      id: 'observability',
      label: 'Observability',
      rpgSlot: 'TELEMETRY ARRAY',
      description: 'Metrics, logs, distributed tracing, cloud monitoring, and security checks.',
      skills: [
        { name: 'Prometheus', note: 'Metrics scraping & alerting' },
        { name: 'Grafana', note: 'Operational dashboards' },
        { name: 'Jaeger', note: 'Distributed request tracing' },
        { name: 'Loki', note: 'Centralized log aggregation' },
        { name: 'OpenTelemetry', note: 'Vendor-neutral instrumentation' },
        { name: 'Google Cloud Monitoring', note: 'GCP job & pipeline visibility' },
        { name: 'New Relic', note: 'APM & performance monitoring' },
        { name: 'Snyk', note: 'Dependency & vulnerability scanning' },
      ],
    },
    {
      id: 'core-expertise',
      label: 'Core Expertise',
      rpgSlot: 'PASSIVE TRAITS',
      description: 'Architectural foundations across telecom, networking, and enterprise SaaS.',
      skills: [
        { name: 'Microservices', note: 'Service decomposition & contracts' },
        { name: 'SDN', note: 'IBM SevOne NMS & Versa SD-WAN' },
        { name: 'Distributed Systems', note: 'High-throughput telemetry & queues' },
        { name: 'API Design (Protobuf/JSON)', note: 'Schemas, SerDe & OpenAPI' },
        { name: 'Message Queues (RabbitMQ)', note: 'Mozilla Pulse & async task routing' },
        { name: 'SOC 2 Compliance', note: 'AWS enterprise security upgrade' },
      ],
    },
    {
      id: 'ai-ml',
      label: 'AI/ML',
      rpgSlot: 'NEURAL MODULE',
      description: 'AI-first engineering workflows, LLM integration, and ML fundamentals.',
      skills: [
        { name: 'Prompt Engineering', note: 'Structured specs & verification loops' },
        { name: 'LLM Integration', note: 'Practical AI-enabled developer tools' },
        {
          name: 'Daily GenAI-Assisted Development (Cursor, Aider, Jules, Copilot)',
          note: 'Agentic prototyping & review',
        },
        { name: 'Machine Learning Fundamentals', note: 'AWS AI/ML Scholar Challenge 2026' },
      ],
    },
  ],

  quests: [
    {
      id: 'flight-aqi-spatial-join',
      code: 'QST-01',
      title: 'Flight & Air-Quality Spatial Join',
      subtitle: 'Live GCP geospatial pipeline pairing Pune Airport arrivals with PM2.5 stations',
      category: 'Data & Cloud',
      status: 'Active',
      rank: 'S-RANK',
      year: '2026',
      summary:
        'End-to-end GCP geospatial pipeline tracking arrivals at Pune Airport (PNQ / VAPO), validating AirLabs flight telemetry and OpenAQ v3 PM2.5 sensors with Pydantic, publishing to Pub/Sub, joining within a 25 km haversine radius, loading BigQuery, and mapping live matches in Streamlit + PyDeck.',
      problem:
        'Correlating live inbound flight telemetry with ground air-quality sensors requires reconciling mismatched API schemas, handling rate limits/retries, persisting geography columns efficiently, and avoiding idle streaming compute costs.',
      solution:
        'Built an async Python 3.12 (uv workspace) worker triggered hourly by Cloud Scheduler on Cloud Run Jobs. Parallel asyncio.TaskGroup ingestion fetches AirLabs & OpenAQ v3 readings using Secret Manager keys, publishes JSON models to Pub/Sub, runs a tested geo_spatial_joiner haversine matcher (max 3 sensors within 25 km), and writes WKT POINT geography rows into a date-partitioned, clustered BigQuery table.',
      impact: [
        'Live Streamlit Community Cloud dashboard querying the last 7 days via geo_analytics.v_flight_aqi_spatial_join with 60s auto-refresh.',
        'Infrastructure provisioned with Terraform (infra/terraform), BigQuery DDL in infra/schema.sql, Cloud Build CD (cloudbuild.yaml), and GitHub Actions CI (ci.yml running Ruff + pytest).',
        'Decoupled reusable workspace package packages/geo_spatial_joiner with dedicated unit tests.',
      ],
      architectureNote:
        'Architecture Evolution (reconciled with live repo): Originally prototyped with Apache Beam streaming on Cloud Dataflow (5-minute tumbling windows). On Nov 12–16, 2026, intentionally simplified to an hourly Cloud Scheduler → Cloud Run Job (flight-aqi-worker) with cloudbuild.yaml deployment to eliminate idle streaming costs while preserving Pub/Sub, BigQuery GIS, and Streamlit.',
      architectureFlow: [
        { label: 'Cloud Scheduler', detail: 'Hourly trigger' },
        { label: 'Cloud Run Job', detail: 'Async Python 3.12 + Pydantic' },
        { label: 'AirLabs + OpenAQ', detail: 'PNQ bbox · 25 km PM2.5' },
        { label: 'GCP Pub/Sub', detail: 'flights & air-quality topics' },
        { label: 'BigQuery GIS', detail: 'Partitioned fct table + view' },
        { label: 'Streamlit + PyDeck', detail: 'Live 7-day flight/AQI map' },
      ],
      skills: [
        'Python',
        'Pydantic',
        'GCP Pub/Sub',
        'BigQuery GIS',
        'Cloud Run',
        'Apache Beam',
        'Cloud Dataflow',
        'Streamlit',
        'PyDeck',
        'Docker',
        'CI/CD (GitHub Actions, GitLab)',
        'SQL',
      ],
      links: [
        {
          label: 'Live Dashboard',
          url: 'https://flight-aqi-spatial-join.streamlit.app/',
          kind: 'live',
        },
        {
          label: 'GitHub Repo',
          url: 'https://github.com/moijes12/flight-aqi-spatial-join',
          kind: 'repo',
        },
      ],
    },
    {
      id: 'mozilla-ci',
      code: 'QST-02',
      title: 'Mozilla CI: Treeherder & PerfCompare',
      subtitle: 'Top external contributor · 29 verified merged PRs (2015–2026)',
      category: 'Open Source',
      status: 'Ongoing',
      rank: 'S-RANK',
      year: '2015 · 2025–2026',
      summary:
        'Recognized Top External Contributor to Mozilla CI and featured on planet.mozilla.org throughout 2026. Merged 19 PRs into mozilla/treeherder (Django, RabbitMQ Pulse, PyGithub, PostgreSQL indexing, OpenAPI schema fixes) and 10 PRs into mozilla/perfcompare (React, TypeScript, Redux, React Router, MUI).',
      problem:
        'Mozilla’s high-volume CI dashboards process continuous Firefox push and benchmark jobs while maintaining decade-old APIs, RabbitMQ Pulse consumers, and evolving dark/light theme accessibility.',
      solution:
        'Shipped targeted backend fixes (API schema 500s, repository composite index, null-signature guards, PyGithub migrations, 100% worker/services test coverage) alongside frontend UX improvements (Lando try-push status clarity, partial/full hash auto-select, theme-aware tags, breadcrumb alignment).',
      impact: [
        '29 merged PRs verified live on GitHub (19 in Treeherder, 10 in PerfCompare) — surpassing the resume’s 11+ milestone.',
        '21+ legacy Treeherder issues resolved across API docs, Pulse ingestion, and test suites.',
        'Featured on planet.mozilla.org throughout 2026 for sustained Treeherder & PerfCompare engineering.',
      ],
      skills: [
        'Python',
        'Django',
        'React',
        'Redux',
        'React Router',
        'TypeScript',
        'Material UI (MUI)',
        'Message Queues (RabbitMQ)',
        'PostgreSQL',
        'CI/CD (GitHub Actions, GitLab)',
        'API Design (Protobuf/JSON)',
      ],
      links: [
        {
          label: 'Treeherder PRs (19)',
          url: 'https://github.com/mozilla/treeherder/pulls?q=is%3Apr+author%3Amoijes12+is%3Amerged',
          kind: 'prs',
        },
        {
          label: 'PerfCompare PRs (10)',
          url: 'https://github.com/mozilla/perfcompare/pulls?q=is%3Apr+author%3Amoijes12+is%3Amerged',
          kind: 'prs',
        },
      ],
      featuredPRs: [
        {
          repo: 'mozilla/perfcompare',
          number: 1103,
          title: 'Show Lando try-push status instead of a blank-revision error',
          date: '2026-10-21',
          url: 'https://github.com/mozilla/perfcompare/pull/1103',
        },
        {
          repo: 'mozilla/treeherder',
          number: 9860,
          title: 'Add comprehensive test coverage for stats publication worker',
          date: '2026-09-15',
          url: 'https://github.com/mozilla/treeherder/pull/9860',
        },
        {
          repo: 'mozilla/treeherder',
          number: 9816,
          title: 'Migrate get_all_commits to PyGithub',
          date: '2026-09-03',
          url: 'https://github.com/mozilla/treeherder/pull/9816',
        },
        {
          repo: 'mozilla/perfcompare',
          number: 1066,
          title: 'Auto-select for partial or full hash matches',
          date: '2026-07-22',
          url: 'https://github.com/mozilla/perfcompare/pull/1066',
        },
        {
          repo: 'mozilla/treeherder',
          number: 9148,
          title: 'Fix API schema generation and 500 error on docs page',
          date: '2026-01-26',
          url: 'https://github.com/mozilla/treeherder/pull/9148',
        },
        {
          repo: 'mozilla/treeherder',
          number: 9070,
          title: 'Add index on Repository (url, active_status)',
          date: '2025-12-01',
          url: 'https://github.com/mozilla/treeherder/pull/9070',
        },
      ],
    },
    {
      id: 'neighborhood-library-service',
      code: 'QST-03',
      title: 'Neighborhood Library Service',
      subtitle: 'Decoupled DRF + React 19 (Vite, TypeScript, MUI) community lending platform',
      category: 'Full-Stack',
      status: 'Completed',
      rank: 'A-RANK',
      year: '2026',
      summary:
        'Dockerized full-stack application for managing community book inventory, atomic borrow/return transactions, JWT authentication, and live overdue fine calculation ($1/day).',
      problem:
        'Wanted a clean, reproducible full-stack reference showcasing decoupled API architecture, strict formatting/linting hooks, and zero-friction local onboarding.',
      solution:
        'Built Django REST Framework backend (books, borrowings, member apps with Ruff pre-commit checks) paired with a React 19 + Vite + TypeScript + Material UI / Toolpad Core frontend using SimpleJWT + Axios interceptors and one-command Docker Compose bootstrap with Gutendex catalog seeding.',
      impact: [
        'Atomic borrow/return endpoints with real-time overdue penalty aggregation per member.',
        'One-command docker-compose up --build spins up PostgreSQL, migrations, superuser, Gutendex seeding, and Vite dev server.',
        'Automated code quality via Ruff (backend) and ESLint/Prettier (frontend).',
      ],
      skills: [
        'Python',
        'Django',
        'Django REST Framework (DRF)',
        'React',
        'Vite',
        'TypeScript',
        'Material UI (MUI)',
        'PostgreSQL',
        'Docker',
      ],
      links: [
        {
          label: 'GitHub Repo',
          url: 'https://github.com/moijes12/neighborhood-library-service',
          kind: 'repo',
        },
      ],
    },
    {
      id: 'nyc-tlc-sql',
      code: 'QST-04',
      title: 'NYC TLC SQL + Go & Rust Utilities',
      subtitle: 'Parquet profiling, ER schema design, and polyglot CLI tools inside distributed-systems-journey',
      category: 'Systems',
      status: 'Completed',
      rank: 'A-RANK',
      year: '2026',
      summary:
        'Analytical SQL schema, DuckDB Parquet data profiling (yellow_tripdata_2026-09.parquet), and companion CLI utilities written in Go (boroughzonemapper) and Rust (zones-csv-counter).',
      problem:
        'Exploring large public transit Parquet datasets while building muscle memory across analytical SQL modeling and compiled systems languages (Go & Rust).',
      solution:
        'Designed staging ingestion scripts and ER diagrams, profiled trip data with DuckDB SUMMARIZE, and built two standalone binaries: a sortable Go table aggregator for borough zone counts and a fast Rust row counter supporting header toggling.',
      impact: [
        'Cross-language tooling: Go 1.27 CLI (boroughzonemapper) + Rust 1.100 CLI (zones-csv-counter).',
        'Part of the 31-week distributed-systems-journey learning hub covering SQL, Go, Rust, distributed systems, data, and AI.',
      ],
      skills: ['SQL', 'DuckDB', 'Golang', 'Rust', 'Distributed Systems'],
      links: [
        {
          label: 'nyc-tlc-sql Repo',
          url: 'https://github.com/moijes12/nyc-tlc-sql',
          kind: 'repo',
        },
        {
          label: 'Journey Hub',
          url: 'https://github.com/moijes12/distributed-systems-journey',
          kind: 'repo',
        },
      ],
    },
    {
      id: 'protobuf-json-serde',
      code: 'QST-05',
      title: 'Protobuf ↔ JSON SerDe Architecture',
      subtitle: 'Amazon Global Address Management backbone & published technical tutorial',
      category: 'Systems',
      status: 'Completed',
      rank: 'B-RANK',
      year: 'Amazon · 2019 Guide',
      summary:
        'Developed the Protobuf-to-JSON serialization/deserialization backbone enabling readable, editable JSON storage of Protocol Buffer address models for Amazon’s Global Address Management test systems, then distilled the pattern into a Medium tutorial.',
      problem:
        'Test data pipelines needed to adopt strict Protobuf schemas while existing consumers relied on a single JSON parser and human-editable fixtures.',
      solution:
        'Designed a bidirectional Type Adapter translating concise JSON payloads into strongly typed Protobuf messages and back without duplicating parser instances.',
      impact: [
        'Streamlined GB/US Gold Address Data validation fixtures across Global Address Management test storage.',
        'Published an enduring technical walkthrough on Medium (medium.com/@moijes12).',
      ],
      skills: ['API Design (Protobuf/JSON)', 'Distributed Systems', 'Core Expertise'],
      links: [
        {
          label: 'Read on Medium',
          url: 'https://medium.com/@moijes12/converting-protocol-buffers-data-to-json-and-back-with-gson-type-adapters-22d9f355673',
          kind: 'article',
        },
      ],
    },
  ],

  campaign: [
    {
      id: 'independent-2025',
      code: 'ACT-03',
      company: 'Independent Contributor — Open Source & Backend Engineering Practice',
      role: 'Self-Directed Principal Engineer',
      period: 'Oct 2025 – Present',
      location: 'Pune, India',
      summary:
        'Full-time open-source engineering, GCP data platform design, modern full-stack systems (FastAPI, Django, React/TypeScript/Redux), and AI/ML upskilling.',
      highlights: [
        'Built flight-aqi-spatial-join: GCP geospatial pipeline pairing Pune Airport arrivals with OpenAQ v3 PM2.5 stations using Cloud Run Jobs, Pub/Sub, BigQuery GIS, Terraform, and Streamlit + PyDeck.',
        'Completed AWS AI/ML Scholar Challenge 2026 (Udacity); featured on planet.mozilla.org throughout 2026 for Treeherder and PerfCompare contributions.',
        'Deepened FastAPI and Django engineering, plus React, TypeScript, and Redux component/state-management work on Mozilla PerfCompare.',
        'Advanced PostgreSQL and Redis query optimization, indexing, and scaling patterns (including composite index PR #9070 on Treeherder).',
      ],
      architectureNotes: [
        'Migrated flight-aqi-spatial-join from Apache Beam / Dataflow streaming prototype to an hourly Cloud Scheduler → Cloud Run Job to cut idle streaming cost while keeping Pub/Sub and BigQuery GIS intact.',
        'Documented a 31-week systems practice hub (distributed-systems-journey) spanning SQL, DuckDB, Go, Rust, and AI-first workflows.',
      ],
      skills: [
        'Python',
        'FastAPI',
        'Django',
        'Pydantic',
        'React',
        'Redux',
        'React Router',
        'TypeScript',
        'Vite',
        'Material UI (MUI)',
        'Streamlit',
        'PyDeck',
        'Apache Beam',
        'Cloud Dataflow',
        'GCP Pub/Sub',
        'BigQuery GIS',
        'Cloud Run',
        'Cloud Storage',
        'PostgreSQL',
        'AlloyDB',
        'DuckDB',
        'Golang',
        'Rust',
        'Message Queues (RabbitMQ)',
        'CI/CD (GitHub Actions, GitLab)',
        'Prompt Engineering',
        'LLM Integration',
        'Daily GenAI-Assisted Development (Cursor, Aider, Jules, Copilot)',
        'Machine Learning Fundamentals',
      ],
    },
    {
      id: 'jeavio-2018',
      code: 'ACT-02',
      company: 'Jeavio India Pvt Ltd',
      role: 'Principal Software Engineer',
      period: 'Apr 2018 – Oct 2025',
      location: 'Pune, India',
      promotionTrack: ['Senior QA Engineer', 'Senior Software Engineer', 'Principal Engineer'],
      summary:
        'Promoted twice internally over 7.5 years. Architected high-throughput SDN/WiFi network telemetry collectors for IBM SevOne NMS, owned org-wide CI/CD & installers, led the Python-to-Golang migration, and directed SOC 2 AWS enterprise full-stack delivery.',
      highlights: [
        'Architected and led cross-functional teams delivering async, multithreaded Python SDN and WiFi collectors with high-throughput JSON processing for IBM SevOne NMS (including enterprise customers such as BT); owned sprint planning and daily scrums.',
        'Introduced structured on-call rotation and documented RCA practices to reduce burnout and accelerate incident resolution; championed Shift-Left QA, increasing unit test coverage.',
        'Singlehandedly architected multi-repo GitLab CI/CD pipelines (migrated to GitHub Actions during the 2023 IBM transition) integrated with vSphere, JFrog, and Slack, Docker containerization, and end-to-end Ansible installer playbooks.',
        'Delivered the Versa SD-WAN collector as Senior Software Engineer, then oversaw the Python-to-Golang collector rewrite and 2023 IBM transition.',
        'Led full-stack architecture (Django REST Framework API layer + frontend architecture) and SOC 2 AWS upgrade for a global dairy enterprise.',
      ],
      architectureNotes: [
        'Designed collector concurrency around async I/O + worker pools to absorb bursty SDN/WiFi telemetry while maintaining predictable memory footprints inside Docker containers.',
        'Standardized Ansible-driven installs and CI/CD artifact promotion through JFrog to eliminate environment drift across enterprise vSphere deployments.',
        'Partnered with security & compliance stakeholders to harden AWS IAM, networking, logging, and deployment gates for SOC 2 readiness.',
      ],
      skills: [
        'Python',
        'Golang',
        'Django REST Framework (DRF)',
        'SQL',
        'Docker',
        'Kubernetes (k3s/GKE)',
        'Helm',
        'AWS',
        'Ansible',
        'CI/CD (GitHub Actions, GitLab)',
        'Prometheus',
        'Grafana',
        'Jaeger',
        'Loki',
        'OpenTelemetry',
        'Google Cloud Monitoring',
        'New Relic',
        'Snyk',
        'Microservices',
        'SDN',
        'Distributed Systems',
        'SOC 2 Compliance',
      ],
    },
    {
      id: 'early-career-2008',
      code: 'ACT-01',
      company: 'Amazon · Honeywell · Avaya · Wipro',
      role: 'Quality & Test Engineering',
      period: 'Feb 2008 – Feb 2018',
      location: 'India',
      summary:
        'A decade building test architecture, performance frameworks, data-quality validation pipelines, and telecom/enterprise automation across four global engineering organizations.',
      highlights: [
        'Amazon: Built Global Address Model, led GB/US Gold Address Data validation, and developed the Protobuf-to-JSON SerDe backbone.',
        'Honeywell: Architected a custom Python performance measurement test framework and led mobile automation feasibility selecting Appium.',
        'Avaya: Test Lead for One Touch Video and Social Media Manager; administered VMware ESX testbeds and automated DB tasks.',
        'Wipro: End-to-end testing and automation for Nokia Base Station Controller GPRS telecom systems.',
      ],
      architectureNotes: [
        'Early exposure to Protobuf/JSON schema contracts, telecom packet-network reliability, and VMware lab automation shaped the Shift-Left QA and observability mindset applied later as Principal Engineer.',
      ],
      skills: [
        'Python',
        'SQL',
        'API Design (Protobuf/JSON)',
        'Distributed Systems',
        'Node.js',
      ],
      subRoles: [
        {
          company: 'Amazon',
          title: 'QA Engineer II — Global Address Management',
          highlights: [
            'Built the Global Address Model and led Source Data Quality validation for GB/US Gold Address Data providers.',
            'Developed the Protobuf-to-JSON SerDe backbone for test-system data storage and published a Medium tutorial.',
          ],
          skills: ['API Design (Protobuf/JSON)', 'SQL'],
          articleUrl:
            'https://medium.com/@moijes12/converting-protocol-buffers-data-to-json-and-back-with-gson-type-adapters-22d9f355673',
        },
        {
          company: 'Honeywell',
          title: 'Senior Test Engineer',
          highlights: [
            'Architected a custom performance measurement test framework in Python.',
            'Led mobile automation feasibility study, selecting Appium.',
          ],
          skills: ['Python'],
        },
        {
          company: 'Avaya',
          title: 'Software Test Engineer (Test Lead)',
          highlights: [
            'Test Lead for One Touch Video and Social Media Manager platforms.',
            'Administered VMware ESX test environments and automated database tasks.',
          ],
          skills: ['SQL'],
        },
        {
          company: 'Wipro',
          title: 'Project Engineer',
          highlights: [
            'Handled end-to-end testing and automation for Nokia Base Station Controller GPRS systems.',
          ],
          skills: ['Distributed Systems'],
        },
      ],
    },
  ],

  achievements: [
    {
      id: 'mozilla-top',
      badge: 'OSS LEGEND',
      title: 'Mozilla CI Top Contributor',
      detail: 'Merged 29 PRs live across Treeherder (19) & PerfCompare (10), working with RabbitMQ Pulse, Django, React, React Router, Redux, and TypeScript.',
      metric: '29 PRs',
    },
    {
      id: 'legacy-issues',
      badge: 'BUG SLAYER',
      title: 'Legacy Backlog Resolution',
      detail: 'Resolved 21+ legacy Mozilla issues in Treeherder including API schema 500s, DB indexing, and PyGithub migrations.',
      metric: '21+ Issues',
    },
    {
      id: 'hackathon',
      badge: 'CHAMPION',
      title: 'Hackathon Winner',
      detail: 'Designed an on-demand environment pipeline that dramatically reduced issue-reproduction setup time.',
      metric: '1st Place',
    },
    {
      id: 'mentorship',
      badge: 'GUILD MENTOR',
      title: 'Mentorship & Leadership',
      detail: 'Mentored interns into full-time engineering roles and led cross-functional collector squads with Shift-Left QA and healthy on-call practices.',
      metric: '2x Promoted',
    },
  ],

  seo: {
    lastUpdated: '2026-12-26',
    auditNotes: [
      'Reconciled live moijes12/flight-aqi-spatial-join README: updated production flow to Cloud Scheduler → Cloud Run Job while documenting the Apache Beam / Dataflow streaming origin.',
      'Verified 29 merged Mozilla PRs via GitHub API (19 Treeherder + 10 PerfCompare), updating the resume’s 11+ baseline.',
      'Preserved public contact info, canonical LinkedIn URL, and resume.pdf from repository; omitted education graduation year.',
    ],
  },
};
