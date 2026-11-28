// All site content lives here, so updating the portfolio never means touching layout code.

export const links = {
  github: "https://github.com/gss-18",
  repos: "https://github.com/gss-18?tab=repositories",
  linkedin: "https://www.linkedin.com/in/gss-trivikram/",
  email: "mailto:gsstrivikram18@gmail.com",
  cert: "https://learn.microsoft.com/api/credentials/share/en-us/TrivikramGummarajShivakumarSridevi-1368/C08877B1EF3D879F?sharingId=53DD9B63EF458BBF",
};

export const marquee = [
  "Azure OpenAI", "RAG", "MCP agents", "PyTorch", "Causal inference", "LightGBM", "FastAPI",
  "LLM evals", "Azure AI Search", ".NET", "React", "Docker", "MLflow",
];

export const projects = [
  {
    name: "nyc-congestion",
    title: "Did congestion pricing really cut traffic?",
    body: "A naive look at 1.06B trips says <b>−15.9%</b>. Model the trend that was already there: <b>−1.4%</b>. Plus a forecast API at <b>11.7% WAPE</b>.",
    img: "/projects/nyc.png",
    alt: "Event-study chart of NYC congestion pricing",
    tags: [["Causal inference", "--b"], ["LightGBM", "--o"], ["FastAPI", "--y"]],
    href: "https://gss-18.github.io/nyc-congestion/site/",
    cta: "Case study ↗",
  },
  {
    name: "abstain-rag",
    title: "When should a RAG system refuse to answer?",
    body: "A gate tuned with <b>zero labeled refusals</b> blocks <b>91%</b> of unanswerable questions before the LLM runs, and halves LLM time.",
    img: "/projects/abstain.png",
    alt: "Refusal gate results chart",
    contain: true,
    tags: [["RAG", "--g"], ["LLM evals", "--p"], ["PyTorch", "--b"]],
    href: "https://github.com/gss-18/abstain-rag",
    cta: "GitHub ↗",
  },
  {
    name: "rfp-agent",
    title: "Which federal contracts are worth bidding on?",
    body: "An MCP server + agent that scores <b>10,773</b> SAM.gov notices for your company, with plain reasons and rule checks.",
    img: "/projects/rfp.jpg",
    alt: "rfp-agent website",
    tags: [["MCP", "--p"], ["Agents", "--y"], ["Evals", "--g"]],
    href: "https://gss-18.github.io/rfp-agent/site/",
    cta: "Project page ↗",
  },
];

// Newest first. `edu` entries render as dashed milestone cards.
export const journey = [
  {
    when: "Oct 2025 – Now", now: true, emoji: "🚀", color: "--g",
    role: "Data Scientist", org: "Digital Starr Technologies",
    points: [
      "<b>Technical lead</b> on a public-sector portal: releases, code reviews, Dev/UAT/Prod deploys, client demos",
      "AI search in production: Azure OpenAI + Azure AI Search, <b>0.6 s</b> median",
      "Guardrails that rejected <b>25/25</b> junk queries and accepted <b>33/33</b> real ones",
      "An LLM-powered assistant inside a React map app, covering 100+ agencies",
      "Data pipelines over <b>2.99M</b> records; mentored two interns",
    ],
  },
  { when: "2025", emoji: "🎓", color: "--b", edu: true, role: "M.S. Data Science", org: "University of Arizona",
    points: ["NSF VITAL Prize Challenge finalist"] },
  {
    when: "Jan – Mar 2025", emoji: "📊", color: "--o",
    role: "Data Analyst, ML & Statistical Modeling", org: "Helm · Plymouth, MI",
    points: [
      "XGBoost and regression models in Azure pipelines feeding Power BI",
      "NLP on consultant feedback with Hugging Face",
      "An “Acquisition Opportunity Score” projected to raise dealer acquisition <b>42.86%</b>",
    ],
  },
  {
    when: "Sep 2023 – Aug 2024", emoji: "🔭", color: "--p",
    role: "Data Analyst & Full-Stack Developer", org: "Wyant College of Optical Sciences · Tucson",
    points: [
      "Next.js + Firebase portal for the NSF VITAL Prize Challenge (<b>finalist</b>)",
      "Real-time pipelines and dashboards, <b>+22%</b> engagement",
      "Predictive analysis that drove an <b>18%</b> retention improvement",
    ],
  },
  { when: "2023", emoji: "🎓", color: "--b", edu: true, role: "B.E. Computer Science", org: "BIT Mesra", points: [] },
  {
    when: "Dec 2022 – Jun 2023", emoji: "☁️", color: "--y",
    role: "Web Developer", org: "Brainerd Solutions · Remote",
    points: ["Multi-tenant SaaS portal on Next.js, AWS Lambda and DynamoDB"],
  },
  {
    when: "Jul 2021 – Aug 2023", emoji: "🛡️", color: "--g",
    role: "Web Developer", org: "Cloud Security Alliance, Bangalore Chapter",
    points: ["Built 15+ pages of the chapter site in Next.js and Tailwind", "Ran monthly events for <b>200+</b> participants"],
  },
  {
    when: "Apr – Oct 2022", emoji: "🕸️", color: "--o",
    role: "Project Trainee", org: "Bosch India · Bangalore",
    points: ["A data visualization tool on React, D3.js and Neo4j for exploring large graph datasets"],
  },
  {
    when: "Jun – Sep 2021", emoji: "👁️", color: "--p",
    role: "Computer Vision", org: "The Tann Mann Gaadi · Bangalore",
    points: ["Collected and annotated image data to train a YOLO object detector", "Where I got hooked on machine learning"],
  },
];

export const facts = [
  ["🎓", "M.S. Data Science", "University of Arizona"],
  ["🏆", "NSF VITAL Prize", "Challenge finalist"],
  ["🧪", "721 tests", "shipping AI to production"],
  ["🧑‍🏫", "Mentor", "to two data interns"],
];

export const skills = [
  ["LLMs & RAG", "--g", ["Azure OpenAI", "Azure AI Search", "Copilot Studio", "RAG", "MCP", "LangGraph", "LLM evals", "Ollama"]],
  ["Machine learning", "--b", ["PyTorch", "Hugging Face", "scikit-learn", "XGBoost", "LightGBM", "Causal inference", "Fine-tuning"]],
  ["Engineering", "--p", ["Python", "SQL", "C#/.NET", "TypeScript", "FastAPI", "React", "Next.js"]],
  ["Cloud & MLOps", "--o", ["Azure", "AWS", "Docker", "GitHub Actions", "MLflow", "SQL Server", "Power BI"]],
];

// The hero's tiny "agent": each answer shows the tool call first, and off-topic questions are refused.
export const chat = [
  ["What do you do?", [["t", "→ tool: read_profile()"], ["a", "I'm a Data Scientist at Digital Starr. I lead AI search on a state government portal: Azure OpenAI + AI Search, 0.6 s median."]]],
  ["Best project?", [["t", "→ tool: list_projects(sort='impact')"], ["a", "abstain-rag! It refuses 91% of questions it can't answer, before the LLM even runs. 🙂"]]],
  ["Your stack?", [["t", "→ tool: get_skills(top=5)"], ["a", "Python, Azure OpenAI, Azure AI Search, PyTorch and FastAPI. Plus .NET and React when the product needs it."]]],
  ["Pizza near you?", [["t", "→ relevance 0.12 < floor 0.61 · refused"], ["a", "That's outside what I know, so I won't guess. Ask me about AI or data instead! 🍕"]]],
];
