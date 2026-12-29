"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const ROLES = ["Developer", "Engineer", "Architect"];
const ROLE_INTERVAL = 2600;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, ROLE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <motion.div
          className="hero-inner"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="hero-greeting glass-text-effect">Hi, I&apos;m</h1>
          <h1 className="hero-name glass-text-effect">Faiz Bahu</h1>

          <div className="hero-roles">
            {ROLES.map((role, i) => (
              <span key={role} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {i > 0 && <span className="dot">·</span>}
                <span
                  className={`glass-role-text ${
                    i === roleIndex ? "glass-role-active" : "glass-role-inactive"
                  }`}
                >
                  {role}
                </span>
              </span>
            ))}
          </div>

          <p className="hero-tagline">
            4+ years building scalable, high-performance web apps with
            React.js, Next.js, Node.js and MongoDB — from responsive frontends
            to authenticated APIs to AI-powered features, shipped and deployed
            end to end.
          </p>

          <div className="hero-links">
            <a
              href="https://github.com/faizbahu"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/faizbahu/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <a className="btn-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </a>

          <div className="hero-scroll-hint">
            Scroll
            <svg width="12" height="14" viewBox="0 0 12 14" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M6 1v11M2 8l4 4 4-4" />
            </svg>
          </div>
        </motion.div>

        <motion.div
          className="hero-photo"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero/pic2.jpeg"
            alt="Faiz Bahu"
            loading="eager"
            className="hero-photo-img"
          />
        </motion.div>
      </div>
    </section>
  );
}
