/* eslint-disable react-refresh/only-export-components */
// Used only at build time, by scripts/prerender.mjs.
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppContent } from "./App";
import { PAGES, SITE_URL } from "./data/seo";
import type { PageInfo } from "./data/seo";

export const pages: PageInfo[] = Object.values(PAGES);
export { SITE_URL };

export const render = (path: string) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <AppContent />
      </StaticRouter>
    </StrictMode>
  );
