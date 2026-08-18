export interface Project {
  id: string;
  title: string;
  category: 'AI / ML' | 'Full Stack' | 'Backend Systems' | 'Mobile';
  shortDesc: string;
  description: string;
  problem: string;
  impact: string;
  technologies: string[];
  metrics: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location?: string;
  duration: string;
  type: string;
  highlights: string[];
  technologies: string[];
  impactMetric?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number; highlight?: boolean; iconName?: string }[];
}

export interface Certification {
  title: string;
  issuer: string;
  grade?: string;
  badgeColor?: string;
}

export const PROFILE_DATA = {
  name: "Pranjul Tiwari",
  headline: "Software Developer | Full Stack Mobile Development | Python Full Stack & AI/ML | Java | DSA",
  subHeadline: "Computer Science & Engineering Student @ SRM IST | Building scalable backend infrastructure, intelligent AI applications, and enterprise Android & Web software.",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "pranjult21@gmail.com",
  phone: "+91 94119 28414", // or address from PDF: Aligarh, UP
  address: "324 Vaishno Kalyan Home Swaran Jayanti Nagar, Ramghat Road, Aligarh",
  github: "https://github.com/Pranjul2121",
  linkedin: "https://www.linkedin.com/in/pranjult",
  hackerrank: "https://www.hackerrank.com/pranjult21",
  leetcode: "https://leetcode.com/u/Pranjul2121/",
  
  stats: [
    { label: "Resume AI Extraction Accuracy", value: "85%", detail: "AI Career Intelligence Platform" },
    { label: "Bug Prediction Accuracy", value: "82%", detail: "Trained on 50K+ GitHub Repos" },
    { label: "API Latency Standard", value: "<200ms", detail: "Sub-200ms Backend Latency" },
    { label: "Review Effort Reduction", value: "60%", detail: "Automated Code Analysis" },
    { label: "Community Engagement", value: "+40%", detail: "GDG Core Team Leadership" },
  ],

  about: {
    summary: `I'm a Computer Science & Engineering student at SRM Institute of Science and Technology, focused on building scalable software, intelligent applications, and practical solutions to real-world problems. My experience spans full-stack development, backend engineering, Android development, REST APIs, databases, and AI/ML. Across my internships, I've developed production-grade Android applications with 10+ responsive screens, integrated 8+ ASP.NET Core REST APIs with SQL Server, and implemented 15+ REST APIs for full-stack applications with authentication, validation, and CRUD workflows.`,
    education: [
      {
        institution: "SRM Institute of Science and Technology (SRMIST)",
        degree: "Bachelor of Technology - BTech, Computer Science and Engineering",
        period: "August 2024 - August 2028",
        status: "Current Undergraduate"
      },
      {
        institution: "St. Fidelis Sr. Sec. School",
        degree: "Intermediate, Science",
        period: "June 2012 - June 2024",
        status: "Completed"
      }
    ]
  },

  experiences: [
    {
      company: "AUTOCRATIC TECHNOSOFT PRIVATE LIMITED",
      role: "Full Stack Android App Developer Intern",
      period: "May 2026 - July 2026",
      location: "Aligarh, India",
      duration: "3 months",
      type: "Internship",
      highlights: [
        "Built a complete full-stack Android application from scratch, engineering both mobile frontend and server backend systems.",
        "Developed production-grade Android UI using Java and XML in Android Studio with 10+ responsive screens.",
        "Engineered scalable REST APIs using ASP.NET Core (C#) and designed SQL Server relational database schemas.",
        "Handled end-to-end integration including authentication, validation, CRUD operations, and performance optimization."
      ],
      technologies: ["Java", "XML", "Android Studio", "ASP.NET Core", "C#", "SQL Server", "REST APIs"],
      impactMetric: "10+ Screens & 8+ ASP.NET Core REST APIs"
    },
    {
      company: "All India Council for Technical Education (AICTE)",
      role: "Python Full Stack & AI-ML Intern (Google AI-ML Track)",
      period: "January 2026 - June 2026",
      duration: "6 months",
      type: "Virtual Internship",
      highlights: [
        "Completed the prestigious 10-Week AICTE – EduSkills Virtual Internship in Google AI-ML, earning an O (Outstanding) grade.",
        "Encompassed end-to-end AI/ML development — from training neural networks in TensorFlow to deploying models on mobile.",
        "Engineered custom object detection and image classification models optimized for Android using TensorFlow Lite.",
        "Demonstrated top performance across weekly assessments, hands-on ML labs, and project submissions."
      ],
      technologies: ["Python", "TensorFlow", "TensorFlow Lite", "Keras", "OpenCV", "Android Integration", "Neural Networks"],
      impactMetric: "Grade 'O' (Outstanding) Awarded"
    },
    {
      company: "GDG on Campus SRMIST",
      role: "Core Member",
      period: "August 2025 - Present",
      location: "Ghaziabad, India",
      duration: "1+ year",
      type: "Leadership",
      highlights: [
        "Led teams across 5+ technical events, workshops, and campus hackathons, managing student volunteer execution.",
        "Collaborated with design, technology, and content teams on creative direction, video storytelling, and digital branding.",
        "Boosted campus developer community engagement by ~40% through targeted promotion and high-quality technical outreach."
      ],
      technologies: ["Community Leadership", "Event Execution", "Technical Branding", "Public Speaking"],
      impactMetric: "+40% Community Engagement"
    },
    {
      company: "CodSoft",
      role: "Java Programming Intern",
      period: "August 2025 - September 2025",
      duration: "2 months",
      type: "Internship",
      highlights: [
        "Developed Java-based software applications applying core object-oriented programming (OOP) principles and clean architecture.",
        "Debugged implementation issues and improved runtime efficiency through systematic problem-solving.",
        "Translated technical requirements into maintainable, well-structured Java code routines."
      ],
      technologies: ["Java", "OOP Design", "Data Structures", "Clean Code Practices"],
      impactMetric: "Production Java Modules Delivered"
    }
  ] as Experience[],

  projects: [
    {
      id: "ai-career-intel",
      title: "AI-Powered Career Intelligence Platform",
      category: "AI / ML",
      shortDesc: "Intelligent resume parsing and automated job-matching platform using NLP and ML pipelines.",
      description: "A comprehensive AI system designed to analyze tech resumes, extract candidate skill profiles with high precision, and calculate semantic similarity against target engineering job descriptions.",
      problem: "Traditional resume screeners rely on keyword matching which misses semantic context and nuanced developer skills.",
      impact: "Achieved 85% resume data extraction accuracy and boosted candidate-job match relevance by 30%.",
      technologies: ["Python", "TensorFlow", "FastAPI", "OpenCV", "NLP", "React.js", "Docker"],
      metrics: ["85% Extraction Accuracy", "30% Match Relevance Boost", "<250ms Processing"],
      githubUrl: "https://github.com/Pranjul2121",
      featured: true
    },
    {
      id: "bug-prediction-engine",
      title: "Intelligent Code-Review & Bug-Prediction System",
      category: "AI / ML",
      shortDesc: "ML model trained on 50K+ open-source GitHub repositories to predict code defects before deployment.",
      description: "An automated code analysis engine that parses repository commits and syntax trees to identify error-prone code blocks and predict bug probability prior to pull-request merges.",
      problem: "Manual code reviews are time-consuming and often miss non-obvious static analysis edge cases in large codebases.",
      impact: "Achieved 82% bug prediction accuracy across 50K+ GitHub repos, reducing manual code review effort by 60%.",
      technologies: ["Python", "Keras", "TensorFlow", "GitHub API", "FastAPI", "MongoDB"],
      metrics: ["82% Bug Prediction Accuracy", "50K+ Repos Trained", "60% Effort Saved"],
      githubUrl: "https://github.com/Pranjul2121",
      featured: true
    },
    {
      id: "realtime-messaging-backend",
      title: "Secure Real-Time Messaging Infrastructure",
      category: "Backend Systems",
      shortDesc: "High-throughput messaging server built with ASP.NET Core, REST APIs, and WebSockets.",
      description: "An enterprise-grade real-time chat backend featuring end-to-end WebSocket connection handling, token authentication, payload validation, and SQL Server message persistence.",
      problem: "Requires sub-200ms latency message dispatch with reliable delivery guarantees under simultaneous user loads.",
      impact: "Engineered 11+ REST endpoints and WebSocket protocols delivering sub-200ms response times consistently.",
      technologies: ["ASP.NET Core", "C#", "SQL Server", "WebSockets", "REST APIs", "Docker", "Postman"],
      metrics: ["11+ REST APIs", "Sub-200ms Latency", "WebSocket Protocol"],
      githubUrl: "https://github.com/Pranjul2121",
      featured: true
    },
    {
      id: "fullstack-android-enterprise",
      title: "Full-Stack Enterprise Mobile Application",
      category: "Mobile",
      shortDesc: "Production Android application connected to ASP.NET Core REST APIs and SQL Server DB.",
      description: "A feature-rich Android app engineered with native Java & XML frontend, seamlessly synced with custom ASP.NET Core REST services for authentication, profile management, and live data sync.",
      problem: "Bridging complex mobile UI state with secure, validated server database operations.",
      impact: "Delivered 10+ responsive screens, 8+ REST API integrations, and robust offline caching.",
      technologies: ["Android (Java/XML)", "ASP.NET Core", "SQL Server", "Postman", "REST APIs"],
      metrics: ["10+ Native Screens", "8+ Backend Endpoints", "Full Authentication"],
      githubUrl: "https://github.com/Pranjul2121",
      featured: true
    }
  ] as Project[],

  skillCategories: [
    {
      category: "Languages",
      skills: [
        { name: "Java", level: 90, highlight: true },
        { name: "Python", level: 92, highlight: true },
        { name: "C++", level: 85, highlight: true },
        { name: "C#", level: 88, highlight: true },
        { name: "SQL", level: 88 },
        { name: "C", level: 80 },
      ]
    },
    {
      category: "Backend & Web",
      skills: [
        { name: "ASP.NET Core", level: 90, highlight: true },
        { name: "REST APIs", level: 95, highlight: true },
        { name: "FastAPI", level: 88 },
        { name: "React.js", level: 84 },
        { name: "WebSockets", level: 82 },
        { name: "Node.js", level: 80 },
      ]
    },
    {
      category: "Mobile & Databases",
      skills: [
        { name: "Android (Java/XML)", level: 90, highlight: true },
        { name: "SQL Server", level: 88, highlight: true },
        { name: "PostgreSQL", level: 85 },
        { name: "MySQL", level: 86 },
        { name: "MongoDB", level: 82 },
      ]
    },
    {
      category: "AI / ML & Computer Vision",
      skills: [
        { name: "TensorFlow", level: 88, highlight: true },
        { name: "TensorFlow Lite", level: 86, highlight: true },
        { name: "Keras", level: 85 },
        { name: "OpenCV", level: 86, highlight: true },
        { name: "Computer Vision", level: 85 },
        { name: "Neural Networks", level: 84 },
      ]
    },
    {
      category: "Tools & DevOps",
      skills: [
        { name: "Docker", level: 82, highlight: true },
        { name: "Git", level: 92 },
        { name: "Postman", level: 90 },
        { name: "Android Studio", level: 90 },
        { name: "VS Code", level: 95 },
      ]
    }
  ] as SkillCategory[],

  certifications: [
    {
      title: "AICTE – EduSkills Google AI-ML Virtual Internship",
      issuer: "AICTE / EduSkills / Google AI",
      grade: "Grade 'O' (Outstanding)",
      badgeColor: "from-purple-500 to-indigo-600"
    },
    {
      title: "Oracle Artificial Intelligence Explorer",
      issuer: "Oracle",
      badgeColor: "from-red-500 to-amber-600"
    },
    {
      title: "Node.js RESTful API Bootcamp",
      issuer: "Udemy / Tech Certification",
      badgeColor: "from-emerald-500 to-teal-600"
    },
    {
      title: "AI Image Recognition Project Completion",
      issuer: "AI Certificate Board",
      badgeColor: "from-cyan-500 to-blue-600"
    },
    {
      title: "Python (Basic) Certification",
      issuer: "HackerRank",
      badgeColor: "from-green-500 to-emerald-600"
    },
    {
      title: "Java (Basic) Certification",
      issuer: "HackerRank",
      badgeColor: "from-amber-500 to-orange-600"
    }
  ] as Certification[]
};
