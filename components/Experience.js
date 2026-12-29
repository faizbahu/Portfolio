"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const ROLES = [
  {
    company: "Prompt Sphere",
    place: "Islamabad, Pakistan",
    role: "Full Stack Developer",
    dates: "Sep 2026 – Present",
    bullets: [
      <>Develop and maintain a full-stack admin panel using React.js, Next.js, Node.js, Express.js, and PostgreSQL/MongoDB.</>,
      <>Own both frontend and backend — RESTful and GraphQL APIs, Redis caching, database operations, and authentication.</>,
      <>Optimized admin panel performance, improving speed by <strong>15%</strong>, and built reusable components tested with Jest and React Testing Library.</>,
      <>Moving key services toward a microservices architecture, containerized with Docker and deployed on AWS.</>,
    ],
    tags: ["React.js", "Next.js", "Node.js", "GraphQL", "PostgreSQL", "Redis", "Docker", "AWS"],
  },
  {
    company: "MAAC",
    place: "Medina, Saudi Arabia",
    role: "Full Stack Developer",
    dates: "Apr 2025 – Aug 2026",
    bullets: [
      <>Developed and maintained 10+ full-stack features using React.js, Next.js, Node.js, Express.js, and MongoDB, focusing on scalable, production-ready solutions.</>,
      <>Designed and integrated 15+ RESTful APIs, implementing authentication, authorization, and secure frontend–backend communication.</>,
      <>Built 30+ reusable UI components with React.js and Tailwind CSS, keeping the user experience consistent.</>,
      <>Optimized application performance and resolved frontend, backend, API, and deployment issues, contributing to <strong>30%</strong> faster page loads.</>,
    ],
    tags: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Firebase"],
  },
  {
    company: "Stack One",
    place: "Islamabad, Pakistan",
    role: "Frontend Developer",
    dates: "May 2023 – Feb 2025",
    bullets: [
      <>Built scalable, high-performance web apps with React.js and Tailwind CSS, converting Figma designs into reusable components serving <strong>10K+</strong> users.</>,
      <>Integrated 20+ RESTful services and implemented robust state management with Redux/Context API, reducing frontend defects by <strong>30%</strong>.</>,
      <>Reduced deployment time by <strong>35%</strong> through CI/CD automation with GitHub Actions and Vercel; cut page load times by <strong>40%</strong>.</>,
    ],
    tags: ["React.js", "Tailwind CSS", "Redux", "Vitest", "GitHub Actions", "Vercel", "Figma"],
  },
  {
    company: "Bakhbar Kissan",
    place: "Islamabad, Pakistan",
    role: "Web Developer",
    dates: "Nov 2022 – Apr 2023",
    bullets: [
      <>Developed and maintained 5+ responsive web applications using React.js and JavaScript.</>,
      <>Built 25+ reusable React components, reducing development time by <strong>30%</strong> and improving UI consistency.</>,
      <>Improved application performance by <strong>40%</strong> using code splitting, lazy loading, and image optimization.</>,
    ],
    tags: ["React.js", "JavaScript", "Performance"],
  },
  {
    company: "Cloud Services",
    place: "Islamabad, Pakistan",
    role: "Junior Software Engineer",
    dates: "Jun 2022 – Sep 2022",
    bullets: [
      <>Developed 10+ frontend features for client-facing applications in an Agile environment.</>,
      <>Built reusable React components and responsive layouts, reducing repetitive development effort by <strong>25%</strong>.</>,
    ],
    tags: ["React.js", "Agile", "JavaScript"],
  },
  {
    company: "NESCOM",
    place: "Rawalpindi, Pakistan",
    role: "Frontend Intern",
    dates: "Oct 2021 – Jan 2022",
    bullets: [
      <>Assisted in developing and testing frontend features, contributing to 3+ internal web modules.</>,
    ],
    tags: ["React.js", "JavaScript"],
  },
  {
    company: "BCD Apps",
    place: "Rawalpindi, Pakistan",
    role: "Frontend Intern",
    dates: "Sep 2020 – Jul 2021",
    bullets: [
      <>Developed responsive web interfaces using HTML5, CSS3, JavaScript, and React.js.</>,
      <>Converted Figma designs into responsive, pixel-perfect webpages.</>,
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Figma"],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });
  const dotTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" ref={sectionRef}>
      <div className="wrap">
        <motion.h2
          className="section-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          Experience
        </motion.h2>

        <div className="timeline">
          <div className="timeline-line">
            <motion.div className="timeline-dot" style={{ top: dotTop }} />
          </div>

          <div className="timeline-cards">
            {ROLES.map((job, i) => {
              const side = i % 2 === 0 ? "left" : "right";
              return (
                <motion.div
                  className={`exp-card side-${side}`}
                  key={job.company + job.dates}
                  initial={{ opacity: 0, x: side === "left" ? -48 : 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <div className="exp-top">
                    <div>
                      <div className="exp-company">{job.company}</div>
                      <div style={{ color: "var(--text-dim)", fontSize: "0.85rem", marginTop: 2 }}>
                        {job.place}
                      </div>
                    </div>
                    <span className="exp-dates">{job.dates}</span>
                  </div>
                  <div className="exp-role">{job.role}</div>
                  <ul className="exp-bullets">
                    {job.bullets.map((bullet, bi) => (
                      <li key={bi}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="tag-row exp-tags">
                    {job.tags.map((tag) => (
                      <span className="tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
