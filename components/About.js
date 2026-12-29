"use client";

import { motion } from "motion/react";

const TECH_GROUPS = [
  {
    title: "Languages",
    tags: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    tags: ["React.js", "Next.js (App Router)", "Redux", "Context API", "Tailwind CSS"],
  },
  {
    title: "Backend",
    tags: ["Node.js", "Express.js", "Next.js API Routes", "REST API Design", "GraphQL", "Auth.js"],
  },
  {
    title: "Databases",
    tags: ["MongoDB (Mongoose)", "PostgreSQL", "MySQL", "Firebase", "Redis"],
  },
  {
    title: "AI / LLM",
    tags: ["Anthropic Claude API", "OpenAI API", "Prompt Engineering", "AI Content Generation"],
  },
  {
    title: "Integrations",
    tags: ["Google Places API", "Payment Gateways (Polar.sh)", "Cloudinary", "Resend"],
  },
  {
    title: "DevOps & Testing",
    tags: [
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "AWS",
      "Vercel",
      "Vitest",
      "Jest",
      "React Testing Library",
    ],
  },
  {
    title: "Practices",
    tags: ["Figma", "Web Accessibility (WCAG)", "Agile/Scrum", "Jira"],
  },
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-intro">
          <motion.h2
            className="section-heading"
            {...reveal}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            About
          </motion.h2>

          <motion.p
            className="about-text"
            {...reveal}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            I&apos;m a <strong>Full Stack Developer</strong> with{" "}
            <strong>4+ years</strong> of experience building scalable,
            high-performance web applications using{" "}
            <strong>
              React.js, Next.js, Node.js, Express.js, MongoDB
            </strong>
            , TypeScript, Redux, and Tailwind CSS. I design{" "}
            <strong>RESTful APIs</strong>, implement authentication and
            database solutions, and integrate AI-powered features and
            third-party services into production apps — with a track
            record of cutting page load times by up to <strong>40%</strong>{" "}
            and frontend defects by <strong>30%</strong> through clean
            architecture and robust state management.
          </motion.p>
        </div>

        <motion.div
          className="tech-heading"
          {...reveal}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          Technologies
        </motion.div>

        <div className="tech-grid">
          {TECH_GROUPS.map((group, i) => (
            <motion.div
              className="tech-card"
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <h3>{group.title}</h3>
              <div className="tag-row">
                {group.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
