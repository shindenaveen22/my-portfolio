import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <nav>
        <h2>NAVEEN</h2>

        <div className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </div>
        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </nav>

      <section className="hero">

        <div className="availability">
          <span></span>
          Open to Full-Time Opportunities
        </div>

        <p className="hero-greeting">Hi, I'm</p>

        <h1>Naveen Kumar</h1>

        <h2>Front-End Developer</h2>

        <p>
          I build responsive and interactive web experiences
          with HTML, CSS, JavaScript and React.
        </p>

        <div className="hero-buttons">

          <a href="#projects">
            View Projects
          </a>

          <a href="#contact">
            Contact Me
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Resume
          </a>

        </div>

      </section>
      <section id="about" className="about">
        <p>ABOUT ME</p>
        <h2>
          I'm an MCA graduate focused on building clean, responsive and
          user-friendly web experiences.
        </h2>
        <p className="about-text">
          I enjoy turning ideas into functional web applications using
          HTML, CSS, JavaScript and React. I'm continuously improving my
          development skills and building projects to strengthen my
          understanding of modern web development.
        </p>
      </section>
      <section id="skills" className="skills">
        <p>MY SKILLS</p>
        <h2>Technologies I work with</h2>
        <div className="skills-list">
          <div className="skill-card">
            <h3>HTML</h3>
            <p>Semantic & Accessible Markup</p>
          </div>

          <div className="skill-card">
            <h3>CSS</h3>
            <p>Responsive Web Design</p>
          </div>

          <div className="skill-card">
            <h3>JavaScript</h3>
            <p>ES6+ & Interactive Web Apps</p>
          </div>

          <div className="skill-card">
            <h3>React.js</h3>
            <p>Component-Based UI Development</p>
          </div>

          <div className="skill-card">
            <h3>Python</h3>
            <p>Basic Programming & APIs</p>
          </div>

          <div className="skill-card">
            <h3>Git & GitHub</h3>
            <p>Version Control & Collaboration</p>
          </div>
        </div>
      </section>
      <section id="projects" className="projects">
        <p>MY WORK</p>
        <h2>What I've Built</h2>

        <div className="project-card">
          <h3>Face Authentication Secure Voting System</h3>
          <p className="project-label">
            Secure Web Application • Facial Authentication • Voting System
          </p>
          <p>
            A secure voting web application designed to authenticate voters
            using facial recognition and provide a simple, reliable voting
            experience.
          </p>
          <div className="project-tech">
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
            <span>Python</span>
            <span>Flask</span>
            <span>OpenCV</span>
            <span>Blockchain</span>
          </div>
          <a
            className="project-link"
            href="https://github.com/shindenaveen22/face-recognition-voting-system"
            target="_blank"
            rel="noreferrer"
          >
            View Project →
          </a>

        </div>
      </section>
      <section className="journey">
        <p>MY JOURNEY</p>

        <h2>Learning. Building. Improving.</h2>

        <div className="journey-list">

          <div className="journey-item">
            <span>01</span>
            <div>
              <h3>Foundation</h3>
              <p>
                Started with HTML, CSS and JavaScript fundamentals,
                focusing on building responsive and user-friendly interfaces.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span>02</span>
            <div>
              <h3>Building</h3>
              <p>
                Progressed into React.js and started building interactive
                web applications and practical projects.
              </p>
            </div>
          </div>

          <div className="journey-item">
            <span>03</span>
            <div>
              <h3>Improving</h3>
              <p>
                Continuously strengthening my skills through projects,
                APIs, Python and GitHub.
              </p>
            </div>
          </div>

        </div>
      </section>
      <section id="contact" className="contact">
        <p>GET IN TOUCH</p>
        <h2>Let's build something together.</h2>

        <p className="contact-highlight">
          Open to full-time Front-End Developer opportunities.
        </p>
        <p className="contact-text">
          I'm currently open to full-time Front-End Developer opportunities.
          Feel free to connect with me.
        </p>

        <div className="contact-links">
          <a href="mailto:naveenkumarsindhe35@gmail.com">Email Me</a>
          <a
            href="https://www.linkedin.com/in/naveenkumar9908"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/shindenaveen22"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>
      <footer>
        <p>© 2026 Naveen Kumar. Built with React.</p>
      </footer>
    </>
  );
}

export default App;