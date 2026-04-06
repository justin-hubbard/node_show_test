import { useEffect, useRef } from "react";

/**
 * useCanvasSketch
 * ---------------
 * Manages a Canvas 2D animation loop cleanly inside React.
 *
 * Usage:
 *   const canvasRef = useCanvasSketch(({ ctx, canvas, frame, time }) => {
 *     ctx.clearRect(0, 0, canvas.width, canvas.height);
 *     ctx.fillStyle = `hsl(${frame}, 70%, 50%)`;
 *     ctx.fillRect(50, 50, 100, 100);
 *   });
 *   return <canvas ref={canvasRef} width={800} height={500} />;
 *
 * The draw callback receives:
 *   ctx     — CanvasRenderingContext2D
 *   canvas  — the canvas element
 *   frame   — frame count (increments each rAF tick)
 *   time    — DOMHighResTimeStamp from requestAnimationFrame
 *
 * Returns a ref to attach to your <canvas> element.
 */
export default function useCanvasSketch(draw, deps = []) {
  const canvasRef = useRef(null);
  const frameRef = useRef(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let running = true;

    function loop(time) {
      if (!running) return;
      frameRef.current += 1;
      draw({ ctx, canvas, frame: frameRef.current, time });
      rafRef.current = requestAnimationFrame(loop);
    }

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(rafRef.current);
      frameRef.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return canvasRef;
}
