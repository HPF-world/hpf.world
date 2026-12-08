import { useState, useEffect } from "react";
import "./style.css";
import PrimaryCycle from "./HPFPrimaryCycle.jsx";
import logoUrl from "./LogoHPF.png";

const navItems = [
  { href: "index.html", label: "Home" },
  { href: "about.html", label: "About the Foundation" },
  { href: "framework.html", label: "The Framework" },
  { href: "research.html", label: "Research & Status" },
  { href: "applications.html", label: "Applications" },
  { href: "insights.html", label: "Insights & Stories" },
  { href: "community.html", label: "Community" },
];

const defaultDescription =
  "The first canonical domain in the Primary Cycle. The approved seven-domain and 49-subdomain registry provides the controlled vocabulary for deeper explanation.";

const domains = [
  { num: "01", name: "Observe", verb: "Observing", description: defaultDescription },
  { num: "02", name: "Understand", verb: "Understanding", description: defaultDescription },
  { num: "03", name: "Think", verb: "Thinking", description: defaultDescription },
  { num: "04", name: "Decide", verb: "Deciding", description: defaultDescription },
  { num: "05", name: "Perform", verb: "Performing", description: defaultDescription },
  { num: "06", name: "Experience", verb: "Experiencing", description: defaultDescription },
  { num: "07", name: "Repeat", verb: "Repeating", description: defaultDescription },
];

const statusCards = [
  {
    label: "Canonical",
    title: "Defined structure",
    text: "Controlled terminology, ordering, Primary Cycle, and structural correspondence.",
  },
  {
    label: "Interpretation",
    title: "Explanatory meaning",
    text: "Reasoned explanations that do not alter the canonical identity.",
  },
  {
    label: "Hypothesis",
    title: "Open questions",
    text: "Proposed relationships and pathways that remain subject to research.",
  },
  {
    label: "Application",
    title: "Bounded use",
    text: "Specific implementations requiring their own specification and evaluation.",
  },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState(0);

  // <body class="home-page">
  useEffect(() => {
    document.title = "Human Purpose Foundation | Home";
    document.body.classList.add("home-page");
    return () => document.body.classList.remove("home-page");
  }, []);

  const current = domains[selectedDomain];

  return (
    <>
      <header className="header">
        <div className="container navrow">
          <a className="brand" href="index.html" aria-label="Home">
            <div className="mark">
              <img src={logoUrl} alt="HPF Logo" />
            </div>
            <div className="brandname">
              HUMAN PURPOSE FOUNDATION
              <span>Organization · Framework · Research</span>
            </div>
          </a>

          <nav className="navlinks" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                className={`nav-link${item.href === "index.html" ? " active" : ""}`}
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
              className={`nav-link${item.href === "index.html" ? " active" : ""}`}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span></span> Human Purpose Foundation
              </div>
              <h1>
                Understand the process.
                <br />
                Explore the purpose
              </h1>
              <p className="lead">
                A clear, human-centred framework for understanding experience and developing with intention.
              </p>
              <p className="sublead">
                Explore the organization, the Primary Cycle, the canonical structure, and the open questions shaping
                future research.
              </p>
            </div>

            <div className="cyclecard">
              <div className="hero-cycle-label">
                <span>Primary Cycle</span>
                <small>Seven domains · Continuous process</small>
              </div>
              <PrimaryCycle className="primary-cycle-frame" />
            </div>
          </div>
        </section>

        <section className="landing-section organization-section">
          <div className="container">
            <div className="landing-heading">
              <div className="eyebrow">01 / Organization and framework</div>
              <h2>
                Two distinct things.
                <br />
                <em>One clear relationship.</em>
              </h2>
              <p>
                The website should never confuse the organization with the framework it develops. Each has a distinct
                role and its own page.
              </p>
            </div>
            <div className="organization-grid">
              <article className="organization-card">
                <div className="card-index">A</div>
                <div className="card-content">
                  <p className="card-type">The organization</p>
                  <h3>
                    Human Purpose
                    <br />
                    Foundation
                  </h3>
                  <p>Identity, mission, vision, activities, people, governance, and ways to engage.</p>
                  <a className="text-link" href="about.html">
                    About the Foundation <span>→</span>
                  </a>
                </div>
              </article>
              <article className="organization-card framework-card">
                <div className="card-index">B</div>
                <div className="card-content">
                  <p className="card-type">The framework</p>
                  <h3>
                    Human Purpose
                    <br />
                    Framework
                  </h3>
                  <p>
                    The canonical purpose, Primary Cycle, seven domains, 49 subdomains, 6W, 5GD, and higher-order
                    structure.
                  </p>
                  <a className="text-link" href="framework.html">
                    Explore the Framework <span>→</span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="landing-section cycle-section">
          <div className="container">
            <div className="landing-heading split-heading">
              <div>
                <div className="eyebrow">02 / The canonical cycle</div>
                <h2>
                  Seven domains.
                  <br />
                  <em>Continuous process.</em>
                </h2>
              </div>
            </div>

            <div className="domain-grid">
              {domains.map((d, i) => (
                <button
                  key={d.num}
                  className={`domain${selectedDomain === i ? " selected" : ""}`}
                  type="button"
                  data-domain={i}
                  onClick={() => setSelectedDomain(i)}
                >
                  <span className="num">{d.num}</span>
                  <strong>{d.name}</strong>
                  <small>{d.verb}</small>
                </button>
              ))}
            </div>

            <div className="domain-detail" aria-live="polite">
              <div className="roundnum" id="domain-number">
                {current.num}
              </div>
              <div>
                <h3 id="domain-title">
                  {current.name} — {current.verb}
                </h3>
                <p id="domain-description">{current.description}</p>
              </div>
            </div>
            <div className="actions">
              <a className="btn outline" href="framework.html">
                See the complete structure table <span>→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="landing-section trust-section">
          <div className="container">
            <div className="landing-heading split-heading">
              <div>
                <div className="eyebrow">04 / Trust through clarity</div>
                <h2>
                  What is defined—and
                  <br />
                  <em>what remains open?</em>
                </h2>
              </div>
            </div>
            <div className="status-grid">
              {statusCards.map((card) => (
                <article className="status-card" key={card.label}>
                  <span>{card.label}</span>
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </article>
              ))}
            </div>
            <div className="actions">
              <a className="btn primary" href="research.html">
                Explore research & status <span>→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="landing-section engage-section">
          <div className="container">
            <div className="engage-heading">
              <div className="eyebrow">05 / Explore and engage</div>
              <h2>
                From framework to
                <br />
                <em>thoughtful conversation.</em>
              </h2>
            </div>
            <div className="engage-grid">
              <div className="engage-links">
                <p>
                  The website brings together the Foundation’s organizational information, a clear explanation of the
                  Framework, transparent research status, bounded applications, and stories that invite reflection.
                </p>
                <div className="actions">
                  <a className="btn primary" href="insights.html">
                    Insights & Stories <span>→</span>
                  </a>
                  <a className="btn outline" href="community.html">
                    Share feedback
                  </a>
                </div>
              </div>
              <article className="reflection-card">
                <div className="reflection-meta">
                  <span>Featured reflection</span>
                  <span>Concept preview</span>
                </div>
                <blockquote>“A belief can become a cage without ever feeling like one.”</blockquote>
                <p>
                  A reflective invitation to examine how assumptions shape what we notice and which alternatives we
                  consider.
                </p>
                <div className="reflection-note">
                  <span>Mic-drop</span>
                  <span>Human reflection</span>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Existing detailed homepage sections remain available for future content but are not shown on the redesigned landing page. */}
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footergrid">
            <div>
              <div className="brand" style={{ color: "white" }}>
                <div className="mark" style={{ background: "#f4f7f1", color: "#173f35" }}>
                  <img src={logoUrl} alt="HPF Logo" />
                </div>
                <div className="brandname" style={{ color: "white" }}>
                  HUMAN PURPOSE FOUNDATION
                  <span style={{ color: "#b8ccc0" }}>WEBSITE CONCEPT</span>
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
                Canonical sources govern HPF meaning. The website communicates that meaning; it does not replace the
                sources.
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