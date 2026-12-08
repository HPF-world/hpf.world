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

const tiles = [
  {
    n: "01",
    title: "Education & learning",
    text: "Document a specific use case, target users, learning context, implementation, and available evaluation evidence.",
    tag: "Evidence required",
  },
  {
    n: "02",
    title: "Human-centred AI",
    text: "Explain the system boundaries, intended role of HPF concepts, safeguards, test method, and known limitations.",
    tag: "Scope required",
  },
  {
    n: "03",
    title: "Reflection & development",
    text: "Explain the reflective use and context without promising guaranteed growth or validated measurement.",
    tag: "Claims to qualify",
  },
];

export default function ApplicationsPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Applications | HPF";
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
                className={`nav-link${item.href === "applications.html" ? " active" : ""}`}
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
              className={`nav-link${item.href === "applications.html" ? " active" : ""}`}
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
            <div className="eyebrow">Section 04</div>
            <h1>Applications</h1>
            <p>
              Show concrete, bounded applications with their own status and evidence. This page should describe
              what has actually been built or evaluated—not what is merely envisioned.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container grid3">
            {tiles.map((tile) => (
              <div className="tile" key={tile.n}>
                <div className="n">{tile.n}</div>
                <h3>{tile.title}</h3>
                <p>{tile.text}</p>
                <span className="sectiontag" style={{ marginTop: "16px" }}>
                  {tile.tag}
                </span>
              </div>
            ))}
          </div>

          <div className="container" style={{ marginTop: "20px" }}>
            <div className="source-note">
              Prototype note: these are possible application categories for website architecture, not a claim that
              deployments or effectiveness have been independently demonstrated. Publish only project-verified
              application details.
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