/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT YOUR PORTFOLIO HERE
 * ─────────────────────────────────────────────────────────────
 * Everything you see on the website comes from this one file.
 * You never need to touch the files in src/components.
 *
 *  • Change text between the quotes.
 *  • To add an item, copy one { ... } block and paste it below.
 *  • To remove an item, delete its { ... } block.
 *  • Leave a list empty ( [] ) and that whole section disappears
 *    from the page and the navigation bar.
 *  • Leave a link as "" (or delete the line) and its icon/button
 *    is hidden, so you never ship a broken link.
 */

// ── Types (you can ignore this part) ─────────────────────────

export interface Project {
  title: string;
  description: string;
  tech: string[];
  /** Optional. Link to the source code, e.g. "https://github.com/you/repo" */
  github?: string;
  /** Optional. Link to the live site or demo. */
  live?: string;
}

export interface Experience {
  role: string;
  company: string;
  /** e.g. "May 2025 – Jul 2025" */
  period: string;
  points: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  /** Optional, e.g. "CGPA: 8.5 / 10" */
  grade?: string;
  points?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Achievement {
  title: string;
  /** Optional. Who awarded it, e.g. "NPTEL" or "VTU" */
  issuer?: string;
  /** Optional, e.g. "2026" */
  year?: string;
  /** Optional one-line detail */
  detail?: string;
}

// ── Basics ───────────────────────────────────────────────────

export const site = {
  name: "Chirag Garg",
  role: "B.Tech Computer Science student",

  /** Shown under your name on the home section. Keep it to 2–3 sentences. */
  summary:
    "I'm a computer science student at BMS College of Engineering, Bengaluru. " +
    "I enjoy building small, well-structured programs and working through data structures, " +
    "databases and object-oriented design. I'm looking for internships where I can learn from a team and ship real work.",

  /**
   * Phrases typed out one after another under your headline
   * ("Currently focused on …"). Use [] to hide the line.
   */
  focus: [
    "data structures in Java",
    "SQL and database design",
    "data analysis with Python",
    "building for the web with HTML and CSS",
  ],

  /** Small availability line with a pulsing dot above your name. "" hides it. */
  status: "Open to internships",

  /** Used for the browser tab title and link previews. */
  metaDescription:
    "Portfolio of Chirag Garg, a B.Tech computer science student: projects, skills and education.",

  /**
   * Profile photo. Put the image in the /public folder and set the file name,
   * e.g. "/me.jpg". Leave as "" to show no photo.
   */
  photo: "/portrait.jpg",

  /**
   * Background photo for the Contact section (wide images work best).
   * Put it in /public and set the file name. Leave "" for a plain section.
   */
  contactPhoto: "/contact.jpg",

  /**
   * Resume. Put your PDF in the /public folder and set the file name,
   * e.g. "/resume.pdf". Leave as "" to hide the Resume button.
   */
  resume: "",

  email: "gargc6520@gmail.com",

  /** Leave "" to hide a link. */
  github: "",
  linkedin: "https://www.linkedin.com/in/chirag-garg-03812b317/",

  /**
   * Theme a first-time visitor sees: "dark", "light", or "system" (follow their device).
   * Visitors can still switch with the sun/moon button, and their choice is remembered.
   */
  defaultTheme: "dark" as "dark" | "light" | "system",
};

// ── Skills ───────────────────────────────────────────────────

export const skills: SkillGroup[] = [
  { category: "Languages", items: ["Java", "Python", "C", "SQL", "HTML", "CSS"] },
  { category: "Databases", items: ["MySQL"] },
  {
    category: "Core subjects",
    items: ["Data structures", "DBMS", "Object-oriented programming"],
  },
  { category: "Tools", items: ["Python", "C"] },
];

// ── Projects ─────────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: "Nisca Enterprises ERP",
    description:
      "A wholesale management web app with VAT invoicing, multi-warehouse stock, purchase orders and returns. " +
      "Database triggers prevent overselling and log every stock change, and 18 SQL reports show their own queries.",
    tech: ["Python", "Flask", "SQL", "SQLite", "JavaScript"],
    github: "https://github.com/Gargchirag23/nisca-erp",
    live: "https://nisca-erp.vercel.app",
  },
  {
    title: "E-commerce data analysis",
    description:
      "Exploratory analysis of an online store's order data: cleaning the dataset, " +
      "summarising sales by category and customer, and presenting the findings in a notebook.",
    tech: ["Python", "Google Colab"],
    // github: "https://github.com/your-username/your-repo",
    // live: "https://example.com",
  },
  {
    title: "Employee database (SQL)",
    description:
      "A relational schema for employees, departments and projects, with queries covering " +
      "joins, aggregates, sub-queries and incentive calculations.",
    tech: ["MySQL", "SQL"],
  },
];

// ── Education ────────────────────────────────────────────────

export const education: Education[] = [
  {
    degree: "B.Tech in Computer Science and Engineering",
    institution: "BMS College of Engineering, Bengaluru (affiliated to VTU)",
    period: "2025 – 2029",
    // grade: "CGPA: 0.0 / 10",
    points: [
      "Coursework: Data Structures, DBMS, Object-Oriented Programming with Java, Digital Logic Design",
    ],
  },
  {
    degree: "Class 12",
    institution: "Modern Indian School",
    period: "2025",
    grade: "80%",
  },
  {
    degree: "Class 10",
    institution: "Modern Indian School",
    period: "2023",
    grade: "85%",
  },
];

// ── Achievements & certifications ────────────────────────────
// Empty on purpose: hidden until you add something.

export const achievements: Achievement[] = [
  // {
  //   title: "Certificate or award name",
  //   issuer: "Who gave it",
  //   year: "2026",
  //   detail: "One line about it.",
  // },
];

// ── Experience ───────────────────────────────────────────────
// Empty on purpose: the Experience section stays hidden until you add an
// internship, club role or volunteer work. Copy the example below to start.

export const experience: Experience[] = [
  // {
  //   role: "Software Intern",
  //   company: "Company name",
  //   period: "Jun 2026 – Aug 2026",
  //   points: [
  //     "What you built or improved, in one line.",
  //     "Add a number if you have one (users, time saved, tests added).",
  //   ],
  // },
];
