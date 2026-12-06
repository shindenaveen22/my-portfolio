const technologies = [
  "React.js",
  "JavaScript",
  "Responsive UI",
  "REST APIs",
  "Python",
  "Clean code",
];

function TechnologyList({ decorative = false }) {
  return (
    <ul className="tech-ticker-list" aria-hidden={decorative || undefined}>
      {technologies.map((technology) => (
        <li key={technology}>{technology}</li>
      ))}
    </ul>
  );
}

function TechTicker() {
  return (
    <section className="tech-ticker" aria-label="Technologies and areas of focus">
      <div className="page-width tech-ticker-inner">
        <p className="eyebrow tech-ticker-label">WHAT I WORK WITH</p>
        <div className="tech-ticker-window">
          <div className="tech-ticker-track">
            <TechnologyList />
            <TechnologyList decorative />
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechTicker;
