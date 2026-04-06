import { useEffect, useRef } from "react";

/**
 * P5Wrapper
 * ---------
 * Loads a standalone p5.js sketch and mounts it into a container div.
 *
 * YOUR SKETCH FILES must export a default function that accepts a p5 instance.
 * Place sketch files in /public/sketches/ and reference them in portfolio.js.
 *
 * Sketch file format (/public/sketches/your-sketch.js):
 * -------------------------------------------------------
 * window.__p5Sketch__ = function(p) {
 *   p.setup = function() {
 *     p.createCanvas(p.windowWidth, 500);
 *   };
 *   p.draw = function() {
 *     p.background(20);
 *     // your sketch code
 *   };
 * };
 * -------------------------------------------------------
 *
 * Props:
 *   sketchFile  — path to sketch JS file, e.g. "/sketches/my-sketch.js"
 *   width       — container width  (default: "100%")
 *   height      — container height (default: "500px")
 *   className   — optional CSS class
 */
export default function P5Wrapper({ sketchFile, width = "100%", height = "500px", className = "" }) {
  const containerRef = useRef(null);
  const p5InstanceRef = useRef(null);

  useEffect(() => {
    let scriptEl = null;
    let p5ScriptEl = null;
    let cancelled = false;

    async function loadSketch() {
      // 1. Load p5.js from CDN if not already present
      if (!window.p5) {
        await new Promise((resolve, reject) => {
          p5ScriptEl = document.createElement("script");
          p5ScriptEl.src = "https://cdnjs.cloudflare.com/ajax/libs/p5.js/1.9.3/p5.min.js";
          p5ScriptEl.onload = resolve;
          p5ScriptEl.onerror = reject;
          document.head.appendChild(p5ScriptEl);
        });
      }

      if (cancelled) return;

      // 2. Load the sketch file (sets window.__p5Sketch__)
      delete window.__p5Sketch__;
      await new Promise((resolve, reject) => {
        scriptEl = document.createElement("script");
        scriptEl.src = sketchFile;
        scriptEl.onload = resolve;
        scriptEl.onerror = reject;
        document.head.appendChild(scriptEl);
      });

      if (cancelled || !window.__p5Sketch__) return;

      // 3. Instantiate p5 in instance mode
      // eslint-disable-next-line no-undef
      p5InstanceRef.current = new window.p5(window.__p5Sketch__, containerRef.current);
    }

    loadSketch().catch((err) => console.error("P5Wrapper: failed to load sketch", sketchFile, err));

    return () => {
      cancelled = true;
      // Remove sketch script tag
      if (scriptEl && scriptEl.parentNode) scriptEl.parentNode.removeChild(scriptEl);
      // Destroy p5 instance
      if (p5InstanceRef.current) {
        p5InstanceRef.current.remove();
        p5InstanceRef.current = null;
      }
    };
  }, [sketchFile]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width, height, overflow: "hidden", position: "relative" }}
    />
  );
}
