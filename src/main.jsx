import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./utils/chartSetup"; // Register Chart.js components globally once
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
