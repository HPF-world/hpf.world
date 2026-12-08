import React from "react";
import { createRoot } from "react-dom/client";
import HomePage from "./Home.jsx";
import AboutPage from "./about.jsx";
import FrameworkPage from "./framework.jsx";
import ResearchPage from "./research.jsx";
import ApplicationsPage from "./applications.jsx";
import InsightsPage from "./insights.jsx";
import CommunityPage from "./community.jsx";

const route = (window.location.pathname.split("/").filter(Boolean).pop() || "index")
  .replace(/\.html$/i, "")
  .replace(/\.jsx$/i, "")
  .toLowerCase();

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

const Page = pages[route] || HomePage;
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>
);
