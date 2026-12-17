import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import SitePlanPage from "./pages/SitePlanPage.jsx";
import { installInteractions } from "./lib/interactions.js";
import "../tokens.css";
import "./styles/base.css";
import "./styles/siteplan.css";

installInteractions();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SitePlanPage />
  </StrictMode>,
);
