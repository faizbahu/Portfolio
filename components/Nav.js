export default function Nav() {
  return (
    <nav>
      <div className="nav-inner">
        <div className="brand">
          faiz<span className="accent">@</span>bahu
          <span className="accent">:~$</span>
        </div>
        <div className="navlinks">
          <a href="#about">
            <span className="mono">01.</span> About
          </a>
          <a href="#skills">
            <span className="mono">02.</span> Skills
          </a>
          <a href="#projects">
            <span className="mono">03.</span> Projects
          </a>
          <a href="#contact">
            <span className="mono">04.</span> Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
