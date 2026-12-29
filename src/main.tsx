import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import ScrollToTop from "./utils/ScrollToTop";
const root = document.getElementById("root")!;
// A tag manager can consume these events after it has been configured.
document.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!(link instanceof HTMLAnchorElement)) return;
  const url = new URL(link.href);
  if (url.hostname !== "play.google.com" || !url.pathname.startsWith("/store/apps/")) return;
  const trackingWindow = window as Window & { dataLayer?: object[] };
  (trackingWindow.dataLayer ??= []).push({
    event: "google_play_click",
    app_id: url.searchParams.get("id"),
    page_path: window.location.pathname,
    link_type: url.pathname.includes("/dev") ? "developer" : "app",
  });
});
const app = <React.StrictMode><BrowserRouter><ScrollToTop /><App /></BrowserRouter></React.StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app);
