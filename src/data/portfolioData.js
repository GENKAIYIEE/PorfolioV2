// Portfolio Data - John Vincent Joaquin
import {
  SiJavascript, SiPhp, SiHtml5, SiCss,
  SiReact, SiNextdotjs, SiExpress, SiLaravel, SiTailwindcss,
  SiGit, SiGithub, SiVercel, SiDocker, SiTypescript, SiSupabase
} from 'react-icons/si';
import innovate from '../assets/innovate-opt.jpg';
import intern from '../assets/intern-opt.jpg';
import top10 from '../assets/top10-opt.jpg';
import prog from '../assets/prog-opt.jpg';
import kip from '../assets/kip.png';
import ecash from '../assets/ecash.png';
import lms from '../assets/lms-opt.jpg';
import deans from '../assets/deans.jpg';

export const personalInfo = {
  name: 'John Vincent Joaquin',
  initials: 'JVJ',
  title: 'Full-Stack & Systems Developer',
  email: 'johnnvincentjoaquin34@gmail.com',
  location: 'La Union, Philippines',
  resumeUrl: '/ATS resume with pic -JV.pdf',
  socialLinks: {
    github: 'https://github.com/GENKAIYIEE',
    linkedin: 'https://www.linkedin.com/in/john-vincent-joaquin-59b724409',
    email: 'mailto:johnnvincentjoaquin34@gmail.com',
  },
};

export const roles = [
  'Full-Stack Developer',
  'Systems Developer',
  'Web Application Builder',
  'Problem Solver',
];

export const stats = [
  { label: 'Systems Built', value: '11' },
  { label: 'Institutional Deployments', value: '3' },
  { label: 'Academic & Tech Honors', value: '5' },
];

export const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'PHP', icon: SiPhp },
      { name: 'HTML / CSS', icon: SiHtml5 },
      { name: 'CSS3', icon: SiCss },
    ],
  },
  {
    title: 'Frameworks & UI',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'Laravel', icon: SiLaravel },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    title: 'Tools & Cloud',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Docker', icon: SiDocker },
      { name: 'Supabase', icon: SiSupabase },
    ],
  },
];

export const experiences = [
  {
    id: 'dost-ojt',
    role: 'System Developer Intern',
    organization: 'DOST Region 1',
    period: 'OJT Internship',
    type: 'Government Agency',
    summary:
      'Co-developed two production web systems supporting regional record management and financial disbursement operations.',
    highlights: [
      'Built the KIP Record Management System to digitize regional document tracking and administrative workflows.',
      'Built the centralized eCash Disbursement System for department cashiers to automate fund tracking, receipt generation, and financial reporting.',
      'Awarded Excellence Awardee — IT Internship for direct technical contributions to agency operations.',
    ],
    links: [
      { label: 'KIP System', url: 'https://kip.dost1.ph/' },
      { label: 'eCash System', url: 'https://ecash.dost1.ph/' },
    ],
  },
  {
    id: 'pclu-lms',
    role: 'Full-Stack Developer',
    organization: 'Polytechnic College of La Union',
    period: 'Campus Deployment',
    type: 'Academic Institution',
    summary:
      'Co-developed and deployed an on-premise Library Management System serving daily campus library operations.',
    highlights: [
      'Engineered modules for automated book circulation tracking, real-time student attendance monitoring, and operational analytics.',
      'Configured and deployed the application on a local campus LAN server for reliable, high-availability staff access.',
    ],
    links: [],
  },
  {
    id: 'pclu-capstone',
    role: 'Hardware & Software Project Lead',
    organization: 'Eye Cane Walk (Capstone)',
    period: '2026',
    type: 'Embedded + Systems',
    summary:
      'Led end-to-end development of an Arduino-powered assistive smart cane designed for individuals with visual impairments.',
    highlights: [
      'Integrated sensor-driven obstacle detection with practical hardware prototyping and team coordination.',
      'Recognized as Most Innovative Capstone Project by the College of Information Technology at PCLU.',
    ],
    links: [],
  },
  {
    id: 'independent-systems',
    role: 'Independent Web Systems Developer',
    organization: 'Healthcare, Campus & Operations Apps',
    period: 'Deployed Portfolio',
    type: 'Web & PWA Systems',
    summary:
      'Designed and deployed eight domain-specific web systems and PWAs focused on record management, scheduling, and institutional workflows.',
    highlights: [
      'Delivered healthcare coordination and scheduling portals (CareLink, RHU Online Appointment) and QR attendance tools (QR-Vents).',
      'Built institutional record and resource portals (Accreditation RMS, EduShare, Alumni Career Tracking), maintenance tracking (FixTrack), and a PWA (Allo).',
    ],
    links: [],
  },
];

export const projects = [
  {
    id: 'kip-system',
    title: 'KIP Record Management System',
    category: 'Institutional',
    domain: 'DOST Region 1',
    problem:
      'Manual administrative document tracking slowed down regional record retrieval and filing across office workflows.',
    role: 'Co-Developer — designed data structures, record workflows, and user interface.',
    features: [
      'Digitized record indexing and structured document storage',
      'Streamlined lookup and administrative status tracking',
    ],
    tech: ['Web Application', 'Record Management', 'Government Deployment'],
    image: kip,
    liveUrl: 'https://kip.dost1.ph/',
    github: null,
    featured: true,
  },
  {
    id: 'ecash-system',
    title: 'eCash Disbursement System',
    category: 'Institutional',
    domain: 'DOST Region 1',
    problem:
      'Manual cashier logging increased the risk of transaction errors and delayed disbursement reporting.',
    role: 'Co-Developer — built core database features, receipt generation, and reporting flows.',
    features: [
      'Centralized fund tracking and digital disbursement logging',
      'Automated receipt generation and reliable cashier reporting',
    ],
    tech: ['Web Application', 'Financial Operations', 'Government Deployment'],
    image: ecash,
    liveUrl: 'https://ecash.dost1.ph/',
    github: null,
    featured: true,
  },
  {
    id: 'pclu-library-system',
    title: 'PCLU Library Management System',
    category: 'Institutional',
    domain: 'Polytechnic College of La Union',
    problem:
      'Campus library staff needed an accurate, offline-resilient way to manage book circulation and student attendance.',
    role: 'Co-Developer — implemented tracking modules and configured local LAN server deployment.',
    features: [
      'Automated book borrowing and return tracking',
      'Real-time student attendance monitoring and usage analytics',
    ],
    tech: ['Full-Stack Web', 'Local LAN Server', 'Campus System'],
    image: lms,
    liveUrl: null,
    deploymentLabel: 'Campus LAN Deployment',
    github: null,
    featured: true,
  },
  {
    id: 'care-link',
    title: 'CareLink',
    category: 'Web Systems',
    domain: 'Healthcare Coordination',
    problem:
      'Scattered patient notes and clinic updates make routine care coordination harder for small care teams.',
    role: 'Developer — built and deployed the centralized web portal.',
    features: [
      'Centralized patient record and care coordination workflows',
      'Responsive interface accessible across desktop and mobile devices',
    ],
    tech: ['Web Application', 'Healthcare Workflow', 'Vercel'],
    image: null,
    liveUrl: 'https://care-link-self.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'rhu-online-appointment',
    title: 'RHU Online Appointment',
    category: 'Web Systems',
    domain: 'Rural Health Unit',
    problem:
      'Walk-in queues at Rural Health Units lead to long wait times and uneven daily consultation scheduling.',
    role: 'Developer — built and deployed the online booking and queue management portal.',
    features: [
      'Online consultation booking and slot scheduling',
      'Mobile-friendly interface tailored for local health unit patients and staff',
    ],
    tech: ['Web Application', 'Scheduling System', 'Vercel'],
    image: null,
    liveUrl: 'https://online-appointment-phi.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'qr-vents',
    title: 'QR-Vents',
    category: 'Web Systems',
    domain: 'Event & Attendance',
    problem:
      'Paper sign-in sheets create bottlenecks at campus and institutional event entrances.',
    role: 'Developer — created the QR check-in and event attendance tracking system.',
    features: [
      'QR-based participant pass verification and fast check-in',
      'Real-time event attendance logging',
    ],
    tech: ['Web Application', 'QR Verification', 'Vercel'],
    image: null,
    liveUrl: 'https://qr-vents.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'fixtrack',
    title: 'FixTrack',
    category: 'Web Systems',
    domain: 'Operations & Maintenance',
    problem:
      'Informal repair reports are easily lost without a clear ticket log and resolution status.',
    role: 'Developer — built the maintenance request logging and status tracking tool.',
    features: [
      'Structured repair request submission and ticket queue',
      'Status progression tracking from report to resolution',
    ],
    tech: ['Web Application', 'Issue Tracking', 'Vercel'],
    image: null,
    liveUrl: 'https://fixtrack-theta.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'accreditation-rms',
    title: 'Accreditation Record Management System',
    category: 'Web Systems',
    domain: 'Institutional Compliance',
    problem:
      'Academic accreditation requires organizing large volumes of compliance evidence across multiple program areas.',
    role: 'Developer — built the authenticated document portal and review workflow.',
    features: [
      'Area-based accreditation evidence organization',
      'Protected login routing for authorized reviewers and staff',
    ],
    tech: ['Web Application', 'Document Management', 'Vercel'],
    image: null,
    liveUrl: 'https://accreditation-record-management-sys.vercel.app/login?redirectTo=%2F',
    github: null,
    featured: false,
  },
  {
    id: 'edu-share',
    title: 'EduShare',
    category: 'Web Systems',
    domain: 'Academic Resource Sharing',
    problem:
      'Students and educators need a dedicated space to organize and retrieve verified study resources.',
    role: 'Developer — built the authenticated resource sharing platform.',
    features: [
      'Structured upload and organization of academic materials',
      'Authenticated access control for learners and faculty',
    ],
    tech: ['Web Application', 'Academic Portal', 'Vercel'],
    image: null,
    liveUrl: 'https://edu-share-delta.vercel.app/login',
    github: null,
    featured: false,
  },
  {
    id: 'alumni-career-tracking',
    title: 'Alumni Information & Career Tracking',
    category: 'Web Systems',
    domain: 'Graduate Tracer System',
    problem:
      'Institutions struggle to keep graduate employment records and career outcomes up to date after graduation.',
    role: 'Developer — engineered the alumni directory and career tracking portal.',
    features: [
      'Graduate profile management and employment milestone updates',
      'Authenticated alumni and administrative portal views',
    ],
    tech: ['Web Application', 'Tracer Portal', 'Vercel'],
    image: null,
    liveUrl: 'https://alumni-information-career-tracking.vercel.app/login',
    github: null,
    featured: false,
  },
  {
    id: 'allo-pwa',
    title: 'Allo',
    category: 'Web Systems',
    domain: 'Progressive Web App',
    problem:
      'Mobile users benefit from installable web experiences that open quickly without app-store overhead.',
    role: 'Developer — built and deployed Allo as an installable Progressive Web App.',
    features: [
      'Installable PWA support across mobile and desktop browsers',
      'Responsive layout optimized for quick, app-like interaction',
    ],
    tech: ['Progressive Web App (PWA)', 'Responsive UI', 'Vercel'],
    image: null,
    liveUrl: 'https://allo-blond.vercel.app/',
    github: null,
    featured: false,
  },
];

export const educationData = [
  {
    id: 'college',
    level: 'Tertiary Education',
    degree: 'Bachelor of Science in Information Technology',
    school: 'Polytechnic College of La Union',
    location: 'La Union, Philippines',
    period: '2022 – April 2026',
    link: 'https://www.facebook.com/PCLUOfficialpage/directory_basic_info',
    highlights: [
      "Dean's Lister (consistent 90+ academic average since 2024)",
      'Best in Programming — IT Department (2026)',
      'Most Innovative Capstone Project — Eye Cane Walk (2026)',
      'Excellence Awardee — DOST Region 1 IT Internship (2026)',
    ],
    featured: true,
  },
  {
    id: 'shs',
    level: 'Senior High School',
    degree: 'Humanities and Social Sciences (HUMSS)',
    school: 'Don Eulogio de Guzman Memorial National High School (DEFEMNHS)',
    location: 'Agoo, La Union',
    period: '2020 – 2022',
    link: null,
    highlights: [
      'Built strong communication, analytical writing, and research foundations',
      'Participated in student leadership and socio-civic initiatives',
    ],
    featured: false,
  },
];

export const achievements = [
  {
    title: "Dean's Lister",
    org: 'Polytechnic College of La Union',
    year: '2024 – 2026',
    description:
      'Maintained a 90+ academic average from 2024 through graduation in the Bachelor of Science in Information Technology program.',
    image: deans,
    label: 'View Honor',
    featured: true,
  },
  {
    title: 'Best in Programming',
    org: 'IT Department — PCLU',
    year: '2026',
    description:
      'Recognized for software development proficiency, clean implementation, and algorithmic problem-solving within the graduating IT cohort.',
    image: prog,
    label: 'View Certificate',
    featured: true,
  },
  {
    title: 'Excellence Awardee — IT Internship',
    org: 'DOST Region 1',
    year: '2026',
    description:
      'Awarded top intern recognition for delivering production record management and eCash disbursement systems during OJT.',
    image: intern,
    label: 'View Certificate',
    featured: true,
  },
  {
    title: 'Most Innovative Capstone Project',
    org: 'College of Information Technology — PCLU',
    year: '2026',
    description:
      'Led the Eye Cane Walk Arduino assistive device capstone project, recognized as the most innovative system in the batch.',
    image: innovate,
    label: 'View Certificate',
    featured: true,
  },
  {
    title: 'Top 10 Finalist — Interschool Startup Challenge',
    org: 'Representing PCLU',
    year: '2026',
    description:
      'Pitched a technology-driven startup concept to industry judges, securing a Top 10 placement among competing colleges.',
    image: top10,
    label: 'View Certificate',
    featured: false,
  },
];

export const seminarsData = [
  {
    id: 'seminar-ai',
    title: 'From Concept to Code: Research and Artificial Intelligence in IT',
    org: 'IT Academic Conference',
    description:
      'Applied workflows for integrating AI tooling and research methodologies into software engineering.',
    year: '2025',
  },
  {
    id: 'seminar-smart',
    title: 'Smart and Sustainable Communities Summit',
    org: 'Regional Innovation Summit',
    description:
      'Theme: "Innovating Together Toward Smart, Sustainable, and Inclusive Communities."',
    year: '2025',
  },
  {
    id: 'seminar-picspro',
    title: 'Cybersecurity Conference and Chapter Installation',
    org: 'Philippine Institute of Cybersecurity Professionals (PICSPro)',
    description:
      'Focused on practical security threats, defensive practices, and institutional data protection.',
    year: '2024',
  },
  {
    id: 'seminar-spectrum',
    title: "Spectrum in IT Competencies for Today's Digital Landscape",
    org: 'Technical Competency Seminar',
    description:
      'Core competencies required across software engineering, systems administration, and modern web tooling.',
    year: '2024',
  },
];

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'seminars', label: 'Seminars' },
  { id: 'contact', label: 'Contact' },
];
