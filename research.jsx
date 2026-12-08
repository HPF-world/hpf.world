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

const statuses = [
  {
    label: "Canonical",
    title: "Source-defined",
    text: "Controlled terms, sequence, and structural correspondence inherited from the Master Source of Truth.",
  },
  {
    label: "Interpretation",
    title: "Reasoned explanation",
    text: "An explanatory reading that does not modify canonical HPF meaning.",
  },
  {
    label: "Hypothesis",
    title: "Open to examination",
    text: "Proposed pathways and relationships that remain open empirical questions.",
  },
  {
    label: "Application",
    title: "Bounded implementation",
    text: "A specific implementation with its own scope, specifications, evaluation, and limitations.",
  },
];

export default function ResearchPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "Research & Status | HPF";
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
                className={`nav-link${item.href === "research.html" ? " active" : ""}`}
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
              className={`nav-link${item.href === "research.html" ? " active" : ""}`}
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
            <div className="eyebrow">Section 03</div>
            <h1>Research & Status</h1>
            <p>
              Make the status of each claim visible. The site should distinguish canonical structure, conceptual
              interpretation, hypothesis, operational model, and empirical validation.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="status-grid">
              {statuses.map((s) => (
                <div className="status" key={s.label}>
                  <div className="statuslabel">{s.label}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>

            <div className="grid2" style={{ marginTop: "20px" }}>
              <div className="whitecard">
                <h3>What the framework status means</h3>
                <p>
                  HPF has a defined canonical structure. That fact should not be conflated with proof that all
                  proposed mechanisms or relationships are universal, causal, necessary, sufficient, or
                  biologically established.
                </p>
              </div>
              <div className="whitecard">
                <h3>What measurement claims require</h3>
                <p>
                  5GD is canonical structural vocabulary. A validated measurement system requires specified
                  indicators, measurement methods, aggregation rules, interpretation, and validation. No
                  production scalar 5GD score is implied here.
                </p>
              </div>
            </div>

            <div className="callout">
              Editorial rule: never turn an application result into proof of Human-Layer theory; never treat
              external adjacent research as validation of HPF itself; never treat engagement as evidence of truth.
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