export interface Project {
  title: string;
  description: string;
  role: string;
  tags: string[];
  liveUrl?: string;
  githubUrl: string;
  accent: string;
  badge: string;
}

export interface Experience {
  period: string;
  location: string;
  role: string;
  organization: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  highlight?: string;
}

export interface SkillItem {
  name: string;
  level: "frequent" | "occasional" | "exploring";
}

export interface ToolItem {
  name: string;
  category: string;
}

export const profile = {
  name: "I Kadek Dillon Satria Prabawa",
  shortName: "Dillon Prabawa",
  initials: "DP",
  role: "Informatics Student",
  track: "Knowledge Discovery & Management",
  university: "Udayana University",
  bio: "Udayana University Informatics student majoring in Knowledge Discovery and Management, with hands-on experience in data analysis, recommendation systems, and Python development. Driven by a passion for visual design and interactive web engineering, I focus on turning complex datasets into intuitive, user-friendly digital products.",
  email: "prabawa.24141@student.unud.ac.id",
  phone: "(+62) 857 3730 5667",
  address: "Mengwi, Badung, Bali",
  socials: [
    {
      label: "GitHub",
      handle: "@Natt234",
      url: "https://github.com/Natt234",
    },
    {
      label: "LinkedIn",
      handle: "dillon-prabawa-b1235a330",
      url: "https://www.linkedin.com/in/dillon-prabawa-b1235a330",
    },
    {
      label: "Instagram",
      handle: "@dylnn_prabawa",
      url: "https://instagram.com/dylnn_prabawa",
    },
  ],
  languages: [
    { name: "Indonesian", level: "Native proficiency (C2)", code: "ID" },
    { name: "English", level: "Professional working proficiency (B2)", code: "EN" },
  ],
};

export const projects: Project[] = [
  {
    title: "Kuliner KNN",
    description:
      "A culinary recommendation system based on location, price, rating, and category for young adults in Jabodetabek and Bandung.",
    role: "Frontend & QA",
    tags: ["Python", "Jupyter Notebook", "Streamlit", "KNN"],
    liveUrl: "https://kuliner-knn.streamlit.app/",
    githubUrl: "https://github.com/Kulacinos/kuliner-knn",
    accent: "from-indigo-500/20 via-blue-500/15 to-violet-500/20",
    badge: "Recommendation System",
  },
  {
    title: "3D Vinyl Archive",
    description:
      "An interactive 3D vinyl record collection shelf built with smooth WebGL rendering and modern responsive UI.",
    role: "Sole Full-Stack Developer",
    tags: ["TypeScript", "Three.js", "React 18", "Tailwind CSS"],
    liveUrl: "https://vinyl-shelf-3d-pxfl.vercel.app/",
    githubUrl: "https://github.com/Natt234/vinyl-shelf-3d",
    accent: "from-violet-500/20 via-purple-500/15 to-indigo-500/20",
    badge: "Interactive 3D Web",
  },
  {
    title: "PCA & Fuzzy C-Means Clustering",
    description:
      "Data mining and unsupervised learning pipeline combining Principal Component Analysis (PCA) dimensionality reduction with Fuzzy C-Means (FCM) clustering.",
    role: "Data & ML Developer",
    tags: ["Python", "PCA", "Fuzzy C-Means", "Data Mining"],
    githubUrl: "https://github.com/Natt234/Project-_PCA_FCM",
    accent: "from-sky-500/20 via-indigo-500/15 to-cyan-500/20",
    badge: "Knowledge Discovery",
  },
];

export const experiences: Experience[] = [
  {
    period: "Feb – May 2026",
    location: "Jimbaran",
    role: "Creative & Sponsorship Team Member",
    organization: "SUPREMASI XIX",
    description:
      "Collaborated on designing visual assets and promotional materials while reaching out to potential partners to secure event funding and sponsorships.",
  },
  {
    period: "April 2024",
    location: "Jimbaran",
    role: "Participation",
    organization: "Focus Group Discussion 2024",
    description:
      "Actively contributed to academic and student-led discussions, sharing insights on technology trends and collaborative problem-solving.",
  },
];

export const educations: Education[] = [
  {
    institution: "Udayana University",
    degree: "Bachelor's Degree in Informatics (Undergraduate Student)",
    period: "Sept. 2024 – Expected 2028",
    highlight: "GPA: 3.89 / 4.00",
  },
  {
    institution: "SMA N 1 Kuta Utara",
    degree: "High School Graduate",
    period: "July 2020 – June 2023",
  },
];

export const skillGroups: {
  section: string;
  categories: { label: string; items: SkillItem[] }[];
}[] = [
  {
    section: "Languages",
    categories: [
      {
        label: "FE related",
        items: [
          { name: "TypeScript", level: "frequent" },
          { name: "JavaScript", level: "frequent" },
        ],
      },
      {
        label: "BE related",
        items: [{ name: "PHP", level: "occasional" }],
      },
      {
        label: "General",
        items: [
          { name: "Python", level: "frequent" },
          { name: "Java", level: "occasional" },
          { name: "C", level: "occasional" },
        ],
      },
    ],
  },
  {
    section: "Technologies",
    categories: [
      {
        label: "UI related",
        items: [{ name: "Tailwind CSS", level: "frequent" }],
      },
      {
        label: "FE related",
        items: [
          { name: "React", level: "frequent" },
          { name: "Three.js", level: "occasional" },
        ],
      },
      {
        label: "BE related",
        items: [
          { name: "Node.js", level: "frequent" },
          { name: "Laravel", level: "occasional" },
          { name: "MySQL", level: "frequent" },
          { name: "PostgreSQL", level: "occasional" },
          { name: "NoSQL", level: "occasional" },
        ],
      },
    ],
  },
  {
    section: "Currently Exploring",
    categories: [
      {
        label: "General",
        items: [
          { name: "Ruby", level: "exploring" },
          { name: "Motion", level: "exploring" },
        ],
      },
    ],
  },
];

export const tools: ToolItem[] = [
  { name: "VS Code", category: "Code editor" },
  { name: "Vercel", category: "Cloud deployment" },
  { name: "GitHub", category: "Git repository" },
  { name: "Laragon", category: "Local server" },
  { name: "Figma", category: "UI & prototyping" },
  { name: "Supabase", category: "BaaS & Database" },
  { name: "MySQL", category: "SQL database" },
  { name: "Streamlit", category: "Open source library" },
  { name: "Android Studio", category: "Mobile development" },
  { name: "Apache NetBeans", category: "Java Desktop Apps" },
  { name: "Wokwi", category: "IoT simulator" },
  { name: "Blynk", category: "IoT platform" },
];
