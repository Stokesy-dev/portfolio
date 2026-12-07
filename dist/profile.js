// Portfolio content. Set resume or alternateAvatar to a local asset path or a hosted URL.
window.portfolio = {
  name: "Soham Warad",
  location: "Pune, India",
  bio: "I build full-stack web applications and add AI where it helps, from football rules Q&A with source citations to forecasting dashboards. I’m pursuing a B.Tech in Computer Science at MIT World Peace University.",
  roles: ["Full-Stack Developer", "Applied AI Features", "React · TypeScript · Python"],
  email: "waradsoham04@gmail.com",
  resume: "assets/soham-warad-resume.pdf",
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
      appUrl: "https://cloudforge-v6rr.onrender.com/",
      category: "Backend / DevOps",
      preview: {
        image: "assets/projects/cloudforge.webp",
        video: "assets/projects/cloudforge.mp4",
        alt: "CloudForge’s public walkthrough showing a simulated Docker build and its output."
      },
      description: "A local deployment platform that builds Docker images from trusted GitHub repos, starts and stops containers, and tracks logs. The public walkthrough uses simulated Docker operations.",
      stack: ["FastAPI", "Docker", "MySQL", "React"],
      repository: "https://github.com/Stokesy-dev/Cloudforge"
    },
    {
      title: "CPCoach",
      appUrl: "https://cp-coach-psi.vercel.app/demo",
      category: "Full Stack",
      preview: {
        image: "assets/projects/cpcoach.webp",
        video: "assets/projects/cpcoach.mp4",
        alt: "CPCoach’s guest demo with a practice recommendation, target rating, and topic history."
      },
      description: "Get a practice recommendation from your Codeforces history and adjust the target with feedback. The guest flow demonstrates the loop with sample data.",
      stack: ["React", "TypeScript", "Express", "PostgreSQL"],
      repository: "https://github.com/Stokesy-dev/cp-coach"
    },
    {
      title: "RefBot",
      appUrl: "https://refbot-dlzd.onrender.com/",
      category: "Applied AI / RAG",
      preview: {
        image: "assets/projects/refbot.webp",
        video: "assets/projects/refbot.mp4",
        alt: "RefBot’s IFAB 2024/25 rulebook interface and its sample football questions."
      },
      description: "Ask about the IFAB 2024/25 Laws of the Game, then open the cited passage and physical PDF page.",
      benchmark: "After reindexing, dense hit@5 dropped from 20/26 to 19/26. On the updated index, hybrid retrieved all expected evidence for 20/26, versus 17/26 for dense.",
      stack: ["React", "TypeScript", "FastAPI", "FAISS"],
      repository: "https://github.com/Stokesy-dev/refbot-rag"
    },
    {
      title: "Financial KPI Intelligence",
      appUrl: "https://financial-kpi.onrender.com/",
      category: "Data / ML",
      preview: {
        image: "assets/projects/financial-kpi.webp",
        alt: "Financial KPI Intelligence marking anomalies in synthetic e-commerce revenue."
      },
      description: "A dashboard that compares forecasting models, detects anomalies, and uses SHAP to explain forecasts on synthetic business data.",
      stack: ["Python", "Prophet", "ARIMA", "SHAP"],
      repository: "https://github.com/Stokesy-dev/Financial-kpi"
    }
  ],
  moreProjects: [
    {
      title: "Pune Metro Ticketing System",
      appUrl: "https://pune-metro-ticketing-system.onrender.com/",
      category: "Full Stack",
      description: "Choose stations, check a fare, and book, view or cancel a ticket in an unofficial demo with simulated payments.",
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
      appUrl: "https://repopulse-9vvr.onrender.com/",
      category: "Developer Tools",
      description: "Filter issue snapshots by label, age, and missing replies. The public dashboard uses a read-only synthetic repository.",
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
