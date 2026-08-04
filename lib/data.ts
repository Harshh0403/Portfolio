export const profile = {
  name: "Harsh Jadhav",
  role: "Frontend Engineer",
  tagline: "Building fast, data-aware web experiences.",
  location: "Vadodara, Gujarat, India",
  email: "Jadhavharsh0403@gmail.com",
  phone: "+91 7990325784",
  resumeUrl:
    "https://drive.google.com/file/d/1v68VnBpojtWMHbKcr599kFwgDgjgWPUn/view?usp=sharing",
  bio: "Frontend developer with a builder's grip on HTML, CSS and JavaScript, and a data person's comfort with SQL and MongoDB. I care about the seam between good design and working systems — interfaces that feel effortless, backed by data flows that hold up. Currently pursuing a Bachelor's in Computer Application while shipping real products.",
  quickFacts: [
    { label: "Profile", value: "Frontend & Analytics" },
    { label: "Domain", value: "Frontend Development, AI/ML, Databases" },
    { label: "Education", value: "Bachelor of Computer Application" },
    { label: "Languages", value: "English, Hindi, Gujarati, Marathi" },
    { label: "Interests", value: "Traveling, Photography, Teaching" },
  ],
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harsh-jadhav-7412592aa/" },
    { label: "GitHub", href: "https://github.com/Harshh0403" },
    { label: "X", href: "https://x.com/harsh_non" },
    { label: "Instagram", href: "https://www.instagram.com/_harsh_0403" },
  ],
};

export const skills = [
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap", "Responsive Design"],
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "Express.js", "MongoDB", "SQL", "Python", "PySpark"],
  },
  {
    category: "Tools & Analytics",
    items: ["Git", "JIRA", "Google Analytics", "SEO", "Excel", "Cloud Basics"],
  },
];

export const experience = [
  {
    period: "Ongoing",
    title: "Web Developer",
    org: "Independent / Freelance",
    points: [
      "Built SellBy, an e-commerce platform with full CRUD product management and a streamlined buying flow.",
      "Developed YouReach.in, a local business directory with advanced filters, MongoDB, Node.js and Express.js.",
      "Built Koa Cafe, a MERN-based dine-in ordering system with real-time order updates for staff.",
      "Owned backend data workflows end-to-end using MongoDB and Node.js across all three projects.",
    ],
  },
];

export const education = [
  {
    period: "2022 — Present",
    title: "Bachelor of Computer Application",
    org: "Maharaja Sayajirao University, Baroda",
  },
  {
    period: "2020 — 2022",
    title: "Higher Secondary School",
    org: "Vidhyakunj High School, Navsari",
  },
];

export const projects = [
  {
    slug: "youreach",
    name: "YouReach.in",
    tagline: "Local business directory platform",
    description:
      "A responsive directory that helps people discover nearby businesses fast, with advanced search filters built on MongoDB, Node.js and Express.js.",
    stack: ["MongoDB", "Node.js", "Express.js", "JavaScript"],
    image: "/images/youreach.jpg",
    liveUrl: "https://www.youreach.in/",
    githubUrl: "https://github.com/Harshh0403",
  },
  {
    slug: "sellby",
    name: "SellBy",
    tagline: "Smart e-commerce platform",
    description:
      "An e-commerce platform with seamless CRUD product management, a responsive storefront, and a Node.js/MongoDB backend built for real inventory workflows.",
    stack: ["Node.js", "MongoDB", "Express.js", "CRUD"],
    image: "/images/Sellby.jpg",
    liveUrl: "",
    githubUrl: "https://github.com/Harshh0403",
  },
  {
    slug: "koa-cafe",
    name: "Koa Cafe",
    tagline: "Smart dining, table-side ordering",
    description:
      "A MERN-based cafe management system letting customers order directly from their table, with real-time order tracking on the manager's side.",
    stack: ["React", "MongoDB", "Express.js", "Node.js"],
    image: "/images/Koa.jpg",
    liveUrl: "",
    githubUrl: "https://github.com/Harshh0403",
  },
];
