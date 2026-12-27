import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

import "./styles/global.css";
import "./styles/theme.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Built pages already hold their text, so React only wakes them up.
// In development the page is empty and React draws it from scratch.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
