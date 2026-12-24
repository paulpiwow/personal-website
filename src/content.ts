// Everything written on the site lives in this file.
// Edit the text here and the page updates; no layout changes needed.

// A box in a project's diagram. col and row place it on a grid, starting at 0.
export type DiagramNode = { id: string; label: string; col: number; row: number }

export type Project = {
  id: string
  name: string
  summary: string // one line, shown on the home card
  context: string
  description: string
  problem: string
  stats: { value: string; label: string }[]
  stack: string[]
  links?: { label: string; href: string }[]
  nodes: DiagramNode[]
  edges: [string, string][] // from node id, to node id
  trace: { node: string; text: string }[] // steps the diagram plays through
}

export type Job = {
  company: string
  role: string
  dates: string
  location: string
  tag: string
  points: string[]
  stack: string[]
}

export const profile = {
  firstName: 'Paul',
  lastName: 'Piwowarski',
  role: 'Incoming SWE Intern @ Garmin',
  school: 'CS @ Liberty ’28',
  location: 'Lynchburg, VA',
  email: 'cdpiwowarski@liberty.edu',
  linkedin: 'https://www.linkedin.com/in/paul-piwowarski/',
  github: 'https://github.com/paulpiwow',
  resume: '/Paul_Piwowarski_Resume.pdf',
}

export const about = {
  lead: 'Computer Science at Liberty University, class of 2028, with a software engineering focus. Software Engineering Intern at RhobotAI in Woodbine, MD.',
  more: 'Previously: Software Engineering Intern at i7 Consulting Group, technical lead for the SkyWatch AI Challenge, and Research Assistant with the Liberty Analytic Support Initiative.',
  noteTitle: 'Current work',
  note: 'API and data-layer design, real-time telemetry, and data quality for machine learning models at RhobotAI.',
}

export const focus = [
  { title: 'Backend', text: 'API and data-layer design at RhobotAI; Spring Boot and MySQL at i7 Consulting Group' },
  { title: 'Data', text: 'Real-time telemetry and end-to-end data tracing for 21+ ML models' },
  { title: 'Full stack', text: 'Flock, in production with 200+ students across multiple residence halls' },
  { title: 'Leadership', text: 'Led a 6-person team building aircraft conflict detection for an industry sponsor' },
]

// The four boxes beside the experience timeline.
export const figures = [
  { value: '4', label: 'Roles' },
  { value: '2', label: 'SWE internships' },
  { value: '6', label: 'Person team led' },
  { value: '3.84', label: 'GPA' },
]

export const education = {
  school: 'Liberty University',
  degree: 'Bachelor of Science in Computer Science; Software Engineering',
  graduation: 'Expected May 2028',
  gpa: '3.84 / 4.0',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Systems',
    'Computer Architecture',
    'Linear Algebra',
  ],
}

export const jobs: Job[] = [
  {
    company: 'RhobotAI',
    role: 'Software Engineering Intern',
    dates: 'May 2026 – Present',
    location: 'Woodbine, MD',
    tag: 'Current',
    points: [
      'Unblocked backend API and data-layer design for 5 engineers by reverse-engineering an undocumented production interface, raising verified behavior coverage across 29 screens from 4% to 90%+ with automated Playwright state capture.',
      'Unblocked training for 21+ ML models by tracing data end to end from source to model, uncovering silent data-quality failures and pinpointing the upstream fixes needed.',
      'Built a 4-service real-time telemetry stack (MQTT, Telegraf, InfluxDB 3, Grafana) with Docker Compose for live data validation, including 4 dashboards refreshing every 10 seconds.',
      'Built a Spring Boot harness that generates synthetic sensor data with 10 injectable data-quality faults across 3 signal types, making pipeline tests repeatable under known failure conditions.',
    ],
    stack: ['Spring Boot', 'Playwright', 'MQTT', 'Telegraf', 'InfluxDB 3', 'Grafana', 'Docker Compose'],
  },
  {
    company: 'AI Club, SkyWatch AI Challenge',
    role: 'Technical Lead, with Xenith Solutions',
    dates: 'Aug 2026 – Dec 2026',
    location: 'Lynchburg, VA',
    tag: 'Leadership',
    points: [
      'Led a 6-person team that adapted a maritime rendezvous algorithm to live ADS-B telemetry in Python, delivering an aircraft proximity-conflict detector demoed on live traffic.',
      'Cut false alerts from 1,128 per hour to 3 by deriving altitude, separation and closure-rate thresholds from published FAA standards.',
    ],
    stack: ['Python', 'ADS-B'],
  },
  {
    company: 'Liberty Analytic Support Initiative',
    role: 'Research Assistant',
    dates: 'Aug 2026 – Dec 2026',
    location: 'Lynchburg, VA',
    tag: 'Research',
    points: [
      'Selected for a student analytical team supporting a U.S. federal government sponsor. Project details are confidential.',
      'Only technical member of a 13-person cross-disciplinary team, building the data collection, analysis and AI integration tooling behind the product and final sponsor briefing.',
    ],
    stack: [],
  },
  {
    company: 'i7 Consulting Group',
    role: 'Software Engineering Intern',
    dates: 'May 2025 – Aug 2025',
    location: 'Woodbine, MD',
    tag: 'Internship',
    points: [
      'Rebuilt a legacy spreadsheet-based timesheet system as a full-stack web app with Spring Boot, Vue.js and MySQL, now a production tool used by 25+ employees.',
      'Built role-based approval workflows with multi-table SQL joins that aggregate entries by pay period, replacing the manual spreadsheet process.',
    ],
    stack: ['Java', 'Spring Boot', 'Vue.js', 'MySQL'],
  },
]

// The home page wires the first five projects to the name card.
export const projects: Project[] = [
  {
    id: 'flock',
    name: 'Flock',
    summary: 'Residence hall app used by 200+ students',
    context: 'In production',
    description:
      'A full-stack progressive web app for residence halls, used by students and their student leaders. Access depends on role, and a server-side layer scopes every query to one hall.',
    problem: 'Several halls share one app, so each hall’s data has to stay strictly separate.',
    stats: [
      { value: '200+', label: 'students' },
      { value: '30', label: 'student leaders' },
      { value: '3', label: 'access roles' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Prisma', 'Supabase', 'Vercel'],
    links: [
      { label: 'Live site', href: 'https://flock-six-self.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/paulpiwow/Flock' },
    ],
    nodes: [
      { id: 'pwa', label: 'React PWA', col: 0, row: 1 },
      { id: 'next', label: 'Next.js server', col: 1, row: 1 },
      { id: 'auth', label: 'Supabase Auth', col: 1, row: 0 },
      { id: 'scope', label: 'Role + hall scope', col: 2, row: 1 },
      { id: 'prisma', label: 'Prisma', col: 3, row: 1 },
      { id: 'db', label: 'Postgres', col: 3, row: 2 },
    ],
    edges: [['pwa', 'next'], ['next', 'auth'], ['next', 'scope'], ['scope', 'prisma'], ['prisma', 'db']],
    trace: [
      { node: 'pwa', text: 'A student or leader opens the app' },
      { node: 'next', text: 'The server receives the request' },
      { node: 'auth', text: 'Supabase confirms who they are' },
      { node: 'scope', text: 'The query is limited to their role and hall' },
      { node: 'prisma', text: 'Prisma runs the scoped query' },
      { node: 'db', text: 'Postgres returns that hall’s data only' },
    ],
  },
  {
    id: 'skywatch',
    name: 'SkyWatch',
    summary: 'Aircraft conflict detection on live traffic',
    context: 'AI Club with Xenith Solutions',
    description:
      'A detector that flags aircraft at risk of getting too close, using live ADS-B telemetry. I led the six-person team that adapted a maritime rendezvous algorithm to aircraft and demoed it on live traffic.',
    problem: 'The detector raised 1,128 false alerts an hour. Thresholds from published FAA standards cut that to 3.',
    stats: [
      { value: '1,128', label: 'false alerts per hour, before' },
      { value: '3', label: 'false alerts per hour, after' },
      { value: '10/10', label: 'scripted collisions caught' },
    ],
    stack: ['Python', 'ADS-B'],
    nodes: [
      { id: 'adsb', label: 'Live ADS-B', col: 0, row: 1 },
      { id: 'algo', label: 'Rendezvous model', col: 1, row: 1 },
      { id: 'alt', label: 'Altitude', col: 2, row: 0 },
      { id: 'sep', label: 'Separation', col: 2, row: 1 },
      { id: 'rate', label: 'Closure rate', col: 2, row: 2 },
      { id: 'alert', label: 'Conflict alert', col: 3, row: 1 },
    ],
    edges: [['adsb', 'algo'], ['algo', 'alt'], ['algo', 'sep'], ['algo', 'rate'], ['alt', 'alert'], ['sep', 'alert'], ['rate', 'alert']],
    trace: [
      { node: 'adsb', text: 'Aircraft broadcast live telemetry' },
      { node: 'algo', text: 'Pairs that may be converging are picked out' },
      { node: 'alt', text: 'Altitude is checked against its threshold' },
      { node: 'sep', text: 'Separation is checked' },
      { node: 'rate', text: 'Closure rate is checked' },
      { node: 'alert', text: 'A conflict alert is raised' },
    ],
  },
  {
    id: 'sourcemind',
    name: 'SourceMind',
    summary: 'Turns PDFs into study material with AI',
    context: 'Deployed',
    description:
      'Upload a PDF and get back a summary, flashcards, quizzes and a chat about the document. An event-driven pipeline on AWS runs the AI work in the background.',
    problem: 'AI processing is slow, so an upload shouldn’t have to wait for it.',
    stats: [
      { value: '4', label: 'study formats per PDF' },
      { value: '3', label: 'AWS services in the pipeline' },
    ],
    stack: ['React', 'Express', 'PostgreSQL', 'Prisma', 'JWT', 'AWS S3', 'SQS', 'Lambda', 'Gemini', 'Vercel', 'Render'],
    links: [
      { label: 'Live site', href: 'https://source-mind-beryl.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/paulpiwow/SourceMind' },
    ],
    nodes: [
      { id: 'web', label: 'React app', col: 0, row: 0 },
      { id: 'api', label: 'Express API', col: 1, row: 0 },
      { id: 's3', label: 'S3', col: 2, row: 0 },
      { id: 'sqs', label: 'SQS', col: 3, row: 0 },
      { id: 'lambda', label: 'Lambda', col: 3, row: 1 },
      { id: 'gemini', label: 'Gemini', col: 3, row: 2 },
      { id: 'db', label: 'PostgreSQL', col: 1, row: 1 },
    ],
    edges: [['web', 'api'], ['api', 's3'], ['s3', 'sqs'], ['sqs', 'lambda'], ['lambda', 'gemini'], ['lambda', 'db'], ['api', 'db']],
    trace: [
      { node: 'web', text: 'A student uploads a PDF' },
      { node: 'api', text: 'The API accepts it' },
      { node: 's3', text: 'The file is stored' },
      { node: 'sqs', text: 'A job is queued' },
      { node: 'lambda', text: 'A background worker picks it up' },
      { node: 'gemini', text: 'Gemini writes the study material' },
      { node: 'db', text: 'Results are saved for the app' },
    ],
  },
  {
    id: 'telemetry',
    name: 'Telemetry Stack',
    summary: 'Real-time sensor data, validated live',
    context: 'Built at RhobotAI',
    description:
      'Four services that carry sensor data from source to dashboard for live validation. A companion Spring Boot harness generates synthetic data with 10 kinds of injectable fault across 3 signal types.',
    problem: 'Data-quality failures were silent, so they had to be made visible end to end.',
    stats: [
      { value: '4', label: 'services' },
      { value: '4', label: 'Grafana dashboards' },
      { value: '10 s', label: 'dashboard refresh' },
    ],
    stack: ['Docker Compose', 'MQTT', 'Telegraf', 'InfluxDB 3', 'Grafana', 'Spring Boot'],
    nodes: [
      { id: 'mqtt', label: 'MQTT', col: 0, row: 1 },
      { id: 'telegraf', label: 'Telegraf', col: 1, row: 1 },
      { id: 'influx', label: 'InfluxDB 3', col: 2, row: 1 },
      { id: 'grafana', label: 'Grafana', col: 3, row: 1 },
    ],
    edges: [['mqtt', 'telegraf'], ['telegraf', 'influx'], ['influx', 'grafana']],
    trace: [
      { node: 'mqtt', text: 'Sensor messages arrive' },
      { node: 'telegraf', text: 'Telegraf collects them' },
      { node: 'influx', text: 'InfluxDB stores the time series' },
      { node: 'grafana', text: 'Dashboards refresh every 10 seconds' },
    ],
  },
  {
    id: 'timesheets',
    name: 'Timesheet System',
    summary: 'Replaced spreadsheets for 25+ employees',
    context: 'Built at i7 Consulting Group',
    description:
      'A full-stack web app that replaced a legacy spreadsheet system. Entries are totaled by pay period with multi-table SQL joins, and managers approve them based on role.',
    problem: 'Timesheets lived in spreadsheets, and approvals were a manual process.',
    stats: [{ value: '25+', label: 'employees using it' }],
    stack: ['Java', 'Spring Boot', 'Vue.js', 'MySQL'],
    nodes: [
      { id: 'emp', label: 'Employee', col: 0, row: 0 },
      { id: 'mgr', label: 'Manager', col: 0, row: 2 },
      { id: 'vue', label: 'Vue.js app', col: 1, row: 1 },
      { id: 'api', label: 'Spring Boot', col: 2, row: 1 },
      { id: 'db', label: 'MySQL', col: 3, row: 1 },
    ],
    edges: [['emp', 'vue'], ['mgr', 'vue'], ['vue', 'api'], ['api', 'db']],
    trace: [
      { node: 'emp', text: 'An employee enters their hours' },
      { node: 'vue', text: 'The web app submits the timesheet' },
      { node: 'api', text: 'The server checks the user’s role' },
      { node: 'db', text: 'Entries are totaled by pay period' },
      { node: 'mgr', text: 'A manager reviews and approves' },
    ],
  },
]

export const skills = [
  { code: 'LNG', group: 'Languages', items: ['Python', 'Java', 'SQL', 'JavaScript', 'TypeScript', 'C++', 'HTML/CSS'] },
  { code: 'FRM', group: 'Frameworks', items: ['React', 'Next.js', 'Node.js', 'Express', 'FastAPI', 'Spring Boot'] },
  { code: 'CLD', group: 'Cloud & Databases', items: ['PostgreSQL', 'InfluxDB', 'MySQL', 'AWS S3', 'AWS SQS', 'AWS Lambda'] },
  { code: 'TLS', group: 'Developer Tools', items: ['Docker', 'Git', 'Prisma'] },
  { code: 'LIB', group: 'Libraries', items: ['pandas', 'scikit-learn'] },
]
