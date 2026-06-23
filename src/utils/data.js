export const personalInfo = {
  name: "Alex Morgan",
  title: "Full Stack Software Engineer",
  subTitle: "Building scalable web architectures & high-performance user interfaces.",
  bio: "I am a passionate software engineer with 4+ years of professional experience building web applications. I specialize in React, Node.js, TypeScript, and cloud architecture. I love solving complex technical challenges, optimizing performance, and translating business requirements into beautiful, maintainable codebases.",
  email: "alex.morgan@example.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  resumeUrl: "#", // Add link to your PDF resume here
  stats: [
    { label: "Years Experience", value: "4+" },
    { label: "Projects Completed", value: "25+" },
    { label: "Open Source Contribs", value: "500+" },
    { label: "Happy Collaborators", value: "15+" }
  ]
};

export const skills = {
  frontend: [
    { name: "React / Next.js", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "JavaScript (ES6+)", level: 95 },
    { name: "HTML5 / CSS3 / Sass", level: 90 },
    { name: "Redux / Zustand", level: 85 }
  ],
  backend: [
    { name: "Node.js / Express", level: 90 },
    { name: "Python / Django", level: 80 },
    { name: "RESTful & GraphQL APIs", level: 90 },
    { name: "SQL (PostgreSQL / MySQL)", level: 85 },
    { name: "NoSQL (MongoDB / Redis)", level: 80 }
  ],
  devops: [
    { name: "Docker", level: 85 },
    { name: "AWS (S3, EC2, Lambda)", level: 80 },
    { name: "Git / GitHub Actions", level: 90 },
    { name: "Vercel / Netlify / Heroku", level: 90 }
  ]
};

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "TechNova Solutions",
    period: "2024 - Present",
    description: [
      "Architected and built micro-frontend web applications using React and module federation, improving load times by 35%.",
      "Led a team of 4 frontend engineers to rebuild the customer dashboard, resulting in a 40% increase in user retention.",
      "Established CI/CD pipelines using GitHub Actions and Docker, reducing deployment cycle times by 50%.",
      "Mentored junior developers, conducted code reviews, and championed clean code practices."
    ],
    tags: ["React", "Next.js", "TypeScript", "Node.js", "Docker", "AWS"]
  },
  {
    role: "Full Stack Developer",
    company: "PixelPerfect Labs",
    period: "2022 - 2024",
    description: [
      "Developed high-throughput API endpoints in Node.js and Express, supporting over 100k daily active users.",
      "Implemented state management systems using Redux Toolkit, significantly reducing prop-drilling and app complexity.",
      "Optimized database queries and schema designs in PostgreSQL, improving response time by 20%.",
      "Collaborated closely with UI/UX designers to translate Figma mockups into pixel-perfect, responsive components."
    ],
    tags: ["React", "Redux", "Express", "PostgreSQL", "Tailwind CSS"]
  },
  {
    role: "Junior Web Developer",
    company: "AppSpark Co.",
    period: "2021 - 2022",
    description: [
      "Built responsive, mobile-first websites using JavaScript, Sass, and HTML5.",
      "Integrated third-party APIs (Stripe, SendGrid, Auth0) for customer payment, mailing, and login systems.",
      "Participated in agile ceremonies (scrums, retrospectives, sprint planning) to deliver milestones on time."
    ],
    tags: ["JavaScript", "HTML5", "CSS3", "Sass", "REST APIs"]
  }
];

export const education = [
  {
    degree: "B.S. in Computer Science",
    school: "Apex State University",
    period: "2017 - 2021",
    description: "Graduated Magna Cum Laude. Specialized in Software Engineering and Database Design. Active member of the ACM student chapter."
  },
  {
    degree: "Advanced Full-Stack Certification",
    school: "Web Dev Bootcamp",
    period: "2021",
    description: "Intensive 6-month program covering MERN stack (MongoDB, Express, React, Node.js), system design, and software engineering practices."
  }
];

export const projects = [
  {
    title: "QuantumTask - PM Dashboard",
    description: "A collaborative project management application featuring real-time kanban boards, live chat, Gantt charts, and analytics dashboards.",
    category: "Fullstack",
    tags: ["Next.js", "Node.js", "Socket.io", "MongoDB", "Tailwind"],
    githubLink: "https://github.com",
    liveLink: "https://example.com"
  },
  {
    title: "Aura - AI Content Generator",
    description: "An AI-powered writer and image creator that leverages OpenAI's GPT-4 and DALL-E 3 models to write blog posts and design marketing content.",
    category: "AI",
    tags: ["React", "TypeScript", "OpenAI API", "Node.js", "Express"],
    githubLink: "https://github.com",
    liveLink: "https://example.com"
  },
  {
    title: "PulsePay - Crypto Wallet",
    description: "A secure cryptocurrency wallet dashboard with real-time price tracking, gas estimation, transactions history, and wallet connect integration.",
    category: "Web",
    tags: ["React", "Ethers.js", "Chart.js", "Tailwind CSS"],
    githubLink: "https://github.com",
    liveLink: "https://example.com"
  },
  {
    title: "E-Shop - Commerce Engine",
    description: "A high-performance headless e-commerce store with server-side rendering, lightning-fast product filtering, and Stripe integration.",
    category: "Fullstack",
    tags: ["Next.js", "GraphQL", "Stripe", "PostgreSQL", "Sass"],
    githubLink: "https://github.com",
    liveLink: "https://example.com"
  },
  {
    title: "FitTrack - Mobile Companion",
    description: "A cross-platform workout logging and fitness tracker app featuring workout planning, body progress tracking, and custom notification routines.",
    category: "Mobile",
    tags: ["React Native", "Expo", "Zustand", "SQLite"],
    githubLink: "https://github.com",
    liveLink: "https://example.com"
  },
  {
    title: "SmartHome - IoT Dashboard",
    description: "A real-time smart home monitor displaying power usage, smart bulb controls, temperature feeds, and custom automated schedules.",
    category: "Web",
    tags: ["React", "MQTT", "Node.js", "Chart.js"],
    githubLink: "https://github.com",
    liveLink: "https://example.com"
  }
];
