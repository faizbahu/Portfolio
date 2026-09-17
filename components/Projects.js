"use client";

import { motion } from "motion/react";

const PROJECTS = [
  {
    glyph: "M",
    name: "Menuly App",
    stack: ["Next.js", "Firebase", "Tailwind"],
    desc: "A meal-planning app that lets users build weekly meal plans through an intuitive interface, cutting manual planning effort with REST-API-backed data.",
    href: "https://menulyapp.com",
  },
  {
    glyph: "S",
    name: "Shopping Zone",
    stack: ["React.js", "Redux", "JavaScript"],
    desc: "A responsive e-commerce app with a working shopping cart, product filtering, and persisted state via local storage — built end to end in React.",
    href: "https://faiz-shoppingzone.com",
  },
  {
    glyph: "A",
    name: "Simple AI Food App",
    stack: ["React.js", "REST APIs", "Tailwind"],
    desc: "A responsive food app with an AI-powered recommendation interface, integrating REST APIs to suggest dishes based on user input.",
    href: "https://bitbucket.org",
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="wrap">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Projects
        </motion.h2>

        <div className="project-row">
          {PROJECTS.map((project, i) => (
            <motion.div
              className="project-card"
              key={project.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div
                className="project-visual"
                style={{
                  background: `linear-gradient(150deg, #ffffff0f, #ffffff03)`,
                }}
              >
                {project.glyph}
              </div>
              <div className="project-body">
                <div className="project-top">
                  <span className="project-name">{project.name}</span>
                  <a
                    className="project-view"
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M7 17L17 7M7 7h10v10" />
                    </svg>
                  </a>
                </div>
                <p className="project-desc">{project.desc}</p>
                <div className="tag-row">
                  {project.stack.map((s) => (
                    <span className="tag" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
