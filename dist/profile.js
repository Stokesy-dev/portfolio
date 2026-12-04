// Portfolio content. Set resume or alternateAvatar to a local asset path or a hosted URL.
window.portfolio = {
  name: "Soham Warad",
  location: "Pune, India",
  bio: "I build software and explore applied AI, from competitive programming tools to football rules Q&A. I’m pursuing a B.Tech in Computer Science at MIT World Peace University.",
  roles: ["Software Engineering & AI", "Applied Machine Learning", "Full-Stack Development"],
  email: "waradsoham04@gmail.com",
  resume: "",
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
      title: "CpCoach",
      category: "Competitive programming",
      art: "violet",
      icon: "code",
      description: "An AI coach that analyzes Codeforces performance and adjusts practice difficulty to target weak areas.",
      details: "CpCoach uses a programmer’s Codeforces history to identify weak areas and adapt the difficulty of practice problems. It gives competitive programmers a way to focus their practice on topics that need more work.",
      stack: ["TypeScript", "React", "Node.js", "Prisma"],
      repository: "https://github.com/Stokesy-dev/cp-coach"
    },
    {
      title: "AI Career Consultant",
      category: "Career recommendations",
      art: "amber",
      icon: "briefcase",
      description: "Ranks career paths using your skills, interests, and goals, then suggests practical next steps.",
      details: "The Express gateway passes a user profile to FastAPI for ranked career recommendations, reasoning, skill gaps, and a 30-day plan. Recommendations can run through a local Ollama model or a transparent scoring fallback.",
      stack: ["Express", "FastAPI", "Ollama", "Docker"],
      repository: "https://github.com/Stokesy-dev/ai-career-consultant"
    },
    {
      title: "RefBot RAG",
      category: "Retrieval-augmented generation",
      art: "green",
      icon: "book",
      description: "A football rules Q&A bot that answers from the IFAB Laws of the Game and cites the relevant pages.",
      details: "RefBot splits the rulebook along its structure, retrieves relevant passages with FAISS, and generates answers using Llama through Groq. Page-level citations let readers verify an answer against the rulebook.",
      stack: ["Python", "FAISS", "Groq"],
      repository: "https://github.com/Stokesy-dev/refbot-rag"
    },
    {
      title: "Real-Time Order Tracking",
      category: "Backend engineering",
      art: "blue",
      icon: "activity",
      description: "A live order dashboard that pushes PostgreSQL updates to the browser without client polling.",
      details: "The backend listens for PostgreSQL notifications and streams order changes to clients over Server-Sent Events. This project shows how database events can drive live interfaces.",
      stack: ["Node.js", "Express", "PostgreSQL", "SSE"],
      url: "https://orders-realtime.onrender.com",
      repository: "https://github.com/Stokesy-dev/Atypical-Assignment"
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
