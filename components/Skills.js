const GROUPS = [
  {
    title: "Languages & Frameworks",
    tags: [
      "JavaScript (ES6+)",
      "TypeScript",
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
    ],
  },
  {
    title: "State & Styling",
    tags: ["Redux", "Context API", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Databases",
    tags: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"],
  },
  {
    title: "DevOps & Tools",
    tags: [
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Vitest",
      "Figma",
      "Jira",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <div className="eyebrow">02 · Skills</div>
      <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)" }}>
        $ ls ./tech-stack
      </h2>
      <div className="skills-grid">
        {GROUPS.map((group) => (
          <div className="skill-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="skill-tags">
              {group.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
