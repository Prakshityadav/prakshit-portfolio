// // ============================================================
// // EDIT ONLY THIS FILE to update your whole site.
// // Anything marked TODO is a placeholder to replace.
// // ============================================================
// const portfolio = {
//   name: "Prakshit Yadav",
//   greeting: "Hi, I'm",
//   roles: ["Software Developer", "Backend Engineer", "GenAI Builder"],
//   location: "Kanpur, Uttar Pradesh",
//   bio: "I build backend systems and AI-powered applications with Java, Spring Boot and Python. I enjoy turning messy problems into clean APIs, and I've solved 640+ problems on LeetCode along the way.", // TODO: tweak in your own voice
//   resume: "TODO_RESUME_LINK", // PDF or Google Drive link
//   photo: "", // e.g. "/me.jpg" (put file in /public). Leave empty for no photo.
//   theme: { defaultMode: "dark" }, // "dark" | "light"

//   socials: {
//     github: "Prakshityadav",
//     linkedin: "prakshit-yadav",
//     leetcode: "https://leetcode.com/u/prakshityadav/",
//     email: "prakshityadav07@gmail.com",
//     medium: "", // TODO: username without @ (blank hides the blog section)
//     twitter: "", // TODO: handle without @ (blank hides the timeline)
//   },

//   skills: [
//     { title: "Languages", items: ["Java", "Python", "C++", "JavaScript", "SQL"] },
//     { title: "Frontend", items: ["React.js", "JavaScript"] },
//     { title: "Backend", items: ["Node.js", "Spring Boot", "REST APIs", "Flask"] },
//     { title: "Databases", items: ["MySQL", "MongoDB"] },
//     { title: "AI / ML", items: ["GenAI", "LangChain", "RAG", "LLMs", "Agentic AI"] },
//     { title: "Problem solving", items: ["Data Structures", "Algorithms", "640+ LeetCode solved"] },
//   ],

//   education: [
//     // TODO: confirm these details
//     { school: "Pranveer Singh Institute of Technology (PSIT), Kanpur", degree: "B.Tech, Computer Science & Engineering", period: "2023 - 2027", note: "" },
//   ],

//   experience: [
//     // TODO: add internships/jobs. Example entry below is a project-based placeholder.
//     { company: "Independent projects", role: "Software Developer", period: "2024 - Present", description: "Designed and shipped backend and AI projects, including UPI Offline Mesh and a DPI Engine." },
//   ],

//   achievements: [
//     { title: "640+ problems solved on LeetCode", detail: "Consistent practice across data structures and algorithms." },
//     { title: "LeetCode contest rating: 1660", detail: "Competed in timed weekly contests." },
//   ],

//   certifications: [
//     // TODO: replace with exact certificate names, issuers, dates and links
//     { title: "Oracle Cloud Certification", issuer: "Oracle", date: "", link: "" },
//     { title: "Agentic AI Certification", issuer: "", date: "", link: "" },
//   ],

//   // Used for the Projects section when GitHub pinned repos can't be fetched
//   // (for example before you add GITHUB_TOKEN), and always for extra details.
//   projects: [
//     { name: "UPI Offline Mesh", description: "Payments that keep working without internet.", tech: ["Java"], url: "https://github.com/Prakshityadav" },
//     { name: "DPI Engine", description: "Deep packet inspection engine.", tech: ["C++"], url: "https://github.com/Prakshityadav" },
//     { name: "Weather App", description: "Live weather lookup by city.", tech: ["JavaScript"], url: "https://github.com/Prakshityadav" },
//   ],
//    hiddenProjects: [
//     "leetcode-solutions",
//   ],
//   useGithubPinned: true, // Projects section loads all public repositories from this GitHub account.
// };

// export default portfolio;


const portfolio = {
  name: "Prakshit Yadav",
  greeting: "Hi, I'm",
  roles: ["Software Developer", "Backend Engineer", "GenAI Builder"],
  location: "Kanpur, Uttar Pradesh",

  bio: "I build backend systems and AI-powered applications using Java, Spring Boot, Python and modern AI technologies. I enjoy solving complex problems and building practical software solutions. I've solved 640+ problems on LeetCode.",

  resume: "TODO_RESUME_LINK",
  photo: "",
  theme: {
    defaultMode: "dark",
  },

  socials: {
    github: "Prakshityadav",
    linkedin: "prakshit-yadav",
    leetcode: "https://leetcode.com/u/prakshityadav/",
    email: "prakshityadav07@gmail.com",
    medium: "",
    twitter: "",
  },

  skills: [
    {
      title: "Languages",
      items: ["Java", "Python", "C++", "JavaScript", "SQL"],
    },
    {
      title: "Frontend",
      items: ["React.js", "JavaScript", "HTML", "CSS"],
    },
    {
      title: "Backend",
      items: ["Node.js", "Spring Boot", "REST APIs", "Flask", "FastAPI"],
    },
    {
      title: "Databases",
      items: ["MySQL", "MongoDB"],
    },
    {
      title: "AI / ML",
      items: ["GenAI", "LangChain", "RAG", "LLMs", "Agentic AI"],
    },
    {
      title: "Problem Solving",
      items: ["Data Structures", "Algorithms", "640+ LeetCode Solved"],
    },
  ],

  education: [
    {
      school: "Pranveer Singh Institute of Technology (PSIT), Kanpur",
      degree: "B.Tech, Computer Science & Engineering",
      period: "2023 - 2027",
      note: "",
    },
  ],

  experience: [
    {
      company: "Independent Projects",
      role: "Software Developer",
      period: "2024 - Present",
      description:
        "Designed and developed backend systems, network programming projects and AI-powered applications.",
    },
  ],

  achievements: [
    {
      title: "640+ Problems Solved on LeetCode",
      detail:
        "Consistent practice across data structures and algorithms.",
    },
    {
      title: "LeetCode Contest Rating: 1660",
      detail:
        "Participated in competitive programming contests.",
    },
  ],

  certifications: [
    {
      title: "Oracle Cloud Certification",
      issuer: "Oracle",
      date: "",
      link: "",
    },
    {
      title: "Agentic AI Certification",
      issuer: "",
      date: "",
      link: "",
    },

  {
    title: "Wipro Certificate Name",
    issuer: "Wipro",
    link: "/certificates/wipro-certificate.pdf",
  },

  ],

  projects: [
    {
      name: "UPI Offline Mesh",
      description:
        "A Java-based offline payment system designed to enable secure peer-to-peer UPI transactions without requiring an active internet connection.",
      techStack: ["Java", "Spring Boot", "REST API"],
      githubLink:
        "https://github.com/Prakshityadav/upi-offline-mesh",
      demoLink:
        "https://upi-offline-mesh-bcdf.onrender.com/",
    },
    {
      name: "Deep Packet Inspection Engine",
      description:
        "A C++ network traffic analysis engine that parses Ethernet, IP, TCP, and UDP packets, extracts TLS SNI information, and processes network traffic using multithreading.",
      techStack: ["C++", "TCP/IP", "PCAP", "Multithreading"],
      githubLink:
        "https://github.com/Prakshityadav/Deep-Packet-Inspection-DPI-Engine",
      demoLink: "",
    },
    {
      name: "RAG Chatbot",
      description:
        "An AI-powered PDF chatbot that uses Retrieval-Augmented Generation to retrieve relevant document context and generate answers based on uploaded PDFs.",
      techStack: ["Python", "RAG", "LLMs", "FAISS", "Streamlit"],
      githubLink:
        "https://github.com/Prakshityadav/pdf-chatbot-rag",
      demoLink: "",
    },
    {
      name: "Weather App",
      description:
        "A responsive weather application that fetches weather information from an API and displays current conditions and forecasts in a simple interface.",
      techStack: ["JavaScript", "HTML", "CSS", "Weather API"],
      githubLink:
        "https://github.com/Prakshityadav/Weather-App",
      demoLink: "",
    },
    {
      name: "Fake News Prediction",
      description:
        "A machine learning project that applies Natural Language Processing techniques to analyze news content and predict whether a news article is real or fake.",
      techStack: ["Python", "Machine Learning", "NLP", "Flask"],
      githubLink:
        "https://github.com/Prakshityadav/Fake-News-Prediction",
      demoLink: "",
    },
    {
      name: "Airline Management System",
      description:
        "A Java-based application for managing airline operations, including flight information, passenger records, ticket booking, and ticket generation.",
      techStack: ["Java", "SQL", "OOP", "JDBC"],
      githubLink:
        "https://github.com/Prakshityadav/AirlineManagementSystem",
      demoLink: "",
    },
    {
      name: "Attendance Analysis System",
      description:
        "An employee attendance and analytics backend built with FastAPI and MongoDB. It provides REST APIs to manage attendance records and analyze employee attendance data.",
      techStack: ["Python", "FastAPI", "MongoDB", "REST API"],
      githubLink:
        "https://github.com/Prakshityadav/attendance-analytics-api",
      demoLink: "",
    },
  ],

  useGithubPinned: false,
};

export default portfolio;
