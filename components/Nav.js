"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    );

    function handleScroll() {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = sections[0]?.id;
      for (const section of sections) {
        if (section.offsetTop <= y) {
          current = section.id;
        }
      }
      setActive(current);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav>
      <div className="nav-pill">
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={`nav-link${active === link.id ? " active" : ""}`}
          >
            {link.label}
            {active === link.id && (
              <motion.div
                layoutId="nav-underline"
                className="nav-underline"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
          </a>
        ))}
      </div>
    </nav>
  );
}
