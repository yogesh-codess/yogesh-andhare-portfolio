import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./layout-fix.css";
import "./theme.css";
import "./redesign.css";

createRoot(document.getElementById("root")!).render(
  <App />
);
