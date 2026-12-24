import habitLeafImg from "../assets/habitLeaf.webp";
import destinationsImg from "../assets/destinations.webp";
import mediumImg from "../assets/medium.webp";
import apiForgeImg from "../assets/Api_Forge.webp";
import profilePhoto from "../assets/mahendra.jpg";

import htmlIcon from "../assets/html.svg";
import cssIcon from "../assets/css.svg";
import jsIcon from "../assets/javascript.svg";
import reactIcon from "../assets/reactjs.svg";
import reactNativeIcon from "../assets/reactnative.svg";
import tailwindIcon from "../assets/tailwind.svg";
import tsIcon from "../assets/typescript.svg";
import nodeIcon from "../assets/nodejs.svg";
import expressIcon from "../assets/express.svg";
import mongoIcon from "../assets/mongodb.svg";
import postgresIcon from "../assets/postgresql.svg";
import prismaIcon from "../assets/prisma.svg";
import firebaseIcon from "../assets/firebase.svg";
import githubIcon from "../assets/github.svg";
import vscodeIcon from "../assets/vscode.svg";
import postmanIcon from "../assets/postman.svg";

// Central source of truth for all portfolio content.
// When custom domain drowsy.in is connected on AWS Amplify, update SITE_URL here,
// in index.html, and in generate-sitemap.cjs.
export const SITE_URL = "https://portfolio-mvmhgf.amplify.app";

export const PROFILE = {
  name: "Mahendra Kumar Sahu",
  shortName: "Mahendra",
  initials: "MK",
  nickname: "Mahi",
  location: "Greater Noida, UP · Ranchi, India",
  availability: "Founding Full-Stack Intern @ Velora · Inven8",
  roles: [
    "Founding Full-Stack Developer Intern",
    "MERN Stack & Product Engineer",
    "End-to-End Web Architect",
  ],
  tagline:
    "Sole full-stack developer building products from database to pixel at Velora (Inven8 Technologies). I craft refined, high-performance digital experiences with luxury-grade polish.",
  aboutHeading: "Engineering products end-to-end with precision and taste",
  aboutParagraphs: [
    "Currently working as a Founding Full-Stack Developer Intern at Velora (Inven8 Technologies) in Greater Noida, where I operate as the sole developer — owning product architecture, frontend craft, backend APIs, databases, and production deployments.",
    "Before this, I shipped multiple MERN stack platforms and competed in hackathons. I care deeply about clean code, tactile user interfaces, and turning ambitious ideas into reliable software.",
  ],
  badges: [
    "Greater Noida, UP",
    "Velora · Inven8 Technologies",
    "Remote Friendly",
  ],
  photo: profilePhoto,
  email: "mahendrakrsahu9@gmail.com",
  resumeViewUrl:
    "https://drive.google.com/file/d/1yoiP94H3nz0-eS-GVStDuSBOEwvrDN7V/view?usp=drive_link",
  resumeDownloadUrl:
    "https://drive.google.com/uc?export=download&id=1yoiP94H3nz0-eS-GVStDuSBOEwvrDN7V",
  resumeFileName: "Mahendra_Kumar_Sahu_Resume.pdf",
  socials: {
    github: "https://github.com/mahi-in9",
    linkedin: "https://www.linkedin.com/in/mahendra-kumar-0a821b215/",
    instagram: "https://www.instagram.com/mahi.the_great/",
  },
  contactScriptUrl:
    "https://script.google.com/macros/s/AKfycbxZz2vQovQsJTznAHIws8A5SQAiPIo05Nv0k4RtQ9iygbP2PuTXJ3WvGr_2lvaOumsR/exec",
  scheduleApiUrl: "https://portfolioa-1.onrender.com",
};

export const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

export const EXPERIENCE = [
  {
    id: "velora-inven8",
    role: "Founding Full-Stack Developer Intern",
    badge: "Sole Developer",
    company: "Velora · Inven8 Technologies",
    location: "Golden-I, Techzone 4, Greater Noida, Uttar Pradesh",
    period: "Oct 2026 — Present",
    current: true,
    summary:
      "Leading complete product engineering as the sole developer — taking web and mobile products from concept and UI design to REST APIs, PostgreSQL/Prisma data modeling, and cloud deployment.",
    highlights: [
      "Architecting and shipping full-stack web & mobile apps with React, React Native, Node.js, and Express",
      "Designing relational database schemas, migrations, and type-safe queries with PostgreSQL and Prisma ORM",
      "Owning feature scoping, authentication flows, performance tuning, third-party integrations, and production releases",
    ],
    technologies: [
      "React",
      "React Native",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "MongoDB",
      "Tailwind CSS",
      "AWS",
    ],
  },
];

export const STATS = [
  { number: "0 → 1", label: "Solo Product Ownership" },
  { number: "4+", label: "Featured Projects" },
  { number: "15+", label: "Core Technologies" },
  { number: "3+", label: "Hackathons Joined" },
];

export const SKILL_CATEGORIES = [
  {
    id: "frontend",
    label: "Frontend & Mobile",
    skills: [
      { name: "React", icon: reactIcon, level: "Primary" },
      { name: "React Native", icon: reactNativeIcon, level: "Production" },
      { name: "JavaScript", icon: jsIcon, level: "Primary" },
      { name: "TypeScript", icon: tsIcon, level: "Growing" },
      { name: "Tailwind CSS", icon: tailwindIcon, level: "Primary" },
      { name: "HTML5", icon: htmlIcon, level: "Core" },
      { name: "CSS3", icon: cssIcon, level: "Core" },
    ],
  },
  {
    id: "backend",
    label: "Backend & Data",
    skills: [
      { name: "Node.js", icon: nodeIcon, level: "Primary" },
      { name: "Express.js", icon: expressIcon, level: "Primary" },
      { name: "PostgreSQL", icon: postgresIcon, level: "Production" },
      { name: "Prisma ORM", icon: prismaIcon, level: "Production" },
      { name: "MongoDB", icon: mongoIcon, level: "Primary" },
      { name: "Firebase", icon: firebaseIcon, level: "Working" },
    ],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    skills: [
      { name: "GitHub", icon: githubIcon, level: "Daily" },
      { name: "VS Code", icon: vscodeIcon, level: "Daily" },
      { name: "Postman", icon: postmanIcon, level: "Daily" },
    ],
  },
];

export const SERVICES = [
  {
    id: "fullstack",
    iconKey: "layers",
    title: "Full-Stack Product Builds",
    description:
      "Complete 0-to-1 web applications with clean architecture, authentication, database design, and cloud deployment.",
    features: [
      "React & React Native Apps",
      "REST APIs & JWT Auth",
      "PostgreSQL, Prisma & MongoDB",
      "AWS Amplify & CI Setup",
    ],
    inquirySubject: "Full-Stack Product Inquiry",
  },
  {
    id: "frontend",
    iconKey: "code",
    title: "Bespoke UI & 3D Motion",
    description:
      "High-craft, responsive interfaces featuring silky spring physics, subtle 3D depth, and dark/light elegance.",
    features: [
      "Luxury Visual Polish",
      "Physics-Based 3D Cards",
      "Mobile-First Precision",
      "SEO & Core Web Vitals",
    ],
    inquirySubject: "Frontend / UI Craft Inquiry",
  },
  {
    id: "backend",
    iconKey: "server",
    title: "APIs & Backend Systems",
    description:
      "Secure Node.js and Express backends engineered with schema validation, clean contracts, and scalability in mind.",
    features: [
      "Multi-Tenant Architecture",
      "API Keys & Validation",
      "Third-Party Integrations",
      "Postman Documentation",
    ],
    inquirySubject: "Backend / API Architecture Inquiry",
  },
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All Work" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "frontend", label: "Frontend & Web" },
];

export const PROJECTS = [
  {
    id: "api-forge",
    title: "API Forge",
    tagline: "Multi-tenant API management & analytics platform",
    description:
      "A multi-tenant API management platform for creating, securing, and monitoring APIs with API keys, JWT authentication, schema validation, and analytics.",
    highlights: [
      "Multi-tenant workspace architecture with role-aware access",
      "API key generation, JWT authentication, and request schema validation",
      "Centralized monitoring and usage analytics dashboard",
    ],
    technologies: [
      "React + Vite",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    image: apiForgeImg,
    liveUrl: "https://api-forge-theta.vercel.app/",
    githubUrl: "https://github.com/mahi-in9/ApiForge",
    category: "fullstack",
    featured: true,
  },
  {
    id: "habitleaf",
    title: "HabitLeaf",
    tagline: "Calm productivity & daily habit tracker",
    description:
      "A full-stack productivity app built to help users create, track, and stay consistent with daily habits through a clean interface.",
    highlights: [
      "Create and manage daily habit routines with clear progress feedback",
      "Clean, responsive Tailwind CSS interface for desktop and mobile",
      "Persistent backend powered by Express and MongoDB",
    ],
    technologies: ["React + Vite", "Tailwind CSS", "Express", "MongoDB"],
    image: habitLeafImg,
    liveUrl: "https://habit-leaf-one.vercel.app/",
    githubUrl: "https://github.com/mahi-in9/HabitLeaf",
    category: "fullstack",
    featured: true,
  },
  {
    id: "destination-recommender",
    title: "Destination Recommendation Platform",
    tagline: "Personalized travel discovery web app",
    description:
      "A travel platform that recommends destinations tailored to user preferences, backed by Firebase authentication and data storage.",
    highlights: [
      "Preference-based destination filtering and discovery flow",
      "Firebase-powered backend and responsive UI",
      "Built collaboratively with a focus on clean navigation",
    ],
    technologies: ["React + Vite", "Tailwind CSS", "Firebase"],
    image: destinationsImg,
    liveUrl: "https://destinationrecommendationplatform.netlify.app/",
    githubUrl:
      "https://github.com/mahi-in9/B46-RCT-12_DestinationRecommendationPlatform_Travel",
    category: "frontend",
    featured: false,
  },
  {
    id: "medium-clone",
    title: "Medium Clone",
    tagline: "Editorial blogging platform with clean reading UX",
    description:
      "A Medium-inspired blog application featuring a distraction-free reading layout and secure Firebase login flow.",
    highlights: [
      "Minimal reading and writing layout inspired by Medium",
      "Secure user authentication powered by Firebase",
      "Built with pure HTML, CSS, and vanilla JavaScript",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Firebase"],
    image: mediumImg,
    liveUrl: "https://fabulous-begonia-c98fec.netlify.app/",
    githubUrl: "https://prajakta811.github.io/WEB_017-Code-Surgeons/",
    category: "frontend",
    featured: false,
  },
];

export const ACHIEVEMENTS = [
  {
    id: "xto10x-masai",
    title: "xto10x Hackathon by Masai",
    issuer: "Masai School",
    date: "January 2025",
    description:
      "Participated in the xto10x Hackathon, collaborating under tight deadlines to design, build, and ship a working solution.",
    link: "https://certs.masaischool.com/certificate/xto10jan_fs40_405636",
  },
];

export const CHATBOT_SUGGESTIONS = [
  "Current internship?",
  "What are his skills?",
  "Show his projects",
  "How to contact?",
];

export function downloadResume() {
  window.open(PROFILE.resumeViewUrl, "_blank", "noopener,noreferrer");
  const link = document.createElement("a");
  link.href = PROFILE.resumeDownloadUrl;
  link.setAttribute("download", PROFILE.resumeFileName);
  document.body.appendChild(link);
  link.click();
  link.remove();
}
