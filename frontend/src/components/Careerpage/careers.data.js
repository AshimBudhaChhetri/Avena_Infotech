// Minimal shape you can grow later (or swap with API)
export const JOBS = [
  {
    id: 1,
    company: "Avena Info Tech – Software",
    title: "Full-Stack Engineer (React/Node)",
    posted: "2 days ago",
    tags: ["Full Time", "Mid Level", "Web & Mobile"],
    deadline: "Nov 22, 2025",
    logo: "", // optional path
  },
  {
    id: 2,
    company: "Avena Info Tech – Cloud & DevOps",
    title: "DevOps / Cloud Engineer (AWS)",
    posted: "3 days ago",
    tags: ["Full Time", "Mid–Senior", "CI/CD & Infra"],
    deadline: "Nov 25, 2025",
    logo: "",
  },
  {
    id: 3,
    company: "Avena Info Tech – Networks",
    title: "Network Engineer (Switching/Routing)",
    posted: "5 days ago",
    tags: ["Full Time", "Mid Level", "Cabling & Rack"],
    deadline: "Nov 28, 2025",
    logo: "",
  },
  {
    id: 4,
    company: "Avena Info Tech – Security & CCTV",
    title: "Field Technician (CCTV & Access Control)",
    posted: "1 week ago",
    tags: ["Full Time", "Entry–Mid", "On-Site Installation"],
    deadline: "Dec 02, 2025",
    logo: "",
  },
  {
    id: 5,
    company: "Avena Info Tech – Support",
    title: "IT Support Specialist",
    posted: "6 days ago",
    tags: ["Full Time", "Entry Level", "Helpdesk & OS"],
    deadline: "Nov 29, 2025",
    logo: "",
  },
  {
    id: 6,
    company: "Avena Info Tech – Solutions",
    title: "Business Development Manager (B2B)",
    posted: "3 days ago",
    tags: ["Full Time", "Mid–Senior", "Solutions Sales"],
    deadline: "Dec 05, 2025",
    logo: "",
  },
];

// Detailed fields kept in a map for O(1) lookup
export const JOB_DETAILS = {
  1: {
    jobType: "Full Time",
    level: "Mid Level",
    posted: "2 days ago",
    seats: 2,
    category: "Web & Mobile",
    deadline: "2025-11-22",
    website: "https://example.com",
    overviewNote:
      "Build secure, scalable web apps with React/Next.js and Node.js. Work closely with design and DevOps to ship reliable features.",
    description:
      "You will design and implement high-quality user interfaces and APIs for Avena’s enterprise products...",
    qualifications: [
      "Bachelor’s in Computer Science/Engineering or equivalent practical experience.",
      "2+ years professional experience with React and Node.js.",
      "Solid Git workflow and code-review practices.",
    ],
    responsibilities: [
      "Implement responsive, accessible UI with React/Next.js.",
      "Design and maintain REST/GraphQL APIs with Node.js.",
      "Integrate CI/CD pipelines and observability hooks with DevOps.",
      "Write tests (unit/integration) and maintain documentation.",
    ],
    skills: ["React, Next.js, TypeScript", "Node.js, Express, REST/GraphQL", "SQL/NoSQL", "Git, CI/CD, Docker basics"],
  },
  // 2..6 -> add as needed
};

// Helpers
export const findJobBaseById = (id) => JOBS.find((j) => Number(j.id) === Number(id)) || null;
export const findJobDetailById = (id) => JOB_DETAILS[id] || null;
