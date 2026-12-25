// Portfolio Data - John Vincent Joaquin
import {
  SiPhp, SiReact, SiNextdotjs, SiTailwindcss,
  SiGithub, SiVercel, SiTypescript, SiSupabase,
  SiNodedotjs, SiPostgresql, SiPrisma, SiDocker
} from 'react-icons/si';
import innovate from '../assets/innovate-opt.jpg';
import intern from '../assets/intern-opt.jpg';
import top10 from '../assets/top10-opt.jpg';
import prog from '../assets/prog-opt.jpg';
import kip from '../assets/kip.png';
import lms from '../assets/lms-opt.jpg';
import deans from '../assets/deans.jpg';

export const personalInfo = {
  name: 'John Vincent Joaquin',
  initials: 'JVJ',
  title: 'Full Stack & Systems Developer',
  email: 'johnnvincentjoaquin34@gmail.com',
  location: 'La Union, Philippines',
  resumeUrl: '/ATS resume with pic -JV.pdf',
  socialLinks: {
    github: 'https://github.com/GENKAIYIEE',
    linkedin: 'https://www.linkedin.com/in/john-vincent-joaquin-59b724409',
    email: 'mailto:johnnvincentjoaquin34@gmail.com',
  },
};

export const marqueeTech = [
  { name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF' },
  { name: 'React', icon: SiReact, color: '#61DAFB' },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38BDF8' },
  { name: 'PHP', icon: SiPhp, color: '#777BB4' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
  { name: 'Supabase', icon: SiSupabase, color: '#3ECF8E' },
  { name: 'Prisma', icon: SiPrisma, color: '#5A67D8' },
  { name: 'Docker', icon: SiDocker, color: '#2496ED' },
  { name: 'Vercel', icon: SiVercel, color: '#FFFFFF' },
  { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
];

export const stats = [
  { label: 'Systems Built', value: '11' },
  { label: 'Institutional Deployments', value: '3' },
  { label: 'Academic & Tech Honors', value: '5' },
];

export const coreCapabilities = [
  {
    title: 'Institutional & Gov Systems',
    description:
      'Automating workflows, record management, and disbursement pipelines for public agencies.',
  },
  {
    title: 'Full Stack Applications',
    description:
      'Building secure, scalable web systems with robust database architecture and user management.',
  },
  {
    title: 'Hardware & IoT Integration',
    description:
      'Bridging software and local hardware operations, from Arduino systems to network utilities.',
  },
];

export const experiences = [
  {
    id: 'dost-ojt',
    role: 'System Developer Intern',
    organization: 'DOST Region 1',
    type: 'Government Agency',
    period: 'Dec 2025 to Mar 2026',
    badge: 'OJT Internship',
    description:
      'Collaborated with agency staff to digitize regional operations. Contributed to production record tracking and financial disbursement workflows used by regional offices and cashiers. Awarded Excellence Awardee in IT Internship.',
  },
  {
    id: 'pclu-lms',
    role: 'Full Stack Developer',
    organization: 'Polytechnic College of La Union',
    type: 'Academic Institution',
    period: '2025 to 2026',
    badge: 'Campus Deployment',
    description:
      'Engineered and deployed a local Library Management System on campus LAN servers. Built modules for automated book circulation, student attendance monitoring, and staff operational analytics.',
  },
  {
    id: 'pclu-capstone',
    role: 'Hardware & Software Project Lead',
    organization: 'Eye Cane Walk',
    type: 'Assistive IoT Capstone',
    period: '2026',
    badge: 'Capstone Lead',
    description:
      'Led research, team coordination, and development of an Arduino powered smart cane for individuals with visual impairments. Recognized as Most Innovative Capstone Project by the College of IT at PCLU.',
  },
  {
    id: 'independent-systems',
    role: 'Independent Web Systems Developer',
    organization: 'Healthcare & Community Operations',
    type: '',
    period: 'Ongoing / Freelance',
    badge: 'Independent Developer',
    description:
      'Designed and deployed eight specialized web tools and PWAs for local clinics, rural health units, and campus teams, optimizing attendance, scheduling, and resource coordination.',
  },
];

export const projects = [
  {
    id: 'kip-system',
    title: 'KIP Record Management System',
    category: 'Institutional',
    domain: 'DOST Region 1',
    problem:
      'Replaces manual filing with fast digital record tracking across regional offices.',
    role: 'Designed data structures, workflows, and UI.',
    features: [
      'Digitized record indexing and storage',
      'Fast lookup and status tracking',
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
    domain: 'DOST Ilocos Region',
    problem:
      'Eliminates manual cashier logging errors in regional fund disbursement and reporting.',
    role: 'Built database features, receipts, and reports.',
    features: [
      'Microsoft 365 login and LDDAP generation',
      'NCA monitoring and audited ledger history',
    ],
    tech: ['Web Application', 'Financial Operations', 'Government Deployment'],
    image: '/ecash.png',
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
      'Gives library staff reliable offline tracking for book circulation and attendance.',
    role: 'Built tracking modules and local LAN setup.',
    features: [
      'Automated borrowing and return tracking',
      'Live attendance monitoring and analytics',
    ],
    tech: ['Full Stack Web', 'Local LAN Server', 'Campus System'],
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
    domain: 'Municipality of Agoo, La Union',
    problem:
      'Centralizes senior citizen assistance across health, social, and benefit records.',
    role: 'Built and deployed the municipal portal.',
    features: [
      'OSCA ID and administrator login',
      'Health, social, and benefits tracking',
    ],
    tech: ['Web Application', 'Senior Citizen Assistance'],
    image: '/carelink.png',
    liveUrl: 'https://care-link-self.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'rhu-online-appointment',
    title: 'RHU Online Appointment',
    category: 'Web Systems',
    domain: 'Agoo Rural Health Unit',
    problem:
      'Reduces clinic wait times through online consultation booking and scheduling.',
    role: 'Built and deployed the patient booking portal.',
    features: [
      'Online booking and slot scheduling',
      'Mobile interface for patients and staff',
    ],
    tech: ['Web Application', 'Health Unit Portal'],
    image: '/rhu.png',
    liveUrl: 'https://online-appointment-phi.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'qr-vents',
    title: 'QRVents',
    category: 'Web Systems',
    domain: 'Polytechnic College of La Union',
    problem:
      'Speeds up campus event entry by replacing paper attendance sheets with QR codes.',
    role: 'Built the QR attendance and routing portal.',
    features: [
      'Fast QR pass entry verification',
      'Automatic dashboard routing and live logs',
    ],
    tech: ['Web Application', 'QR Verification'],
    image: '/qrvent.png',
    liveUrl: 'https://qr-vents.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'fixtrack',
    title: 'FixTrack',
    category: 'Web Systems',
    domain: 'Maintenance Operations',
    problem:
      'Keeps maintenance requests organized across separate requester, admin, and technician queues.',
    role: 'Built the maintenance portal and role routing.',
    features: [
      'Dedicated portals by user role',
      'Ticket logging and work order tracking',
    ],
    tech: ['Web Application', 'Issue Tracking'],
    image: '/fixtrack.png',
    liveUrl: 'https://fixtrack-theta.vercel.app/',
    github: null,
    featured: false,
  },
  {
    id: 'accreditation-rms',
    title: 'Accreditation Record Management System',
    category: 'Web Systems',
    domain: 'IT Department, PCLU',
    problem:
      'Organizes accreditation evidence files across academic program areas for faculty review.',
    role: 'Built the authenticated ARMS document portal.',
    features: [
      'Evidence organized by program area',
      'Protected login for faculty reviewers',
    ],
    tech: ['Web Application', 'Document Management'],
    image: '/arms.png',
    liveUrl: 'https://accreditation-record-management-sys.vercel.app/login?redirectTo=%2F',
    github: null,
    featured: false,
  },
  {
    id: 'edu-share',
    title: 'EduShare',
    category: 'Web Systems',
    domain: 'College of Information Technology',
    problem:
      'Unifies class management, student submissions, and study resources in one portal.',
    role: 'Built the academic resource sharing platform.',
    features: [
      'Class, submission, and material management',
      'Authenticated student and faculty access',
    ],
    tech: ['Web Application', 'Academic Portal'],
    image: '/edushare.png',
    liveUrl: 'https://edu-share-delta.vercel.app/login',
    github: null,
    featured: false,
  },
  {
    id: 'alumni-career-tracking',
    title: 'Alumni Information & Career Tracking',
    category: 'Web Systems',
    domain: 'Polytechnic College of La Union',
    problem:
      'Keeps graduate profiles, employment records, and employer links current after graduation.',
    role: 'Built the alumni and employer portal.',
    features: [
      'Separate alumni and employer registration',
      'Graduate profile and career tracking',
    ],
    tech: ['Web Application', 'Tracer Portal'],
    image: '/allumni.png',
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
      'Delivers a fast, installable Progressive Web App experience across mobile and desktop.',
    role: 'Built and deployed the Allo PWA.',
    features: [
      'Installable across mobile and desktop',
      'Fast, focused responsive layout',
    ],
    tech: ['Progressive Web App (PWA)', 'Responsive UI'],
    image: '/allo_logo_v4.png',
    imageFit: 'contain',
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
    shortName: null,
    location: 'La Union, Philippines',
    completedLabel: 'Completed 2026',
    period: '2022 to 2026',
    link: 'https://www.facebook.com/PCLUOfficialpage/directory_basic_info',
    honors: [
      {
        id: 'deans-lister',
        title: "Dean's Lister",
        subtitle: 'Consistent 90+ academic average since 2024',
        iconKey: 'trophy',
      },
      {
        id: 'best-programming',
        title: 'Best in Programming',
        subtitle: 'IT Department (2026)',
        iconKey: 'code',
      },
      {
        id: 'innovative-capstone',
        title: 'Most Innovative Capstone',
        subtitle: 'Eye Cane Walk (2026)',
        iconKey: 'rocket',
      },
      {
        id: 'excellence-awardee',
        title: 'Excellence Awardee',
        subtitle: 'DOST Region 1 IT Internship (2026)',
        iconKey: 'medal',
      },
    ],
    tags: ['#Full Stack', '#IoT & Hardware', '#Systems Engineering', '#PHP & React'],
    featured: true,
  },
  {
    id: 'shs',
    level: 'Senior High School',
    degree: 'Humanities and Social Sciences (HUMSS)',
    school: 'Don Eufemio F. Eriguel Memorial National High School',
    shortName: '(DEFEMNHS)',
    location: 'Agoo, La Union',
    period: '2020 to 2022',
    link: null,
    highlights: [
      {
        id: 'comm-research',
        title: 'Communication & Research',
        description:
          'Built strong communication, analytical writing, and research foundations',
        iconKey: 'pencil',
      },
      {
        id: 'leadership-civic',
        title: 'Leadership & Civic Action',
        description: 'Participated in student leadership and civic initiatives',
        iconKey: 'group',
      },
    ],
    tags: ['#HUMSS Strand'],
    featured: false,
  },
];

export const achievements = [
  {
    id: 'deans-lister',
    title: "Dean's Lister",
    indexLabel: "Dean's Lister · PCLU",
    category: 'Academic Honors',
    org: 'Polytechnic College of La Union',
    year: '2024 to 2026',
    badge: 'Grade Average: 90+',
    description:
      'Maintained a 90+ academic average from 2024 through graduation in the Bachelor of Science in Information Technology program.',
    image: deans,
    label: 'Inspect Certificate',
    featured: true,
  },
  {
    id: 'best-programming',
    title: 'Best in Programming',
    indexLabel: 'Best in Programming · PCLU',
    category: 'Academic Honors',
    org: 'IT Department, PCLU',
    year: '2026',
    badge: 'Top Student Award',
    description:
      'Recognized for software development proficiency, clean implementation, and algorithmic problem solving within the graduating IT cohort.',
    image: prog,
    label: 'Inspect Certificate',
    featured: true,
  },
  {
    id: 'excellence-internship',
    title: 'Excellence Awardee in IT Internship',
    indexLabel: 'Excellence Awardee · DOST Region 1',
    category: 'Recognitions & Competitions',
    org: 'DOST Region 1',
    year: '2026',
    badge: 'Internship Distinction',
    description:
      'Awarded top intern recognition for delivering production record management and eCash disbursement systems during OJT.',
    image: intern,
    label: 'Inspect Certificate',
    featured: true,
  },
  {
    id: 'innovative-capstone',
    title: 'Most Innovative Capstone Project',
    indexLabel: 'Most Innovative Capstone · Eye Cane Walk',
    category: 'Academic Honors',
    org: 'College of Information Technology, PCLU',
    year: '2026',
    badge: 'Eye Cane Walk Capstone',
    description:
      'Led the Eye Cane Walk Arduino assistive device capstone project, recognized as the most innovative system in the batch.',
    image: innovate,
    label: 'Inspect Certificate',
    featured: true,
  },
  {
    id: 'startup-top10',
    title: 'Top 10 Finalist, Interschool Startup Challenge',
    indexLabel: 'Top 10 Finalist · Startup Challenge',
    category: 'Recognitions & Competitions',
    org: 'Representing PCLU',
    year: '2026',
    badge: 'Regional Startup Finalist',
    description:
      'Pitched a technology startup concept to industry judges, securing a Top 10 placement among competing colleges.',
    image: top10,
    label: 'Inspect Certificate',
    featured: false,
  },
];

export const seminarsData = [
  {
    id: 'seminar-ai',
    badge: 'Academic Conference',
    iconKey: 'ai',
    title: 'From Concept to Code: Research and Artificial Intelligence in IT',
    org: 'IT Academic Conference · Technical Summit',
    description:
      'Applied workflows for integrating AI tooling and research methodologies into software engineering, bridging generative systems with production development.',
    year: '2025',
    tags: [
      '#AI Workflows',
      '#Software Engineering',
      '#Research Methodologies',
      '#Generative Tech',
    ],
    spanFull: true,
    featured: true,
  },
  {
    id: 'seminar-smart',
    badge: 'Regional Innovation Summit',
    iconKey: 'globe',
    title: 'Smart and Sustainable Communities Summit',
    org: 'Regional Innovation Summit',
    description:
      'Theme: "Innovating Together Toward Smart, Sustainable, and Inclusive Communities." Explored IoT municipal integration, connected public infrastructure, and accessible digital governance.',
    year: '2025',
    tags: [
      '#Smart Cities',
      '#IoT & Embedded',
      '#Sustainable Tech',
      '#Digital Infrastructure',
    ],
    spanFull: false,
    featured: false,
  },
  {
    id: 'seminar-picspro',
    badge: 'Cybersecurity Summit',
    iconKey: 'shield',
    title: 'Cybersecurity Conference and Chapter Installation',
    org: 'Philippine Institute of Cybersecurity Professionals (PICSPRO)',
    description:
      'Focused on practical security threats, defensive practices, threat landscape mitigation, and institutional data protection.',
    year: '2024',
    tags: [
      '#Information Security',
      '#PICSPRO',
      '#Threat Mitigation',
      '#Data Protection',
    ],
    spanFull: false,
    featured: false,
  },
  {
    id: 'seminar-spectrum',
    badge: 'Technical Competency Seminar',
    iconKey: 'cog',
    title: "Spectrum in IT Competencies for Today's Digital Landscape",
    org: 'Technical Competency Seminar · PCLU',
    description:
      'Core competencies required across software engineering, systems administration, and modern web tooling in enterprise environments.',
    year: '2024',
    tags: [
      '#Tech Competencies',
      '#Systems Admin',
      '#Web Tooling',
      '#Enterprise Engineering',
    ],
    spanFull: true,
    featured: false,
  },
];

export const workWithMePromises = [
  {
    id: 'on-time-handoff',
    iconKey: 'clock',
    title: 'Guaranteed On Time Handoff',
    description:
      'Strict milestone scheduling, weekly staging previews, and zero ghosting. We deploy when promised.',
  },
  {
    id: 'production-ready',
    iconKey: 'cog',
    title: 'Production Ready Systems',
    description:
      'No messy prototypes. Proven experience delivering institutional, healthcare, and regional government deployments (DOST Region 1, PCLU).',
  },
  {
    id: 'transparent-collaboration',
    iconKey: 'handshake',
    title: 'Direct & Transparent Collaboration',
    description:
      'Direct access without middleman agency overhead. Clear requirements, structured scopes, and transparent budget contracts.',
  },
  {
    id: 'best-tech-stack',
    iconKey: 'rocket',
    title: 'Best in Class Tech Stack',
    description:
      'Fast, scalable Next.js, React, Tailwind CSS, TypeScript, and local or cloud databases built for long term maintainability.',
  },
];

export const workProcessSteps = [
  { step: '01.', title: 'Discovery & Scope' },
  { step: '02.', title: 'Weekly Milestones & Demos' },
  { step: '03.', title: 'Handover & Guided Deployment' },
];

export const navLinks = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'seminars', label: 'Seminars' },
  { id: 'work-with-me', label: 'Work With Me' },
  { id: 'contact', label: 'Contact' },
];
