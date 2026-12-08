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

const structureRows = [
  {
    num: "01",
    title: "Identity and origin",
    text: "Official name, organizational form, founding context, and verified background.",
  },
  {
    num: "02",
    title: "Vision and mission",
    text: "Approved Foundation statements, kept distinct from framework definitions.",
  },
  {
    num: "03",
    title: "Activities and initiatives",
    text: "What the Foundation actually does, with status and evidence where relevant.",
  },
  {
    num: "04",
    title: "People and governance",
    text: "Verified team, collaborators, governance, and contact details.",
  },
];

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "About the Foundation | HPF";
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
                className={`nav-link${item.href === "about.html" ? " active" : ""}`}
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
              className={`nav-link${item.href === "about.html" ? " active" : ""}`}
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
            <div className="eyebrow">Organization · Section 01</div>
            <h1>About the Human Purpose Foundation</h1>
            <p>
              This page is about the Foundation as an organization—not an explanation of the Human Purpose
              Framework. The final copy should be confirmed by the Foundation’s authorized representatives.
            </p>
            <span className="sectiontag">Identity</span>
            <span className="sectiontag">Vision & mission</span>
            <span className="sectiontag">Work & governance</span>
          </div>
        </section>

        <section className="section">
          <div className="container grid2">
            <div className="whitecard">
              <div className="eyebrow">Who we are</div>
              <h2>The organization behind the work.</h2>
              <p>
                The Human Purpose Foundation’s public introduction should state its legal/organizational identity,
                purpose, leadership, location, and activities using verified organizational information.
              </p>
            </div>
            <div className="whitecard">
              <div className="eyebrow">What this page should contain</div>
              <div className="structure-list">
                {structureRows.map((row) => (
                  <div className="structure-row" key={row.num}>
                    <div className="structure-num">{row.num}</div>
                    <div>
                      <b>{row.title}</b>
                      <span>{row.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="container" style={{ marginTop: "20px" }}>
            <div className="source-note">
              <b>Content needed from HPF:</b> approved Foundation vision, mission, legal/organizational
              description, verified team details, actual initiatives, and official contact information. This
              prototype intentionally does not invent these facts.
            </div>
            <div className="actions">
              <a className="btn primary" href="framework.html">
                Next: The Framework →
              </a>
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