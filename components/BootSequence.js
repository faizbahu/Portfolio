"use client";

import { useEffect, useRef, useState } from "react";

const LINES = [
  { text: "> initializing system", tone: null },
  { text: "> loading modules", tone: "ok" },
  { text: "> mounting react runtime", tone: "ok" },
  { text: "> connecting to faizbahu.dev", tone: "ok" },
  { text: "> authenticating session", tone: "accent" },
  { text: "> ready.", tone: "ok" },
];

const STEP_DELAY = 340;
const START_DELAY = 250;
const HOLD_AFTER_DONE = 400;

export default function BootSequence() {
  const [count, setCount] = useState(0);
  const [hidden, setHidden] = useState(false);
  const finishedRef = useRef(false);

  // Derived, not stored: slicing an array is always safe, so no matter how
  // many times an effect fires (Next 16 dev can invoke this more than once),
  // there is no path to an out-of-bounds or undefined line entry.
  const visibleLines = LINES.slice(0, count);
  const progress = Math.round((visibleLines.length / LINES.length) * 100);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishedRef.current = true;
      setHidden(true);
      return;
    }

    const startTimer = setTimeout(() => {
      const interval = setInterval(() => {
        setCount((prev) => {
          const next = prev + 1;
          if (next >= LINES.length) {
            clearInterval(interval);
            setTimeout(() => {
              if (!finishedRef.current) {
                finishedRef.current = true;
                setHidden(true);
              }
            }, HOLD_AFTER_DONE);
          }
          return next;
        });
      }, STEP_DELAY);
    }, START_DELAY);

    return () => clearTimeout(startTimer);
  }, []);

  function handleSkip() {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setCount(LINES.length);
    setHidden(true);
  }

  return (
    <div id="boot" className={hidden ? "hidden" : ""}>
      <div className="boot-stage">
        <div className="laptop">
          <div className="laptop-glow"></div>
          <div className="laptop-screen">
            <div className="laptop-notch">
              <span></span>
            </div>
            <div className="boot-bar">
              <span className="boot-dot"></span>
              <span className="boot-dot"></span>
              <span className="boot-dot"></span>
              <span className="boot-label">
                faizbahu.dev — system console
              </span>
            </div>
            <div className="boot-body">
              <div>
                {visibleLines.map((line, i) => (
                  <div className="boot-line" key={i}>
                    <span className={(line && line.tone) || ""}>
                      {line ? line.text : ""}
                    </span>
                  </div>
                ))}
              </div>
              <div className="boot-progress-track">
                <div
                  className="boot-progress-fill"
                  style={{ width: progress + "%" }}
                ></div>
              </div>
              <div className="boot-pct">{progress}%</div>
            </div>
          </div>
          <div className="laptop-hinge"></div>
          <div className="laptop-base"></div>
        </div>
        <button className="boot-skip" onClick={handleSkip}>
          skip intro →
        </button>
      </div>
    </div>
  );
}
