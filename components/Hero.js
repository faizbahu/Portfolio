"use client";

import { useEffect, useRef, useState } from "react";

// Real descriptors pulled straight from the CV's core competencies —
// cycles as you scroll, echoing the "scrub" hero from the reference.
const TAGLINES = [
  "Full Stack Developer",
  "React & Next.js Specialist",
  "API & Systems Architect",
];

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const heroRef = useRef(null);
  const photoRef = useRef(null);

  useEffect(() => {
    function handleScroll() {
      const hero = heroRef.current;
      const photo = photoRef.current;
      if (!hero) return;

      const rect = hero.getBoundingClientRect();
      const total = rect.height;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = total > 0 ? scrolled / total : 0;

      const index = Math.min(
        TAGLINES.length - 1,
        Math.floor(progress * TAGLINES.length)
      );
      setTaglineIndex(index);

      if (photo) {
        const scale = 1 + progress * 0.12;
        const rotate = progress * 2.5;
        photo.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
        photo.style.filter = `saturate(${1 + progress * 0.15})`;
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="hero-light" ref={heroRef} id="top">
      <div className="hero">
        <div>
          <div className="hero-eyebrow">Hi, I&apos;m Faiz</div>
          <h1 className="hero-title">{TAGLINES[taglineIndex]}</h1>
          <p className="hero-tagline">
            5+ years building scalable, high-performance web apps with
            React.js, Next.js, Node.js and MongoDB — from responsive
            frontends to authenticated APIs to AI-powered features, shipped
            and deployed end to end.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-primary" href="#projects">
              View My Work
            </a>
            <a className="btn btn-ghost" href="#contact">
              Contact Me
            </a>
          </div>
          <div className="hero-scrub-hint">
            <svg
              width="12"
              height="14"
              viewBox="0 0 12 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
            >
              <path d="M6 1v11M2 8l4 4 4-4" />
            </svg>
            scroll to scrub
          </div>
        </div>
        <div className="hero-photo-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={photoRef}
            className="hero-photo"
            src="/photo.jpeg"
            alt="Faiz Bahu"
          />
        </div>
      </div>
    </section>
  );
}
