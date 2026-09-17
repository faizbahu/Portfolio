"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const ROLES = ["Developer", "Engineer", "Architect"];
const ROLE_INTERVAL = 2600;

// Empty for now — Faiz will drop pic1.jpg..pic4.jpg into
// public/images/hero/ and this array gets an `src` per slot.
// POLAROID_SLOTS
const POLAROID_SLOTS = [
  { key: "tl", className: "polaroid-corner tl", rotate: -6 },
  { key: "tr", className: "polaroid-corner tr", rotate: 5 },
  { key: "bl", className: "polaroid-corner bl", rotate: 4 },
  { key: "br", className: "polaroid-corner br", rotate: -5 },
];

function PolaroidPlaceholder() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      className="polaroid-placeholder-icon"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <circle cx="9" cy="11" r="2" />
      <path d="M21 15l-5-4-4 3.5L9 12l-6 5" />
    </svg>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const heroRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, ROLE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia("(max-width: 680px)").matches) return;

    function handleMove(e) {
      const rect = hero.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      hero.querySelectorAll(".polaroid-frame").forEach((frame) => {
        const strength = 8;
        frame.style.transform = `rotateY(${px * strength}deg) rotateX(${-py * strength}deg)`;
      });
    }

    function handleLeave() {
      hero.querySelectorAll(".polaroid-frame").forEach((frame) => {
        frame.style.transform = "rotateY(0deg) rotateX(0deg)";
      });
    }

    hero.addEventListener("mousemove", handleMove);
    hero.addEventListener("mouseleave", handleLeave);
    return () => {
      hero.removeEventListener("mousemove", handleMove);
      hero.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <section className="hero" ref={heroRef} id="home">
      {POLAROID_SLOTS.map((slot) => (
        <div
          className={slot.className}
          key={slot.key}
          style={{ transform: `rotate(${slot.rotate}deg)` }}
        >
          <div className="polaroid-image">
            <div className="polaroid-frame">
              <PolaroidPlaceholder />
            </div>
          </div>
        </div>
      ))}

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
          5+ years building scalable, high-performance web apps with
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
    </section>
  );
}
