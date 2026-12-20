// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: "Hariram K S",
  role: "CSE (AI & ML) student",
  tagline:
    "AI and ML engineering student building intelligent systems that solve real-world problems, from adaptive traffic control to faster emergency response.",
  degree: "BE CSE (AI & ML)",
  college: "Sri Eshwar College of Engineering",
  years: "2025 – 2029",
  email: "hariram.ks2025aiml@sece.ac.in",
  phone: "+91 81370 42338",
  availability: "Open to internships",
  links: {
    github: "https://github.com/hariramks1110-blip",
    linkedin: "http://www.linkedin.com/in/hariram-k-s-41329836b",
    resume: "/resume.pdf",
  },
};

export const stats = [
  { value: "7.6", label: "CGPA in BE CSE (AI & ML)" },
  { value: "600+", label: "Problems solved on SkillRack" },
  { value: "2", label: "Projects built end to end" },
  { value: "2", label: "Hackathon and expo recognitions" },
];

export const about = [
  "I'm a Computer Science and Engineering student specialising in AI and Machine Learning at Sri Eshwar College of Engineering, Coimbatore, with a strong foundation in data structures and algorithms, Python and full-stack development.",
  "I focus on applying AI to practical problems. AegisFlow AI detects vehicles with YOLOv8, analyses traffic flow and adapts signal timing through a FastAPI and React system, and my Flutter emergency location app helps people in rural, low-connectivity areas share their live position when it matters most.",
  "I solve problems consistently on SkillRack (600+), LeetCode and CodeChef, and I have been a SelfE Hackathon finalist and Freshathon project expo runner-up. I'm looking for an internship in AI/ML or software development where I can contribute and keep learning.",
];

export const focus = [
  {
    title: "AI and computer vision",
    text: "Vehicle detection and traffic analysis with YOLOv8.",
  },
  {
    title: "Full-stack projects",
    text: "Python and FastAPI backends with React dashboards.",
  },
  {
    title: "Mobile apps",
    text: "Flutter and Dart apps built around real-world needs.",
  },
];

export const projects = [
  {
    title: "AegisFlow AI",
    subtitle: "Intelligent adaptive traffic management system",
    year: "2026",
    description:
      "An AI-powered system that detects vehicles in real time, analyses traffic flow and adapts signals to help reduce congestion.",
    highlights: [
      "Real-time vehicle detection using YOLOv8 and computer vision.",
      "Traffic flow analysis that drives adaptive signal control.",
      "FastAPI backend with WebSocket updates to a React and Vite interface.",
      "Signal behaviour managed with a finite state machine (FSM).",
    ],
    stack: [
      "Python",
      "YOLOv8",
      "FastAPI",
      "React.js",
      "Vite",
      "WebSocket",
      "Computer Vision",
      "FSM",
    ],
    github: "https://github.com/hariramks1110-blip/Aegisflow_Project.git",
  },
  {
    title: "Emergency Location Sharing System",
    subtitle: "For rural and remote areas",
    year: "2025",
    description:
      "A Flutter mobile app that supports faster emergency response in rural and low-connectivity areas by sharing the user's live location.",
    highlights: [
      "An emergency trigger starts GPS location capture straight away.",
      "Shares the user's real-time location so responders know where to go.",
      "Built with Flutter and Dart as a mobile-first experience.",
    ],
    stack: ["Flutter", "Dart", "GPS", "Mobile app"],
    github: "https://github.com/hariramks1110-blip/EmergencyLocationSharing",
  },
];

export const skills = [
  { group: "Programming", items: ["C", "C++", "Python"] },
  { group: "Core concepts", items: ["DSA", "OOP", "DBMS"] },
  { group: "Web", items: ["HTML5", "CSS", "JavaScript"] },
  { group: "Data science", items: ["Pandas", "NumPy", "Matplotlib"] },
  { group: "AI and mobile", items: ["YOLOv8", "Computer Vision", "Flutter"] },
  { group: "Tools", items: ["VS Code", "Git", "Canva", "Excel", "PowerPoint"] },
];

export const achievements = [
  {
    title: "Runner-up",
    detail: "Freshathon Project Expo",
    note: "College level",
  },
  {
    title: "Finalist",
    detail: "SelfE Hackathon",
    note: "4th edition",
  },
];

export const codingProfiles = [
  {
    name: "SkillRack",
    value: "600+",
    unit: "problems solved",
    extra: "408 bronze medals · Rank 26130",
    href: "https://www.skillrack.com/faces/resume.xhtml?id=557600&key=1b61a350f49486a2392febc7eac3f5cf29ad73f9",
  },
  {
    name: "LeetCode",
    value: "100+",
    unit: "problems solved",
    extra: "",
    href: "https://leetcode.com/u/Hariram_18/",
  },
  {
    name: "CodeChef",
    value: "80+",
    unit: "problems solved",
    extra: "",
    href: "", // add your CodeChef profile URL here
  },
];

export const education = [
  {
    level: "BE CSE (AI & ML)",
    school: "Sri Eshwar College of Engineering",
    score: "CGPA 7.6",
    years: "2025 – 2029",
  },
  {
    level: "Class XII",
    school: "Muthusamy Gounder Matric Hr. Sec. School",
    score: "89%",
    years: "2024 – 2025",
  },
  {
    level: "Class X",
    school: "St. Francis Central School",
    score: "60%",
    years: "2023 – 2024",
  },
];

export const certifications = [
  { name: "Joy of Computing using Python", issuer: "NPTEL" },
  { name: "C Training", issuer: "EduPyramids" },
  { name: "Data Structures in C (hands-on)", issuer: "SkillRack" },
  { name: "C Programming Basics", issuer: "Infosys" },
  { name: "HTML5, CSS and JavaScript", issuer: "Infosys Springboard" },
];
