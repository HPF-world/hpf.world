import { useState, useEffect } from "react";
import "./style.css";

const navItems = [
  { href: "index.html", label: "Home" },
  { href: "about.html", label: "About the Foundation" },
  { href: "framework.html", label: "The Framework" },
  { href: "research.html", label: "Research & Status" },
  { href: "applications.html", label: "Applications" },
  { href: "insights.html", label: "Insights & Stories" },
  { href: "community.html", label: "Community" },
];

const features = [
  {
    eyebrow: "Mic-drop · reflection",
    title: "A belief can become a cage without ever feeling like one.",
    text: "A human-scale prompt about assumptions and interpretation. It is a reflective idea, not proof of a framework claim.",
    tags: ["Short reflection", "Conceptual content"],
  },
  {
    eyebrow: "Manav Diaries · narrative",
    title: "Explore human questions through lived experience.",
    text: "Stories can help audiences relate to abstract concepts. Individual narrative should not be presented as universal evidence or as a replacement for canonical explanation.",
    tags: ["Narrative", "Human resonance"],
  },
];

export default function InsightsPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Insights & Stories | HPF";
  }, []);

  return (
    <>
      <header className="header">
        <div className="container navrow">
          <a className="brand" href="index.html" aria-label="Home">
            <div className="mark">HPF</div>
            <div className="brandname">
              HUMAN PURPOSE FOUNDATION<span>Explore the framework</span>
            </div>
          </a>

          <nav className="navlinks" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                className={`nav-link${item.href === "insights.html" ? " active" : ""}`}
                href={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="navtoggle"
            id="navtoggle"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰ Menu
          </button>
        </div>

        <nav
          className={`container mobilelinks${menuOpen ? " open" : ""}`}
          id="mobilelinks"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              className={`nav-link${item.href === "insights.html" ? " active" : ""}`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="pagehero">
          <div className="container">
            <div className="eyebrow">Section 05</div>
            <h1>Insights & Stories</h1>
            <p>
              A home for explainers, research communication, essays, Manav Diaries, mic-drop reflections, visual
              lessons, and community dialogue.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container grid2">
            {features.map((f) => (
              <article className="feature" key={f.eyebrow}>
                <div className="eyebrow">{f.eyebrow}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                {f.tags.map((tag) => (
                  <span className="sectiontag" key={tag}>
                    {tag}
                  </span>
                ))}
              </article>
            ))}
          </div>

          <div className="container" style={{ marginTop: "20px" }}>
            <div className="whitecard">
              <h3>Suggested content categories</h3>
              <p>
                Educational explainer · Research communication · Application / technology · Conceptual reflection
                · Manav Diaries · Mic-drop · Carousel / visual lesson · Long-form essay · Community dialogue
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footergrid">
            <div>
              <div className="brand" style={{ color: "white" }}>
                <div className="mark" style={{ background: "#f4f7f1", color: "#173f35" }}>
                  HPF
                </div>
                <div className="brandname" style={{ color: "white" }}>
                  HUMAN PURPOSE FOUNDATION<span style={{ color: "#b8ccc0" }}>WEBSITE CONCEPT</span>
                </div>
              </div>
              <p>
                A public communication hub for the Foundation, the Framework, its applications, and its open
                questions.
              </p>
            </div>
            <div>
              <h3>Organization</h3>
              <a href="about.html">About the Foundation</a>
              <a href="community.html">Contact & Community</a>
            </div>
            <div>
              <h3>Explore HPF</h3>
              <a href="framework.html">The Framework</a>
              <a href="research.html">Research & Status</a>
              <a href="applications.html">Applications</a>
            </div>
            <div>
              <h3>Communication</h3>
              <a href="insights.html">Insights & Stories</a>
              <p>
                Canonical sources govern HPF meaning. The website communicates that meaning; it does not replace
                the sources.
              </p>
            </div>
          </div>
          <div className="footbottom">
            <span>Team review prototype · Not a production deployment</span>
            <span>Structure · Provenance · Epistemic clarity</span>
          </div>
        </div>
      </footer>
    </>
  );
}