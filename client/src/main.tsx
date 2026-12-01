import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
// Fonts are bundled with the site rather than loaded from Google Fonts.
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/lato/latin-400.css";
import "@fontsource/lato/latin-700.css";
import "./index.css";

const root = document.getElementById("root")!;

// Built pages arrive pre-rendered, so hydrate them; the dev server sends an empty root.
if (root.firstElementChild) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
