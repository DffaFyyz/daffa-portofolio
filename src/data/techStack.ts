export const techGroups = [
  {
    label: "Languages",
    tools: ["TypeScript", "JavaScript", "Python", "Java", "C"],
  },
  {
    label: "Frontend",
    tools: ["React", "Tailwind CSS", "Vite"],
  },
  {
    label: "Backend",
    tools: ["Node.js", "Express.js", "Laravel", "REST APIs"],
  },
  {
    label: "Data",
    tools: ["PostgreSQL", "MySQL", "Redis"],
  },
  {
    label: "CI/CD & infra",
    tools: ["Git", "GitHub", "CI/CD pipelines", "Docker", "Linux", "Nginx"],
  },
  {
    label: "Machine learning",
    tools: ["XGBoost", "ResNet50", "Random Forest", "Logistic Regression"],
  },
  {
    label: "Agentic AI",
    tools: ["OpenCode", "Agent skills", "AGENTS.md"],
  },
];

export const techStack = techGroups.flatMap((group) => group.tools.map((name) => ({ name })));
