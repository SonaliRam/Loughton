import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { pageMeta, siteUrl } from "../../data/seo";

// updates one tag in the page head, creating it the first time
function setHeadTag(selector, tagName, attributes) {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = document.createElement(tagName);
    document.head.appendChild(tag);
  }
  Object.entries(attributes).forEach(([name, value]) => tag.setAttribute(name, value));
}

// sets the tab title, Google description, canonical link and social preview for the current page
function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
    const meta = pageMeta[path];

    // unknown addresses show the Not Found page
    if (!meta) {
      document.title = "Page Not Found | Loughton Private GP";
      document.head.querySelector('link[rel="canonical"]')?.remove();
      return;
    }

    const url = `${siteUrl}${path === "/" ? "" : path}`;
    document.title = meta.title;
    setHeadTag('meta[name="description"]', "meta", { name: "description", content: meta.description });
    setHeadTag('link[rel="canonical"]', "link", { rel: "canonical", href: url });
    setHeadTag('meta[property="og:title"]', "meta", { property: "og:title", content: meta.title });
    setHeadTag('meta[property="og:description"]', "meta", { property: "og:description", content: meta.description });
    setHeadTag('meta[property="og:url"]', "meta", { property: "og:url", content: url });
  }, [pathname]);

  return null;
}

export default PageMeta;
