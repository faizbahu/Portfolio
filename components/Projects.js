"use client";

import Image from "next/image";
import { motion } from "motion/react";

const PROJECTS = [
  {
    name: "Map Site Builder",
    image: "/images/projects/mapsitebuilder.png",
    stack: ["Next.js", "TypeScript", "MongoDB", "Claude AI", "Google Places API"],
    desc: "A SaaS that turns a Google Maps business listing into a ready one-page website in about a minute — Claude AI writes the content, with Polar.sh payments, custom subdomains & domains, and an admin dashboard for funnel tracking.",
    href: "https://mapsitebuilder.com",
  },
  {
    name: "URL Shortener",
    image: "/images/projects/url-shortener.png",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
    desc: "A MERN app to generate short links, manage them from a dashboard and redirect visitors — with JWT auth, REST APIs for full CRUD, and click analytics backed by indexed short codes for fast redirects.",
    href: "https://shrturl-fb.vercel.app",
  },
  {
    name: "Shopping Zone",
    image: "/images/projects/shopping-zone.png",
    stack: ["React.js", "Redux", "JavaScript"],
    desc: "A responsive e-commerce app with a working shopping cart, product filtering, and persisted state via local storage — built end to end in React.",
    href: "https://faiz-shoppingzone.onrender.com",
  },
  {
    name: "Menuly App",
    image: "/images/projects/menuly.svg",
    stack: ["Next.js", "Firebase", "Tailwind CSS", "REST APIs"],
    desc: "A meal-planning app that lets users build weekly meal plans through an intuitive interface, cutting manual planning effort with REST-API-backed data.",
    href: "https://menulyapp.com",
  },
  {
    name: "Simple AI Food App",
    image: "/images/projects/ai-food.svg",
    stack: ["React.js", "REST APIs", "Tailwind CSS"],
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
              <a
                className="project-visual"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name}`}
              >
                <Image
                  src={project.image}
                  alt={`${project.name} preview`}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 960px) 50vw, 33vw"
                  className="project-img"
                />
              </a>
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
