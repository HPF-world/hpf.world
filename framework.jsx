import { useState, useEffect } from "react";
import "./style.css";
import PrimaryCycle from "./HPF Primary Cycle.jsx";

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
    level: 7,
    component: "Domains",
    elements: "Observe; Understand; Think; Decide; Perform; Experience; Repeat",
    note: "Seven canonical domains; the Primary Cycle is continuous.",
  },
  {
    level: 6,
    component: "Context · 6W",
    elements: "What → Where → When → Who → Why → How",
    note: "Ordered contextual dimensions; not a physical or mathematical spacetime model.",
  },
  {
    level: 5,
    component: "Growth & Development · 5GD",
    elements: "Sensory; Cognitive; Emotional; Social; Spiritual",
    note: "Canonical vocabulary; detailed indicators require subordinate specification and validation.",
  },
  {
    level: 4,
    component: "Reality Aligners",
    elements: "Individual Internal; Individual External; Collective Internal; Collective External",
    note: "Canonical categories; detailed operationalization belongs to subordinate specifications.",
  },
  {
    level: 3,
    component: "Tri-State Changes",
    elements: "Truth; Indeterminacy; Falsity",
    note: "Preserve the three canonical categories without assuming implementation details.",
  },
  {
    level: 2,
    component: "Duality Nature",
    elements: "Certainty; Uncertainty",
    note: "Canonical duality vocabulary.",
  },
  {
    level: 1,
    component: "Human Purpose",
    elements: "Human Purpose",
    note: "The central purpose within the higher-order structure.",
  },
];

const subdomainGroups = [
  {
    num: "01",
    name: "Observe",
    items: [
      "Perceptual Observing",
      "Continuous Observing",
      "Analytical Observing",
      "Reflective Observing",
      "External Observing",
      "Internal Observing",
      "Active Observing",
    ],
  },
  {
    num: "02",
    name: "Understand",
    items: [
      "Conceptual Understanding",
      "Empathetic Understanding",
      "Contextual Understanding",
      "Intuitive Understanding",
      "Adaptive Understanding",
      "Reflective Understanding",
      "Interdisciplinary Understanding",
    ],
  },
  {
    num: "03",
    name: "Think",
    items: [
      "Logical Thinking",
      "Creative Thinking",
      "Critical Thinking",
      "Abstract Thinking",
      "System Thinking",
      "Analytical Thinking",
      "Holistic Thinking",
    ],
  },
  {
    num: "04",
    name: "Decide",
    items: [
      "Rational Deciding",
      "Intuitive Deciding",
      "Informed Deciding",
      "Collaborative Deciding",
      "Ethical Deciding",
      "Timely Deciding",
      "Strategic Deciding",
    ],
  },
  {
    num: "05",
    name: "Perform",
    items: [
      "Efficient Performing",
      "Creative Performing",
      "Collaborative Performing",
      "Adaptive Performing",
      "Skillful Performing",
      "Strategic Performing",
      "Ethical Performing",
    ],
  },
  {
    num: "06",
    name: "Experience",
    items: [
      "Sensory Experience",
      "Cognitive Experience",
      "Emotional Experience",
      "Social Experience",
      "Cultural Experience",
      "Learning Experience",
      "Transformative Experience",
    ],
  },
  {
    num: "07",
    name: "Repeat",
    items: [
      "Iterative Repeating",
      "Reflective Repeating",
      "Adaptive Repeating",
      "Continuous Repeating",
      "Strategic Repeating",
      "Habitual Repeating",
      "Purposeful Repeating",
    ],
  },
];

export default function FrameworkPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.title = "The Framework | HPF";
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
                className={`nav-link${item.href === "framework.html" ? " active" : ""}`}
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
              className={`nav-link${item.href === "framework.html" ? " active" : ""}`}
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
            <div className="eyebrow">Framework · Section 02</div>
            <h1>The Human Purpose Framework</h1>
            <p>
              Human Purpose is the process to observe, understand, think, decide, perform, experience, and repeat
              over spacetime for growth & development to align with changes in the nature of existence.
            </p>
            <p className="small">
              The framework represents this process through seven domains, forty-nine subdomains, six ordered
              contextual dimensions, and five Growth & Development dimensions.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="sectionhead">
              <div>
                <div className="eyebrow">Canonical diagram</div>
                <h2>The Primary Cycle</h2>
              </div>
              <p className="bodycopy">The mature, integrated Primary Cycle is continuous rather than terminal.</p>
            </div>
            <div className="diagram-wrap">
              <PrimaryCycle />
            </div>
            <div className="callout">
              Canonical order: Observe → Understand → Think → Decide → Perform → Experience → Repeat → Observe.
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="container">
            <div className="eyebrow">Detailed canonical table</div>
            <h2>7–6–5–4–3–2–1 structural model</h2>
            <div className="tablewrap" style={{ marginTop: "24px" }}>
              <table className="structure-table">
                <thead>
                  <tr>
                    <th>Level</th>
                    <th>Canonical component</th>
                    <th>Canonical elements</th>
                    <th>Boundary / note</th>
                  </tr>
                </thead>
                <tbody>
                  {structureRows.map((row) => (
                    <tr key={row.level}>
                      <td>{row.level}</td>
                      <td>{row.component}</td>
                      <td>{row.elements}</td>
                      <td>{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="sectionhead">
              <div>
                <div className="eyebrow">The 49 canonical subdomains</div>
                <h2>Seven domains × seven subdomains</h2>
              </div>
              <p className="bodycopy">Expand each domain to inspect the full canonical registry.</p>
            </div>
            <div className="subdomain-groups">
              {subdomainGroups.map((group, index) => (
                <details className="subgroup" key={group.num} open={index === 0}>
                  <summary>
                    <b>
                      {group.num} · {group.name}
                    </b>
                    <span>7 subdomains ＋</span>
                  </summary>
                  <ol>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ol>
                </details>
              ))}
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