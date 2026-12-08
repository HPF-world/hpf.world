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

const topicOptions = [
  "Homepage design and first impression",
  "Foundation vs Framework distinction",
  "Canonical diagram",
  "7–6–5–4–3–2–1 table",
  "49-subdomain structure",
  "Navigation and page architecture",
  "Content accuracy / source alignment",
  "Other",
];

const ratingOptions = [
  "Strong direction — refine details",
  "Promising — needs significant changes",
  "Not the right direction",
  "Need more discussion",
];

export default function CommunityPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [topic, setTopic] = useState(topicOptions[0]);
  const [rating, setRating] = useState(ratingOptions[0]);
  const [feedback, setFeedback] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    document.title = "Community & Contact | HPF";
  }, []);

  const makeFeedback = () => {
    setResult(
      `Topic: ${topic}\nOverall direction: ${rating}\nNotes: ${feedback.trim() || "(none)"}`
    );
  };

  const clearFeedback = () => {
    setTopic(topicOptions[0]);
    setRating(ratingOptions[0]);
    setFeedback("");
    setResult("");
  };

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
                className={`nav-link${item.href === "community.html" ? " active" : ""}`}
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
              className={`nav-link${item.href === "community.html" ? " active" : ""}`}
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
            <div className="eyebrow">Section 06</div>
            <h1>Community & Contact</h1>
            <p>
              Invite careful questions, constructive criticism, collaboration, and dialogue. Keep the route for
              contact clear and the handling of feedback transparent.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="feedbackbox">
              <div className="eyebrow">Team review / demo feedback</div>
              <h2>Help improve this concept.</h2>
              <p className="bodycopy">
                Use this local form during the meeting. It does not send or store your feedback; it creates a
                preview you can copy into your meeting notes.
              </p>

              <label htmlFor="topic">What are you reviewing?</label>
              <select id="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                {topicOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>

              <label htmlFor="rating">Overall direction</label>
              <select id="rating" value={rating} onChange={(e) => setRating(e.target.value)}>
                {ratingOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>

              <label htmlFor="feedback">Notes / requested changes</label>
              <textarea
                id="feedback"
                placeholder="What should we keep, change, remove, or add?"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              ></textarea>

              <div className="actions">
                <button className="btn primary" id="makefeedback" type="button" onClick={makeFeedback}>
                  Create feedback summary
                </button>
                <button className="btn outline" id="clearfeedback" type="button" onClick={clearFeedback}>
                  Clear
                </button>
              </div>

              <div
                id="feedbackresult"
                className="feedbackresult"
                aria-live="polite"
                style={{ whiteSpace: "pre-line" }}
              >
                {result}
              </div>
            </div>

            <div className="source-note" style={{ marginTop: "20px" }}>
              Before launch, insert verified official contact details, privacy policy, accessibility statement
              where appropriate, and working links to the Foundation’s official channels.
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