// Portfolio content. Set resume or alternateAvatar to a local asset path or a hosted URL.
window.portfolio = {
  name: "Soham Warad",
  location: "Pune, India",
  bio: [
    "I’m Soham Warad, a final-year Computer Science student at MIT-WPU in Pune, specializing in AI and Data Science. I build full-stack applications with React, TypeScript, and Python, with a focus on backend engineering and applied AI.",
    "I enjoy turning ideas into tools people can use. I’m interested in building reliable APIs, automating repetitive workflows, and using AI for features like search with source citations. I also contribute to open-source projects. I’m looking for a software engineering internship where I can contribute to a product and learn from the team building it."
  ],
  roles: ["Software Engineer · Backend & Applied AI"],
  email: "waradsoham04@gmail.com",
  resume: "assets/soham-warad-resume.pdf",
  listenBrainzUser: "sohamwarad",
  currentlyBuilding: "CloudForge",
  openSource: [
    {
      repository: "Babel",
      number: 1535,
      title: "Reject negative plural indexes in PO files",
      status: "Open",
      url: "https://github.com/python-babel/babel/pull/1535"
    },
    {
      repository: "LibCST",
      number: 1494,
      title: "Correct AsName assignment target annotations",
      status: "Open",
      url: "https://github.com/Instagram/LibCST/pull/1494"
    },
    {
      repository: "Ansible Documentation",
      number: 3997,
      title: "Clarify where nested role variable directories are supported",
      status: "Open",
      url: "https://github.com/ansible/ansible-documentation/pull/3997"
    },
    {
      repository: "Ansible",
      number: 85567,
      title: "Reject invalid DNF package names with brackets or question marks",
      status: "Closed",
      url: "https://github.com/ansible/ansible/pull/85567"
    }
  ],
  socials: [
    { label: "GitHub", icon: "github", url: "https://github.com/Stokesy-dev" },
    { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/soham-warad-38019026b/" },
    { label: "X", icon: "x", url: "https://x.com/sohamwarad" }
  ],
  artwork: {
    cover: "assets/sukuna-banner.webp",
    avatar: "assets/manga-avatar.webp",
    avatarAlt: "Black-and-white manga avatar with tousled hair and a dark blazer",
    alternateAvatar: "assets/yuta-okkotsu-pinterest.jpg",
    alternateAvatarAlt: "Yuta Okkotsu in a white uniform against a black background"
  },
  stack: [
    ["React", "TypeScript", "JavaScript", "Python", "C++", "SQL"],
    ["Node.js", "Express", "FastAPI", "REST APIs", "PostgreSQL", "MySQL"],
    ["RAG", "LLM APIs", "FAISS"],
    ["Git", "GitHub Actions", "Docker", "pytest", "Jest"]
  ],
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
      description: "Build and run Docker containers from trusted GitHub repos on your machine.",
      details: "CloudForge is a local deployment platform for building Docker images, starting and stopping containers, and tracking build and deployment logs. The public walkthrough uses simulated Docker operations.",
      stack: ["FastAPI", "Docker", "MySQL", "React"],
      repository: "https://github.com/Stokesy-dev/Cloudforge"
    },
    {
      title: "CPCoach",
      appUrl: "https://cp-coach-psi.vercel.app/",
      category: "Full Stack",
      preview: {
        image: "assets/projects/cpcoach.webp?v=20261214-topic-practice",
        video: "assets/projects/cpcoach.mp4?v=20261214-topic-practice",
        alt: "CPCoach’s current topic-practice dashboard with topic filters and public Codeforces history."
      },
      description: "Get Codeforces practice problems tailored to your weak topics and difficulty level.",
      details: "Enter a public Codeforces handle to see topic history and get an unsolved problem matched to your rating, or choose a topic to practise. Reviewing a problem can adjust your next target. Practice notes are stored in your browser.",
      stack: ["React", "TypeScript", "Express", "PostgreSQL"],
      repository: "https://github.com/Stokesy-dev/cp-coach"
    },
    {
      title: "RefBot",
      appUrl: "https://refbot-dlzd.onrender.com/",
      category: "Applied AI / RAG",
      preview: {
        image: "assets/projects/refbot.webp?v=20261214-demos",
        video: "assets/projects/refbot.mp4?v=20261214-demos",
        alt: "RefBot’s IFAB 2024/25 rulebook search and sample questions."
      },
      description: "Get football rulebook answers with page-level citations.",
      details: "RefBot searches the IFAB 2024/25 Laws of the Game using hybrid retrieval. Each cited passage links to its page in the rulebook PDF so you can check the source.",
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
      description: "Compare forecasts and spot anomalies in synthetic business data.",
      details: "The dashboard compares forecasting models, flags anomalies in business KPIs, and uses SHAP to show which features drive predictions. It runs on synthetic business data.",
      stack: ["Python", "Prophet", "ARIMA", "SHAP"],
      repository: "https://github.com/Stokesy-dev/Financial-kpi"
    }
  ],
  moreProjects: [
    {
      title: "Pune Metro Ticketing System",
      appUrl: "https://pune-metro-ticketing-system.onrender.com/",
      category: "Full Stack",
      preview: {
        image: "assets/projects/pune-metro.webp",
        alt: "MetroPulse’s unofficial demo with its station selection form and sample route."
      },
      description: "Plan a Pune Metro journey and book a ticket in an unofficial demo.",
      details: "A React and Flask booking MVP with a MySQL schema and a transactional booking flow. In the public demo you can select stations, check a fare, and book, view, or cancel a ticket with simulated payments.",
      repository: "https://github.com/Stokesy-dev/pune-metro-ticketing-system"
    },
    {
      title: "Real-Time Orders",
      category: "Backend",
      description: "Stream order updates to the browser as they happen.",
      details: "PostgreSQL LISTEN/NOTIFY signals order changes to the backend. The backend forwards the updates through server-sent events so clients can stay current without polling.",
      repository: "https://github.com/Stokesy-dev/Atypical-Assignment"
    },
    {
      title: "RepoPulse",
      appUrl: "https://repopulse-9vvr.onrender.com/",
      category: "Developer Tools",
      preview: {
        image: "assets/projects/repopulse.webp",
        alt: "RepoPulse’s triage dashboard showing issue filters and a synthetic repository snapshot."
      },
      description: "Find GitHub issues that need attention using triage filters.",
      details: "RepoPulse is a FastAPI service that syncs GitHub issues and filters them by label, age, or missing replies. The public dashboard uses a read-only synthetic repository.",
      repository: "https://github.com/Stokesy-dev/RepoPulse"
    },
    {
      title: "Star Wars Character Network Analysis",
      category: "Data Visualization",
      description: "Explore Star Wars character relationships in an interactive graph.",
      details: "The network visualization maps connections between characters. Centrality measures help identify influential characters, and community detection highlights groups within the network.",
      repository: "https://github.com/Stokesy-dev/character-network-analysis"
    },
    {
      title: "Parkinson’s UPDRS Estimator",
      category: "ML Research",
      description: "Compare UPDRS regression models using voice features in a research prototype.",
      details: "The project compares models that estimate UPDRS scores from voice features. The data is split by subject to keep recordings from the same participant out of both training and evaluation sets.",
      repository: "https://github.com/Stokesy-dev/Parkinson-s-UPDRS-Severity-Estimator"
    },
    {
      title: "Intelligent OCR",
      category: "Computer Vision",
      description: "Extract text and entities from document images.",
      details: "The pipeline preprocesses document images with OpenCV, recognizes their text with Tesseract, and extracts entities from the recognized text.",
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
