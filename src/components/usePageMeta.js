import { useEffect } from "react";

const DEFAULT_IMAGE = "/media/diskovolt/og.jpg";

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

// Sets the document title and the description / social preview tags for a page.
export default function usePageMeta({ title, description, image = DEFAULT_IMAGE }) {
  useEffect(() => {
    if (title) {
      document.title = title;
      setMeta("property", "og:title", title);
      setMeta("name", "twitter:title", title);
    }
    if (description) {
      setMeta("name", "description", description);
      setMeta("property", "og:description", description);
      setMeta("name", "twitter:description", description);
    }
    const absolute = new URL(image, window.location.origin).href;
    setMeta("property", "og:image", absolute);
    setMeta("name", "twitter:image", absolute);
    setMeta("property", "og:url", window.location.href);
  }, [title, description, image]);
}
