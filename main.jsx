import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

import HomePage from "./Home.jsx";
import AboutPage from "./about.jsx";
import FrameworkPage from "./framework.jsx";
import ResearchPage from "./research.jsx";
import ApplicationsPage from "./applications.jsx";
import InsightsPage from "./insights.jsx";
import CommunityPage from "./community.jsx";

const pages = {
  index: HomePage,
  home: HomePage,
  about: AboutPage,
  framework: FrameworkPage,
  research: ResearchPage,
  applications: ApplicationsPage,
  insights: InsightsPage,
  community: CommunityPage,
};

function getCurrentRoute() {
  const hash = window.location.hash;

  // GitHub Pages hash-based routes
  if (hash.startsWith("#/")) {
    return hash
      .slice(2)
      .split("/")[0]
      .toLowerCase() || "index";
  }

  // Support the original pathname as a fallback
  const path = window.location.pathname
    .split("/")
    .filter(Boolean)
    .pop() || "index";

  return path
    .replace(/\.html$/i, "")
    .replace(/\.jsx$/i, "")
    .toLowerCase();
}

function App() {
  const [route, setRoute] = useState(getCurrentRoute);

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(getCurrentRoute());
      window.scrollTo(0, 0);
    };

    const handlePageLink = (event) => {
      const anchor = event.target.closest('a[href$=".html"]');
      if (!anchor) return;

      event.preventDefault();
      const routeName = anchor.getAttribute("href").replace(/\.html$/i, "");
      window.location.hash = routeName === "index" ? "#/" : `#/${routeName}`;
    };

    window.addEventListener("hashchange", handleRouteChange);
    document.addEventListener("click", handlePageLink);

    return () => {
      window.removeEventListener("hashchange", handleRouteChange);
      document.removeEventListener("click", handlePageLink);
    };
  }, []);

  const Page = pages[route] || HomePage;

  return <Page />;
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
