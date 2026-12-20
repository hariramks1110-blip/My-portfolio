// The assistant answers from the same data as the website (lib/data.js),
// so editing your details there updates the assistant too.
import {
  profile,
  stats,
  projects,
  skills,
  achievements,
  codingProfiles,
  education,
  certifications,
} from "./data";

const first = profile.name.split(" ")[0];

export const roles = [
  "CSE (AI & ML) student",
  "AI and computer vision builder",
  "Full-stack project developer",
  "Future software engineer",
];

export const suggestions = [
  "Tell me about yourself",
  "What projects has he built?",
  "What are his skills?",
  "Any achievements?",
  "How can I contact him?",
];

export const greeting = `Hi, I'm ${first}'s AI assistant. Ask me about his projects, skills, education or achievements, or tap a question below.`;

const list = (arr) =>
  arr.length < 2
    ? arr.join("")
    : arr.slice(0, -1).join(", ") + " and " + arr[arr.length - 1];

const intents = [
  {
    id: "greet",
    words: ["hi", "hello", "hey", "namaste", "vanakkam", "good morning", "good evening"],
    reply: () => ({
      text: `Hello! I can tell you about ${first}'s projects, skills, education, achievements and how to contact him. What would you like to know?`,
    }),
  },
  {
    id: "about",
    words: ["about", "yourself", "who", "introduce", "intro", "his background", "her background", "bio"],
    reply: () => ({
      text: `${profile.name} is a ${profile.degree} student at ${profile.college}, ${profile.years}, with a CGPA of ${education[0].score.replace("CGPA ", "")}. He builds AI and mobile projects that solve everyday problems, such as adaptive traffic signals and faster emergency response, and he practises problem solving on SkillRack, LeetCode and CodeChef.`,
      chips: ["What projects has he built?", "What are his skills?"],
    }),
  },
  {
    id: "projects",
    words: ["project", "projects", "built", "build", "made", "work", "portfolio", "experience"],
    reply: () => ({
      text: `He has built ${projects.length} projects: ${list(
        projects.map((p) => `${p.title} (${p.year})`)
      )}. ${projects
        .map((p) => `${p.title}: ${p.description}`)
        .join(" ")}`,
      chips: ["Tell me about AegisFlow AI", "Tell me about the emergency app"],
      scrollTo: "projects",
    }),
  },
  {
    id: "aegis",
    words: ["aegis", "aegisflow", "traffic", "yolo", "yolov8", "vehicle", "vehicles", "signal", "signals", "computer vision", "fastapi", "react", "websocket", "fsm", "congestion", "vision"],
    reply: () => {
      const p = projects.find((x) => /aegis/i.test(x.title));
      return {
        text: `${p.title}: ${p.subtitle.toLowerCase()}. ${p.description} ${p.highlights.join(" ")}`,
        chips: ["Tell me about the emergency app", "What are his skills?"],
        scrollTo: "projects",
      };
    },
  },
  {
    id: "emergency",
    words: ["emergency", "location", "flutter", "gps", "rural", "remote", "dart", "mobile"],
    reply: () => {
      const p = projects.find((x) => /emergency/i.test(x.title));
      return {
        text: `${p.title}, ${p.subtitle.toLowerCase()}. ${p.description} ${p.highlights.join(" ")}`,
        chips: ["Tell me about AegisFlow AI", "Any achievements?"],
        scrollTo: "projects",
      };
    },
  },
  {
    id: "skills",
    words: ["skill", "skills", "tech", "stack", "language", "languages", "technology", "technologies", "know", "tools", "programming", "python", "c++", "html", "javascript"],
    reply: () => ({
      text: `Here is his skill set. ${skills
        .map((g) => `${g.group}: ${list(g.items)}.`)
        .join(" ")}`,
      chips: ["What projects has he built?"],
      scrollTo: "skills",
    }),
  },
  {
    id: "education",
    words: ["education", "college", "study", "studying", "cgpa", "gpa", "degree", "school", "marks", "percentage", "qualification", "hsc", "ssc", "university"],
    reply: () => ({
      text: `${education
        .map((e) => `${e.level} at ${e.school}, ${e.score}, ${e.years}`)
        .join(". ")}.`,
      chips: ["Any certifications?"],
      scrollTo: "education",
    }),
  },
  {
    id: "achievements",
    words: ["achievement", "achievements", "award", "awards", "hackathon", "expo", "runner", "finalist", "win", "won", "prize", "recognition"],
    reply: () => ({
      text: `${list(
        achievements.map((a) => `${a.title} at ${a.detail} (${a.note.toLowerCase()})`)
      )}.`,
      chips: ["What projects has he built?"],
      scrollTo: "achievements",
    }),
  },
  {
    id: "coding",
    words: ["leetcode", "codechef", "skillrack", "coding", "problems", "dsa", "competitive", "algorithms", "practice", "rank"],
    reply: () => ({
      text: `He practises regularly. ${codingProfiles
        .map(
          (c) =>
            `${c.name}: ${c.value} ${c.unit}${c.extra ? ", " + c.extra : ""}.`
        )
        .join(" ")}`,
      scrollTo: "achievements",
    }),
  },
  {
    id: "certs",
    words: ["certification", "certifications", "certificate", "certificates", "course", "courses", "nptel", "infosys", "certified"],
    reply: () => ({
      text: `His certifications: ${list(
        certifications.map((c) => `${c.name} (${c.issuer})`)
      )}.`,
      scrollTo: "education",
    }),
  },
  {
    id: "contact",
    words: ["contact", "email", "mail", "phone", "reach", "call", "connect", "linkedin", "github", "message", "talk to him", "talk to her"],
    reply: () => ({
      text: `You can email him at ${profile.email}, or call ${profile.phone}. His GitHub and LinkedIn buttons are at the top of the page.`,
      scrollTo: "contact",
    }),
  },
  {
    id: "resume",
    words: ["resume", "cv", "download", "curriculum"],
    reply: () => ({
      text: "You can download his resume with the Download resume button at the top of the page.",
      action: "resume",
    }),
  },
  {
    id: "hire",
    words: ["hire", "hiring", "internship", "intern", "job", "opportunity", "why", "strength", "strengths", "fit", "available", "availability"],
    reply: () => ({
      text: `${first} is open to internships. He has built two working projects from idea to prototype, solves problems regularly on three coding platforms, and has been a hackathon finalist and project expo runner-up. The quickest way to reach him is email: ${profile.email}.`,
      chips: ["How can I contact him?", "What projects has he built?"],
      scrollTo: "contact",
    }),
  },
  {
    id: "thanks",
    words: ["thanks", "thank", "thankyou", "great", "nice", "awesome", "cool"],
    reply: () => ({
      text: "You're welcome! Ask me anything else about his work, or reach out to him directly by email.",
    }),
  },
  {
    id: "bye",
    words: ["bye", "goodbye", "see you", "later"],
    reply: () => ({
      text: `Thanks for visiting ${first}'s portfolio. Have a great day!`,
    }),
  },
];

const fallback = () => ({
  text: "I can answer questions about his projects, skills, education, achievements, coding profiles, certifications and contact details. Try one of the suggestions below.",
  chips: suggestions.slice(0, 3),
});

export function answer(question) {
  const q = " " + question.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim() + " ";
  if (q.trim().length === 0) return fallback();

  let best = null;
  let bestScore = 0;
  for (const intent of intents) {
    let score = 0;
    for (const w of intent.words) {
      if (q.includes(" " + w + " ")) score += w.includes(" ") ? 3 : 2;
      else if (w.length > 4 && q.includes(w)) score += 1;
    }
    // greetings and thanks should not beat a real topic
    if ((intent.id === "greet" || intent.id === "thanks") && score > 0) score -= 0.5;
    if (score > bestScore) {
      best = intent;
      bestScore = score;
    }
  }
  return best ? best.reply() : fallback();
}

export { stats };
