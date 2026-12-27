import { useEffect, useRef, useState } from "react";
import profileImage from "./assets/naveen-profile.png";
import TechTicker from "./components/TechTicker";

const skillGroups = [
  {
    title: "Frontend",
    items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Web Design"],
  },
  {
    title: "UI & Forms",
    items: ["JSX", "React Hooks", "React Router", "Formik", "Yup"],
  },
  {
    title: "APIs & Backend",
    items: ["Python", "Flask", "REST APIs", "JSON", "Axios"],
  },
  {
    title: "Tools & Concepts",
    items: ["Git", "GitHub", "VS Code", "Vite", "Object-Oriented Programming"],
  },
];

const projects = [
  {
    number: "01",
    title: <>Face Authentication<br />Secure Voting System</>,
    period: "SEPTEMBER 2025 — APRIL 2026",
    summary:
      "A responsive voting application built to support voter verification and election management through a clear voter and administrator experience.",
    highlights: [
      "Implemented facial authentication using Python and OpenCV, with REST API integration for voter verification.",
      "Integrated database management, authentication, and real-time vote counting.",
      "Designed separate, user-friendly flows for voters and administrators.",
    ],
    tools: ["HTML5", "CSS3", "JavaScript", "Python Flask", "OpenCV", "REST APIs"],
    link: "https://github.com/shindenaveen22/face-recognition-voting-system",
  },
  {
    number: "02",
    title: <>React.js Product<br />Management Application</>,
    period: "JULY 2026 — AUGUST 2026",
    summary:
      "A React and Vite application for managing products, with reusable UI, category filtering, form validation, and API-based product operations.",
    highlights: [
      "Organized features into reusable React components and added lazy-loaded React Router pages.",
      "Built controlled, uncontrolled, and Formik forms with Yup field validation.",
      "Added category-based filtering and connected product operations to REST APIs with Axios.",
    ],
    tools: ["React.js", "JavaScript", "Vite", "React Router", "Formik", "Yup", "Axios"],
  },
];

const education = [
  {
    institution: "SR University",
    location: "Warangal, Telangana",
    degree: "Master of Computer Applications (MCA)",
    period: "2024 — 2026",
    result: "90%",
  },
  {
    institution: "Masterji Degree and PG College",
    location: "Warangal, Telangana",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2021 — 2024",
    result: "78%",
  },
];

const certifications = [
  {
    name: "HTML — Beginners",
    provider: "Infosys Springboard",
    date: "March 2025",
  },
  {
    name: "Introduction to Python",
    provider: "Infosys Springboard",
    date: "July 2026",
  },
  {
    name: "SQL and Relational Databases 101",
    provider: "Cognitive Class, IBM Developer Skills Network",
    date: "July 2026",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    let animationFrame = 0;

    const updateScrollProgress = () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        progressRef.current?.style.setProperty(
          "transform",
          `scaleX(${Math.min(progress, 1)})`,
        );
      });
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);

    const elements = document.querySelectorAll(".scroll-reveal");
    const revealAll = () => elements.forEach((element) => element.classList.add("is-visible"));

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      revealAll();
      return () => {
        cancelAnimationFrame(animationFrame);
        window.removeEventListener("scroll", updateScrollProgress);
        window.removeEventListener("resize", updateScrollProgress);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />
      <header className="site-header">
        <nav className="site-nav page-width" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Naveen Kumar Sindhe, home">
            NK<span>.</span>
          </a>

          <button
            className="menu-btn"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
          </button>

          <div
            className={`nav-links${menuOpen ? " open" : ""}`}
            id="primary-navigation"
          >
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#skills" onClick={closeMenu}>Skills</a>
            <a href="#projects" onClick={closeMenu}>Projects</a>
            <a href="#education" onClick={closeMenu}>Education</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href="/Naveen%20Kumar%20Resume22.pdf" target="_blank" rel="noreferrer">
              View résumé <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero page-width" id="home">
          <div className="hero-copy">
            <p className="eyebrow availability">
              <span className="status-dot" />
              Open to entry-level opportunities
            </p>
            <p className="hero-intro">Hello, I’m <strong>Naveen Kumar Sindhe</strong></p>
            <h1>
              Front-end developer
              <span> building for the web.</span>
            </h1>
            <p className="hero-description">
              MCA graduate (2026) from SR University with a solid foundation in HTML5, CSS3, JavaScript, and React.js. 
              Skilled in developing responsive, user-friendly web interfaces and integrating REST APIs. 
              Experienced in applying frontend development concepts through academic and personal projects. 
              Eager to contribute technical skills, collaborate with development teams, and build scalable, 
              high-quality web applications.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <span aria-hidden="true">↘</span>
              </a>
              <a className="button button-secondary" href="/Naveen%20Kumar%20Resume22.pdf" target="_blank" rel="noreferrer">
                View résumé <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-meta" aria-label="Education and location">
              <div>
                <span className="meta-number">90%</span>
                <span>MCA · SR University</span>
              </div>
              <div>
                <span className="meta-number">IN</span>
                <span>Hyderabad, India</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-orbit orbit-one" />
            <div className="portrait-orbit orbit-two" />
            <div className="portrait-frame">
              <img src={profileImage} alt="Portrait of Naveen Kumar Sindhe" />
            </div>
            <div className="portrait-note">
              <span className="note-mark">✳</span>
              <span>Curious by nature.<br />Developer by choice.</span>
            </div>
            <div className="portrait-index">FRONT-END DEVELOPER <span>·</span> 2026</div>
          </div>
        </section>

        <TechTicker />

        <section className="section section-about" id="about">
          <div className="page-width about-grid">
            <div className="section-heading scroll-reveal">
              <p className="eyebrow"><span className="section-index">01</span> ABOUT ME</p>
              <h2>Curiosity, craft, and a focus on <span>the details.</span></h2>
            </div>
            <div className="about-copy scroll-reveal">
              <p>
                I’m a front-end developer with a Master of Computer Applications
                from SR University. I enjoy turning product requirements into
                responsive React interfaces that are clear, useful, and easy to navigate.
              </p>
              <p>
                My project work includes reusable components, client-side
                routing, form validation, category filters, and REST API
                integration. I’m now looking for an entry-level role where I
                can contribute, learn from a team, and keep growing.
              </p>
              <a className="text-link" href="#contact">
                Let’s talk about your team <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section section-skills" id="skills">
          <div className="page-width">
            <div className="section-heading scroll-reveal">
              <p className="eyebrow"><span className="section-index">02</span> SKILLS & TECHNOLOGIES</p>
              <h2>A practical toolkit for <span>building the web.</span></h2>
            </div>
            <div className="skill-groups">
              {skillGroups.map((group, index) => (
                <article className="skill-group scroll-reveal" key={group.title}>
                  <p className="skill-group-index">0{index + 1}</p>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-projects" id="projects">
          <div className="page-width">
            <div className="section-heading project-heading scroll-reveal">
              <p className="eyebrow"><span className="section-index">03</span> PROJECTS</p>
              <h2>Learning by <span>building.</span></h2>
              <p className="section-subtitle">
                Selected academic projects, from authentication workflows to product management.
              </p>
            </div>
            <div className="project-list">
              {projects.map((project, index) => (
                <article
                  className={`project-card ${index === 0 ? "project-card-dark" : "project-card-light"} scroll-reveal`}
                  key={project.number}
                >
                  <div className="project-topline">
                    <span className="project-kicker">PROJECT {project.number}</span>
                    <span className="project-year">{project.period}</span>
                  </div>
                  <div className="project-content">
                    <div className="project-overview">
                      <h3>{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>
                    </div>
                    <div className="project-details">
                      <ul className="project-highlights">
                        {project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                      </ul>
                      <div className="project-tools" aria-label="Technologies used">
                        {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                      </div>
                      {project.link && (
                        <a
                          className="project-link"
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Explore on GitHub <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                  <span className="project-watermark" aria-hidden="true">{project.number}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-credentials" id="education">
          <div className="page-width">
            <div className="section-heading scroll-reveal">
              <p className="eyebrow"><span className="section-index">04</span> EDUCATION & LEARNING</p>
              <h2>Grounded in learning.<br /><span>Growing through practice.</span></h2>
            </div>
            <div className="credentials-grid">
              <div className="credential-column scroll-reveal">
                <h3 className="credential-heading">Education</h3>
                <div className="credential-list">
                  {education.map((item) => (
                    <article className="education-item" key={item.institution}>
                      <div className="credential-topline">
                        <h4>{item.institution}</h4>
                        <span>{item.period}</span>
                      </div>
                      <p>{item.degree}</p>
                      <div className="credential-foot">
                        <span>{item.location}</span>
                        <strong>{item.result}</strong>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
              <div className="credential-column scroll-reveal">
                <h3 className="credential-heading">Certifications</h3>
                <div className="credential-list">
                  {certifications.map((certification) => (
                    <article className="certification-item" key={certification.name}>
                      <span className="certification-mark" aria-hidden="true">↗</span>
                      <div>
                        <h4>{certification.name}</h4>
                        <p>{certification.provider}</p>
                      </div>
                      <span className="certification-date">{certification.date}</span>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-inner">
            <p className="eyebrow"><span className="section-index">05</span> LET’S CONNECT</p>
            <h2>Have a role in mind?<br /><span>Let’s talk.</span></h2>
            <p className="contact-copy">
             I am actively seeking an entry-level Frontend Developer opportunity where I 
              can apply my skills in React.js, JavaScript, HTML and CSS. I would welcome the 
              opportunity to discuss my projects, technical abilities and how I 
              can contribute to your team while growing as a software developer.
            </p>
            <a className="button button-light" href="mailto:naveenkumarsindhe35@gmail.com">
              Email Naveen <span aria-hidden="true">↗</span>
            </a>
            <div className="social-links">
              <a href="mailto:naveenkumarsindhe35@gmail.com">
                naveenkumarsindhe35@gmail.com <span aria-hidden="true">↗</span>
              </a>
              <a href="tel:+917997487310">
                +91 79974 87310 <span aria-hidden="true">↗</span>
              </a>
              <a href="https://www.linkedin.com/in/naveenkumar9908" target="_blank" rel="noreferrer">
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/shindenaveen22" target="_blank" rel="noreferrer">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <span className="contact-decoration" aria-hidden="true">NK</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="brand footer-brand" href="#home">NK<span>.</span></a>
          <p>Designed and built with care by Naveen Kumar Sindhe.</p>
          <p>© {new Date().getFullYear()}</p>
        </div>
      </footer>
    </>
  );
}

export default App;
