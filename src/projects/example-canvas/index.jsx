import ProjectLayout from "../../components/ProjectLayout";
import useCanvasSketch from "../../hooks/useCanvasSketch";
import { getProject } from "../../data/portfolio";

const project = getProject("example-canvas");

// ─── Your canvas draw logic goes here ────────────────────────────────────────
function draw({ ctx, canvas, frame }) {
  const { width, height } = canvas;

  ctx.fillStyle = "#0a0a0a";
  ctx.fillRect(0, 0, width, height);

  const cx = width / 2;
  const cy = height / 2;
  const n = 80;

  for (let i = 0; i < n; i++) {
    const angle = (i / n) * Math.PI * 2 + frame * 0.003;
    const r = 120 + Math.sin(frame * 0.01 + i * 0.3) * 60;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    const hue = (i / n) * 360 + frame * 0.5;

    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${hue}, 80%, 65%)`;
    ctx.fill();
  }
}
// ─────────────────────────────────────────────────────────────────────────────

export default function ExampleCanvasPage() {
  const canvasRef = useCanvasSketch(draw);

  return (
    <ProjectLayout
      project={project}
      description={
        <p>
          Replace the <code>draw</code> function above with your own canvas logic.
          The <code>useCanvasSketch</code> hook handles the animation loop and cleanup for you.
        </p>
      }
    >
      <canvas
        ref={canvasRef}
        width={1000}
        height={500}
        style={{ width: "100%", height: "auto", display: "block" }}
      />
    </ProjectLayout>
  );
}
