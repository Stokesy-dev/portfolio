// Portfolio content. Set resume or alternateAvatar to a local asset path or a hosted URL.
window.portfolio = {
  name: "Soham Warad",
  location: "Pune, India",
  bio: "I build software and explore applied AI, from competitive programming tools to football rules Q&A. I’m pursuing a B.Tech in Computer Science at MIT World Peace University.",
  roles: ["Software Engineering & AI", "Applied Machine Learning", "Full-Stack Development"],
  email: "waradsoham04@gmail.com",
  resume: "",
  listenBrainzUser: "sohamwarad",
  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/Stokesy-dev" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/soham-warad-38019026b/" },
    { label: "X", icon: "x", url: "https://x.com/sohamwarad" }
  ],
  artwork: {
    cover: "assets/desert-cover.jpg",
    avatar: "assets/yuta-okkotsu-pinterest.jpg",
    avatarAlt: "Yuta Okkotsu in a white uniform against a black background",
    alternateAvatar: ""
  },
  stack: ["Python", "TypeScript", "React", "Node.js", "FastAPI", "PostgreSQL", "FAISS", "PyTorch", "Docker", "Git"],
  projects: [
    {
      title: "CloudForge",
      category: "Backend / DevOps",
      art: "blue",
      architecture: [
        { label: "Trusted repo", icon: "github" },
        { label: "Docker build", icon: "code" },
        { label: "Container and logs", icon: "activity" }
      ],
      description: "A local deployment platform that builds Docker images from trusted GitHub repos, starts and stops containers, and tracks build and deployment logs.",
      stack: ["FastAPI", "Docker", "MySQL", "React"],
      repository: "https://github.com/Stokesy-dev/Cloudforge"
    },
    {
      title: "CPCoach",
      category: "Full Stack",
      art: "violet",
      architecture: [
        { label: "Codeforces API", icon: "code" },
        { label: "Topic analysis", icon: "activity" },
        { label: "Problem picks", icon: "book" }
      ],
      description: "A competitive programming coach that analyzes Codeforces submissions, identifies weak topics, and recommends unsolved problems at an appropriate difficulty.",
      stack: ["React", "TypeScript", "Express", "Codeforces API"],
      repository: "https://github.com/Stokesy-dev/cp-coach"
    },
    {
      title: "RefBot",
      category: "Applied AI / RAG",
      art: "green",
      architecture: [
        { label: "IFAB 2024/25", icon: "book" },
        { label: "Hybrid search", icon: "search" },
        { label: "Cited answer", icon: "document" }
      ],
      description: "A football rulebook assistant that answers from the IFAB Laws of the Game 2024/25 with page-level citations.",
      benchmark: "Hybrid search retrieved all required evidence for 20/26 in-scope questions, compared with 17/26 using dense FAISS alone at the same context budget.",
      stack: ["Python", "FAISS", "Groq", "RAG"],
      repository: "https://github.com/Stokesy-dev/refbot-rag"
    },
    {
      title: "Financial KPI Intelligence",
      category: "Data / ML",
      art: "amber",
      architecture: [
        { label: "Synthetic data", icon: "document" },
        { label: "Forecast models", icon: "activity" },
        { label: "SHAP and anomalies", icon: "chart" }
      ],
      description: "A dashboard that compares forecasting models, detects anomalies, and uses SHAP to explain forecasts on synthetic business data.",
      stack: ["Python", "Prophet", "ARIMA", "SHAP"],
      repository: "https://github.com/Stokesy-dev/Financial-kpi"
    }
  ],
  moreProjects: [
    {
      title: "Pune Metro Ticketing System",
      category: "Full Stack",
      description: "A React and Flask booking MVP with a MySQL schema and a transactional booking flow.",
      repository: "https://github.com/Stokesy-dev/pune-metro-ticketing-system"
    },
    {
      title: "Real-Time Orders",
      category: "Backend",
      description: "PostgreSQL LISTEN/NOTIFY and server-sent events push order updates without client polling.",
      repository: "https://github.com/Stokesy-dev/Atypical-Assignment"
    },
    {
      title: "RepoPulse",
      category: "Developer Tools",
      description: "A FastAPI service that syncs GitHub issues and filters them for triage.",
      repository: "https://github.com/Stokesy-dev/RepoPulse"
    },
    {
      title: "Star Wars Character Network Analysis",
      category: "Data Visualization",
      description: "An interactive graph of character relationships with centrality and community detection.",
      repository: "https://github.com/Stokesy-dev/character-network-analysis"
    },
    {
      title: "Parkinson’s UPDRS Estimator",
      category: "ML Research",
      description: "A research prototype that compares voice-feature regression models using splits by subject.",
      repository: "https://github.com/Stokesy-dev/Parkinson-s-UPDRS-Severity-Estimator"
    },
    {
      title: "Intelligent OCR",
      category: "Computer Vision",
      description: "Digitizes document images with OpenCV preprocessing, Tesseract OCR, and entity extraction.",
      repository: "https://github.com/Stokesy-dev/intelligent-ocr-digitalization"
    }
  ],
  education: [{
    title: "B.Tech in Computer Science",
    organization: "MIT World Peace University",
    dates: "In progress",
    description: "Specialization in Artificial Intelligence and Data Science · Pune, India"
  }],
  experience: [],
  writing: []
};
