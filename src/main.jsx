import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import LandingPage from "./pages/LandingPage.jsx";
import { installInteractions } from "./lib/interactions.js";
import "../tokens.css";
import "./styles/base.css";
import "./styles/landing.css";

installInteractions();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LandingPage />
  </StrictMode>,
);
