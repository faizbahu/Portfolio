const PROJECTS = [
  {
    category: "Meal Planning · Firebase",
    name: "Menuly App",
    stack: ["Next.js", "Firebase", "Tailwind"],
    desc: "A meal-planning app that lets users build weekly meal plans through an intuitive interface, cutting manual planning effort with REST-API-backed data.",
    href: "https://menulyapp.com",
    label: "open menulyapp.com",
  },
  {
    category: "E-Commerce · State Management",
    name: "Shopping Zone",
    stack: ["React.js", "Redux", "JavaScript"],
    desc: "A responsive e-commerce app with a working shopping cart, product filtering, and persisted state via local storage — built end to end in React.",
    href: "https://faiz-shoppingzone.com",
    label: "open faiz-shoppingzone.com",
  },
  {
    category: "AI Integration · REST APIs",
    name: "Simple AI Food App",
    stack: ["React.js", "REST APIs", "Tailwind"],
    desc: "A responsive food app with an AI-powered recommendation interface, integrating REST APIs to suggest dishes based on user input.",
    href: "https://bitbucket.org",
    label: "view on Bitbucket",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="eyebrow">03 · Featured Engineering Projects</div>
      <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)" }}>
        Things I&apos;ve shipped.
      </h2>
      <div className="projects">
        {PROJECTS.map((project, i) => (
          <div className="project-card" key={project.name}>
            <div>
              <div className="project-meta">
                <span className="project-index">
                  Project #{String(i + 1).padStart(2, "0")}
                </span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-name" style={{ marginTop: "10px" }}>
                {project.name}
              </div>
              <div className="project-stack">
                {project.stack.map((s) => (
                  <span className="tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <p className="project-desc">{project.desc}</p>
            <a
              className="project-cmd"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="prompt">$</span>
              {project.label}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
