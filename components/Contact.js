"use client";

import { useState } from "react";

export default function Contact() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const fullName = [firstName, lastName].filter(Boolean).join(" ");

  function renderVal(value, placeholder) {
    if (!value) {
      return <span className="val empty">{placeholder}</span>;
    }
    return <span className="val">&quot;{value}&quot;</span>;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${fullName || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${fullName}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:faizbahu123@gmail.com?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact">
      <div className="contact-panel">
        <div className="eyebrow">04 · Live Dispatch Mode</div>
        <h2 style={{ fontSize: "clamp(1.6rem, 4vw, 2.1rem)" }}>
          Let&apos;s build something exceptional.
        </h2>
        <p>
          Fill out the transmission form, or reach me directly — either
          way, open to full-stack roles and freelance projects.
        </p>

        <div className="contact-grid">
          <div className="json-preview">
            <div>{"{"}</div>
            <div>
              &nbsp;&nbsp;<span className="key">sender</span>:{" "}
              {renderVal(fullName, "[awaiting name]")},
            </div>
            <div>
              &nbsp;&nbsp;<span className="key">email</span>:{" "}
              {renderVal(email, "[awaiting email]")},
            </div>
            <div>
              &nbsp;&nbsp;<span className="key">message</span>:{" "}
              {renderVal(message, "[awaiting message]")}
            </div>
            <div>{"}"}</div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input
                id="firstName"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
              <input
                id="lastName"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />
            </div>
            <input
              id="email"
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <textarea
              id="message"
              placeholder="Type your message here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <div className="contact-links">
              <button type="submit" className="btn btn-primary">
                Let&apos;s get started →
              </button>
              <a className="btn btn-ghost" href="tel:+923188334731">
                ☎ +92 318 8334731
              </a>
              <a
                className="btn btn-ghost"
                href="https://github.com/faizbahu"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
              <a
                className="btn btn-ghost"
                href="https://www.linkedin.com/in/faizbahu/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
