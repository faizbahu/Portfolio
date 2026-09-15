export default function About() {
  return (
    <section id="about">
      <div className="eyebrow">01 · System Profile</div>
      <h2 style={{ fontSize: "clamp(1.7rem, 4vw, 2.3rem)" }}>
        Hello, I&apos;m Faiz Bahu.
      </h2>

      <div className="profile-card">
        <span className="profile-status">Open to opportunities</span>

        <p className="about-text">
          I&apos;m a Full Stack Developer with 5+ years of experience
          building scalable, high-performance web applications using
          React.js, Next.js, Node.js, Express.js, MongoDB, TypeScript,
          Redux, and Tailwind CSS. I design RESTful APIs, implement
          authentication and database solutions, and integrate AI-powered
          features and third-party services into production apps — with a
          track record of cutting page load times by up to 40% and
          frontend defects by 30% through clean architecture and robust
          state management.
        </p>
        <div className="badge-row">
          <span className="badge">
            M.S. Computer Science — COMSATS University Islamabad
          </span>
          <span className="badge">Meta Front-End Developer Certificate</span>
          <span className="badge">Agile / Scrum</span>
        </div>
        <div className="stat-pills">
          <div className="stat-pill">
            <div className="stat-pill-label">Full-Stack</div>
            <div className="stat-pill-value">5+ yrs experience</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-label">React &amp; Node</div>
            <div className="stat-pill-value">15+ APIs shipped</div>
          </div>
          <div className="stat-pill">
            <div className="stat-pill-label">Impact</div>
            <div className="stat-pill-value">40% faster loads</div>
          </div>
        </div>
      </div>
    </section>
  );
}
