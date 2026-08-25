import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Renders `children` inside a real <iframe>, using its own document so that
 * responsive (mobile/desktop) Tailwind breakpoints react to the iframe's
 * actual rendered width instead of the parent browser window's width.
 * This gives an accurate device preview when the admin toggles
 * "mobile" / "desktop" while editing a page.
 */
export default function IframePreview({
  children,
  width,
  height,
  className,
}: {
  children: ReactNode;
  width: number | string;
  height: number | string;
  className?: string;
}) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [mountNode, setMountNode] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    function setup() {
      const doc = iframe!.contentDocument;
      if (!doc) return;

      // Copy fonts + Tailwind generated styles from the parent document.
      doc.head.innerHTML = "";
      document.querySelectorAll('link[rel="stylesheet"], style').forEach((node) => {
        doc.head.appendChild(node.cloneNode(true));
      });
      const fontLink = doc.createElement("link");
      fontLink.rel = "stylesheet";
      fontLink.href =
        "https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800;900&display=swap";
      doc.head.appendChild(fontLink);

      doc.documentElement.setAttribute("dir", "rtl");
      doc.documentElement.setAttribute("lang", "ar");
      doc.body.style.margin = "0";

      let mount = doc.getElementById("preview-root");
      if (!mount) {
        mount = doc.createElement("div");
        mount.id = "preview-root";
        doc.body.appendChild(mount);
      }
      setMountNode(mount);
    }

    if (iframe.contentDocument?.readyState === "complete") setup();
    iframe.addEventListener("load", setup);
    return () => iframe.removeEventListener("load", setup);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      title="معاينة الصفحة"
      style={{ width, height, border: 0, background: "white" }}
      className={className}
    >
      {mountNode && createPortal(children, mountNode)}
    </iframe>
  );
}
