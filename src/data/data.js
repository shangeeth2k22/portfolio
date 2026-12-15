export const profile = {
  name: 'Baskaran Shangeeth',
  firstName: 'Baskaran',
  lastName: 'Shangeeth',
  initials: 'BS',
  role: 'Software engineer building full-stack web and mobile apps, with work in AI, security and IoT.',
  status: 'Open to software engineering internships',
  location: 'Sri Lanka',
  email: 'baskaranshangeeth@gmail.com',
  cv: '/cv.pdf',
}

export const links = {
  github: 'https://github.com/shangeeth2k22',
  linkedin: 'https://linkedin.com/in/baskaranshangeeth16',
  email: `mailto:${profile.email}`,
  cv: profile.cv,
}

export const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

// Hero chip: 8 pins, every pin is a link
export const pins = {
  left: [
    { n: 1, label: 'GitHub', href: links.github },
    { n: 2, label: 'LinkedIn', href: links.linkedin },
    { n: 3, label: 'Email', href: links.email },
    { n: 4, label: 'CV', href: links.cv },
  ],
  right: [
    { n: 5, label: 'Projects', href: '#projects' },
    { n: 6, label: 'Skills', href: '#skills' },
    { n: 7, label: 'Education', href: '#education' },
    { n: 8, label: 'Contact', href: '#contact' },
  ],
}

export const filters = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'Newest' },
  { key: 'app', label: 'Web and mobile' },
  { key: 'ai', label: 'AI and data' },
  { key: 'sec', label: 'Security' },
  { key: 'iot', label: 'IoT and hardware' },
]

// One object per featured project (8.1)
// frame: 'browser' or 'phone'  -> which screenshot frame the card shows
// wide: true                   -> big card (2 per row on laptops)
// tags                         -> which filter buttons show this card (keys from "filters" above)
// code / demo / caseStudy      -> links; leave '' and that button is hidden
// image                        -> screenshot file (added in 8.4); '' shows a placeholder
export const projects = [
  {
    id: 'codecatch',
    title: 'CodeCatch',
    badge: 'Newest',
    meta: '2026',
    summary: 'Finds copied code in student assignments, even when variables are renamed, and shows each match side by side.',
    points: [],
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    tags: ['new', 'app'],
    frame: 'browser',
    wide: true,
    image: '/images/projects/codecatch.png',
    code: 'https://github.com/shangeeth2k22/codecatch',
    demo: 'https://codecatch-app.vercel.app/',
    caseStudy: '',
  },
  {
    id: 'studymate',
    title: 'StudyMate',
    badge: 'Newest',
    meta: '2026',
    summary: 'Students upload their PDF notes and get an AI summary, a quiz and flashcards. Built in two weeks.',
    points: [],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API'],
    tags: ['new', 'app', 'ai'],
    frame: 'browser',
    wide: true,
    image: '/images/projects/studymate.png',
    code: 'https://github.com/shangeeth2k22/studymate',
    demo: 'https://studymate-beryl.vercel.app/',
    caseStudy: '',
  },
  {
    id: 'zero-trust-vault',
    title: 'Zero-Trust Vault',
    label: 'Security, mobile',
    meta: '2026',
    summary: 'An encrypted mobile vault. Data is AES-256 encrypted on the phone, so the server only ever stores ciphertext.',
    points: ['JWT sessions and ownership checks block IDOR attacks', 'Face ID and Touch ID unlock'],
    tech: ['React Native', 'TypeScript', 'Node.js', 'MongoDB'],
    tags: ['sec', 'app'],
    frame: 'phone',
    image: '/images/projects/zero-trust-vault.png',
    code: 'https://github.com/shangeeth2k22/zero-trust-vault',
    demo: '',
    caseStudy: '',
  },
  {
    id: 'dews',
    title: 'Dengue Early Warning System',
    label: 'AI and data',
    meta: 'In progress',
    summary: 'Predicts dengue alert levels 2 and 4 weeks ahead for 26 regions of Sri Lanka, for a risk-map dashboard.',
    points: ['XGBoost trained on 2007 to 2019, tested on 2020 to 2025', 'ETL pipeline into PostgreSQL and PostGIS'],
    tech: ['Python', 'XGBoost', 'FastAPI', 'PostgreSQL'],
    tags: ['ai', 'app'],
    frame: 'browser',
    image: '/images/projects/dews.png',
    code: 'https://github.com/shangeeth2k22/dews-dengue-early-warning',
    demo: '',
    caseStudy: '',
  },
  {
    id: 'iot-wearable',
    title: 'Smart IoT Safety Wearable',
    label: 'IoT, mobile',
    meta: 'Team of 3, 2026',
    summary: 'Warns site supervisors when a construction worker falls or their vital signs drop.',
    points: ['Live heart rate, SpO2 and GPS over BLE and Socket.IO', 'Co-designed the ESP32-S3 PCB'],
    tech: ['React Native', 'Socket.IO', 'ESP32-S3', 'BLE'],
    tags: ['iot', 'app'],
    frame: 'phone',
    image: '/images/projects/iot-wearable.jpeg',
    code: 'https://github.com/Kajanthaa1/SafetyWorkersApp',
    demo: '',
    caseStudy: '',
  },
]

// href: GitHub link; leave '' and the row is plain text (not a link)
export const otherProjects = [
  { name: 'ColomboTransitBot', summary: 'Bus times for every stop, Makumbura to Pettah, in English, Sinhala and Tamil', meta: 'Dialogflow, 2026', href: '' },
  { name: 'Flood Risk Visualizer', summary: 'Live flood-risk score from weather data, with severe-level alerts', meta: 'React Native, Express, team of 4, 2026', href: 'https://github.com/shanoor90/Flood-Risk-Visualizer' },
  { name: 'Supermarket Assistant', summary: 'NLP chatbot that finds products on shelves; accuracy up from 84% to 96%', meta: 'Python, NLTK, 2026', href: 'https://github.com/shangeeth2k22/Supermarket_Chatbot' },
  { name: 'Color Slicer', summary: '2D arcade game running at a steady 60 FPS', meta: 'C++17, SFML, 2025', href: 'https://github.com/shangeeth2k22/Color-slicer' },
]

export const coreStack = ['React', 'React Native', 'Node.js', 'MongoDB', 'Python']

// tone: 'gray' | 'green' | 'copper' (icon background colour)
export const skillGroups = [
  { title: 'Languages', icon: 'code', tone: 'gray', items: ['JavaScript', 'Python', 'Java', 'C++', 'SQL'] },
  { title: 'Frontend and mobile', icon: 'devices', tone: 'green', items: ['React', 'React Native (Expo)', 'Tailwind CSS', 'HTML', 'CSS'] },
  { title: 'Backend', icon: 'server', tone: 'copper', items: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'Socket.IO', 'JWT'] },
  { title: 'Databases', icon: 'database', tone: 'green', items: ['PostgreSQL + PostGIS', 'MySQL', 'MongoDB'] },
  { title: 'AI and security', icon: 'shield', tone: 'copper', items: ['XGBoost', 'LLM APIs', 'NLTK', 'Dialogflow', 'AES-256', 'Zero-trust design'] },
  { title: 'Tools and hardware', icon: 'chip', tone: 'gray', items: ['Git and GitHub', 'Vercel', 'Figma', 'Thunder Client', 'ESP32-S3', 'BLE', 'I2C', 'PCB design'] },
]

// Hero stats card. Projects and skill areas are COUNTED from the lists above,
// so the numbers stay right when you add a project or a skill card.
export const stats = [
  { value: '3.61', label: 'GPA out of 4.00' },
  { value: String(projects.length + otherProjects.length), label: 'projects built' },
  { value: String(skillGroups.length), label: 'skill areas' },
]

export const education = [
  {
    when: 'BSc Engineering (Hons), expected June 2028',
    place: 'University of Sri Jayewardenepura',
    detail: 'Computer Engineering, minor in Data Management',
    gpa: 'GPA 3.61 / 4.00',
  },
  {
    when: 'GCE A/L 2022, Physical Science',
    place: 'Methodist Central College, Batticaloa',
    detail: 'Combined Maths A, Chemistry A, Physics B',
  },
]

export const activities = 'Outside class: university cricket team player, former school prefect.'

// link: the certificate's "verify" page; leave '' and the row is plain text (not a link)
export const certificates = [
  { name: 'Foundations of Cybersecurity', issuer: 'Google', tone: 'copper', link: 'https://www.coursera.org/account/accomplishments/verify/EP15NAGD172F' },
  { name: 'Play It Safe: Manage Security Risks', issuer: 'Google', tone: 'copper', link: 'https://www.coursera.org/account/accomplishments/verify/3EAH9H0PKEOE' },
  { name: 'Agent Control and Management: Foundations', issuer: 'WSO2', tone: 'green', link: '' },
  { name: 'AI Fluency: Framework and Foundations', issuer: 'Anthropic', tone: 'green', link: 'https://academy.claude.com/verify/fa79c0a6e5fa045b970726c171685b38' },
  { name: 'Claude 101', issuer: 'Anthropic', tone: 'green', link: 'https://academy.claude.com/verify/69b352967c9b2c3e657e8b0e5397afb0' },
  { name: 'Introduction to AI', issuer: 'Google', tone: 'green', link: 'https://www.coursera.org/account/accomplishments/verify/NJLU0S9RZSP6' },
  { name: 'Generative AI: Prompt Engineering Basics', issuer: 'IBM', tone: 'green', link: 'https://www.coursera.org/account/accomplishments/verify/OBALEQQVH8NZ' },
]

export const contactText = "I'm looking for a software engineering internship. Email is the fastest way to reach me."

export const footerNote = 'Built with React and Tailwind. Datasheet revision December 2026.'