/**
 * ALL PORTFOLIO CONTENT LIVES HERE.
 * Edit this file to change text, projects, links and section order.
 * Leave a field empty ('' or []) and the related UI hides itself.
 */
import {
  Briefcase, Compass, Cpu, Eye, Factory, GraduationCap, Hand, Lightbulb, CloudRain,
  Thermometer, Users, Shield, Sparkles, ClipboardList, Newspaper, Rocket, School, Wrench,
  type LucideIcon,
} from 'lucide-react';

export const profile = {
  name: 'NANDHINI MARI M',
  firstLine: 'NANDHINI',
  secondLine: 'MARI M',
  tagline: ['Creative Mind', 'Technology', 'Innovation'],
  intro:
    'Final-year Electrical and Electronics Engineering student. I like building meaningful projects, exploring new technologies and taking part in innovation challenges.',
  college: 'Thiagarajar College of Engineering, Madurai',
  degreeShort: 'B.E. EEE',
  years: '2023–2027',
  cgpa: '8.74/10',
  /** Put a portrait at public/images/profile.jpg, then set this to '/images/profile.jpg' */
  photo: 'nandhini-portfolio/public/images/Photograph.jpeg',
  /** Put a PDF at public/resume.pdf, then set this to '/resume.pdf' (button hides while empty) */
  resume: 'https://drive.google.com/file/d/1OssoPcVLbIzxJQDOeojPl-hxa2rNADS7/view?usp=sharing',
};

/** Fill these in. Only the ones you provide are shown in the Contact section. */
export const contact = {
  email: 'nandhinimarism@gmail.com',
  linkedin: 'https://linkedin.com/in/nandhini-mari', // full URL, e.g. https://www.linkedin.com/in/your-id
  github: 'https://github.com/nandhinimarism', // full URL, e.g. https://github.com/your-id
};

export type SectionId = 'projects' | 'journey' | 'skills' | 'leadership' | 'achievements';

export const sectionMeta: Record<SectionId, { label: string }> = {
  projects: { label: 'Projects' },
  journey: { label: 'Journey' },
  skills: { label: 'Skills' },
  leadership: { label: 'Leadership' },
  achievements: { label: 'Achievements' },
};

export type ProfileId = 'recruiter' | 'engineer' | 'innovator' | 'explorer';

export const viewerProfiles: {
  id: ProfileId; name: string; blurb: string; icon: LucideIcon; color: string; order: SectionId[];
}[] = [
  { id: 'recruiter', name: 'Recruiter', blurb: 'Journey and leadership first', icon: Briefcase, color: '#7CFF6B',
    order: ['journey', 'leadership', 'projects', 'skills', 'achievements'] },
  { id: 'engineer', name: 'Engineer', blurb: 'Projects and skills first', icon: Cpu, color: '#FF3B4F',
    order: ['projects', 'skills', 'journey', 'leadership', 'achievements'] },
  { id: 'innovator', name: 'Innovator', blurb: 'Challenges and projects first', icon: Rocket, color: '#F1F4EF',
    order: ['achievements', 'projects', 'skills', 'journey', 'leadership'] },
  { id: 'explorer', name: 'Explorer', blurb: 'The full story, start to end', icon: Compass, color: '#7CFF6B',
    order: ['projects', 'journey', 'skills', 'leadership', 'achievements'] },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  short: string;
  blurb: string;
  highlights: string[];
  stack: string[];
  accent: 'volt' | 'crimson' | 'bone';
  icon: LucideIcon;
  /** Optional poster image, e.g. '/images/goniosafe.jpg' (placed in public/images) */
  image?: string;
  /** Optional links, e.g. { label: 'GitHub', href: 'https://...' } */
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: 'goniosafe',
    title: 'GonioSafe Dual Pod',
    category: 'Healthcare',
    short: 'Automated disinfection, drying and storage for gonioscopic lenses.',
    blurb:
      'GonioSafe Dual Pod is an automated system that disinfects, dries and stores gonioscopic lenses, so the whole lens-care cycle happens in one unit.',
    highlights: ['Automated disinfection', 'Automated drying', 'Storage for gonioscopic lenses', 'Dual-pod design'],
    stack: ['Automation'],
    accent: 'volt', icon: Eye, links: [],
  },
  {
    id: 'heat-vest',
    title: 'Smart Heat-Stroke Prevention Vest',
    category: 'Wearable',
    short: 'Wearable cooling with temperature and emergency monitoring.',
    blurb:
      'A wearable vest that cools the wearer while monitoring temperature and watching for emergencies, built to help prevent heat stroke.',
    highlights: ['Wearable cooling system', 'Temperature monitoring', 'Emergency monitoring'],
    stack: ['Wearable', 'Monitoring'],
    accent: 'crimson', icon: Thermometer, links: [],
  },
  {
    id: 'lifi',
    title: 'Li-Fi Communication',
    category: 'Communication',
    short: 'Visible light communication with an LED and a photodiode.',
    blurb:
      'A visible light communication setup that sends data using an LED and receives it with a photodiode, including messaging in Morse code.',
    highlights: ['LED transmitter', 'Photodiode receiver', 'Morse code messaging'],
    stack: ['LED', 'Photodiode', 'Morse code'],
    accent: 'bone', icon: Lightbulb, links: [],
  },
  {
    id: 'ecosim',
    title: 'EcoSim.Flow',
    category: 'Simulation',
    short: 'A smart factory simulator in Java, React.js and Three.js.',
    blurb:
      'EcoSim.Flow is a smart factory simulator built with Java, React.js and Three.js.',
    highlights: ['Smart factory simulation', 'Built with Java and React.js', '3D graphics with Three.js'],
    stack: ['Java', 'React.js', 'Three.js'],
    accent: 'volt', icon: Factory, links: [],
  },
  {
    id: 'gesture-surfers',
    title: 'Gesture-Controlled Subway Surfers',
    category: 'Computer vision',
    short: 'Play Subway Surfers with hand gestures instead of a keyboard.',
    blurb:
      'A computer vision project that reads hand gestures from a camera and turns them into game controls for Subway Surfers.',
    highlights: ['Hand tracking with MediaPipe', 'Camera input with OpenCV', 'Game control with PyAutoGUI'],
    stack: ['Python', 'MediaPipe', 'OpenCV', 'PyAutoGUI'],
    accent: 'crimson', icon: Hand, links: [],
  },
  {
    id: 'rain-guard',
    title: 'Automatic Rain Detection and Cloth Protection System',
    category: 'Embedded',
    short: 'An Arduino-based system that protects clothes when rain starts.',
    blurb:
      'An Arduino-based system that detects rain and automatically protects clothes left outside.',
    highlights: ['Automatic rain detection', 'Automatic cloth protection', 'Arduino-based control'],
    stack: ['Arduino'],
    accent: 'bone', icon: CloudRain, links: [],
  },
];

export interface TimelineItem {
  id: string; title: string; org: string; icon: LucideIcon;
  period?: string; badge?: string; note?: string;
}

export const education: TimelineItem[] = [
  { id: 'hs', title: 'Higher Secondary (12th)', org: 'TVS Higher Secondary School', icon: School, badge: '94%' },
  { id: 'be', title: 'B.E. Electrical and Electronics Engineering', org: 'Thiagarajar College of Engineering, Madurai',
    icon: GraduationCap, period: '2023–2027', badge: 'CGPA 8.74/10' },
];

export const experience: TimelineItem[] = [
  { id: 'tantransco', title: 'In-Plant Training', org: 'TANTRANSCO', icon: Wrench },
  { id: 'quantanics', title: 'Embedded Systems and IoT Internship', org: 'Quantanics Techserv', icon: Cpu },
];

export interface SkillGroup { id: string; title: string; skills: { name: string; keys?: string[] }[] }

/** `keys` match project stack tags, so a skill chip can link to the projects that use it. */
export const skillGroups: SkillGroup[] = [
  { id: 'programming', title: 'Programming', skills: [{ name: 'C' }, { name: 'Java', keys: ['Java'] }, { name: 'Python', keys: ['Python'] }] },
  { id: 'simulation', title: 'Simulation', skills: [{ name: 'MATLAB' }, { name: 'Multisim' }, { name: 'eSim' }] },
  { id: 'iot', title: 'IoT and cloud', skills: [{ name: 'MQTT' }, { name: 'Cloud Fundamentals' }] },
  { id: 'tools', title: 'Dev tools', skills: [{ name: 'Arduino IDE', keys: ['Arduino'] }, { name: 'VS Code' }] },
];

export const leadership: { id: string; role: string; org: string; icon: LucideIcon }[] = [
  { id: 'ietsc', role: 'Project Coordinator', org: 'IETSC', icon: ClipboardList },
  { id: 'eee', role: 'Secretary', org: 'EEE Association', icon: Users },
  { id: 'iaemp', role: 'General Reporter', org: 'IAEMP', icon: Newspaper },
  { id: 'ncc', role: 'NCC Cadet, Lance Corporal', org: 'National Cadet Corps', icon: Shield },
  { id: 'placement', role: 'Placement Representative', org: 'EEE Department', icon: Sparkles },
];

/** Add real entries only. Example: { id: 'x', title: '...', event: '...', note: '...' } */
export const achievements: { id: string; title: string; event: string; note?: string }[] = [];
