import { lazy, Suspense } from "react";
import { HashRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import TopicPage from "./pages/topics/TopicPage";
import "./App.css";

// Lazy-load project pages so each only loads when visited
// Add a new lazy() import here for every project you create
const ExampleSketch = lazy(() => import("./projects/example-sketch"));
const ExampleCanvas = lazy(() => import("./projects/example-canvas"));

function Loading() {
  return <div className="page-loading">Loading…</div>;
}

export default function App() {
  return (
    <HashRouter>
      <div className="app">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/topics/:topicId" element={<TopicPage />} />

            {/* ── Project routes ── add one per project ── */}
            <Route path="/projects/example-sketch" element={<ExampleSketch />} />
            <Route path="/projects/example-canvas" element={<ExampleCanvas />} />
            {/* ─────────────────────────────────────────── */}
          </Routes>
        </Suspense>
      </div>
    </HashRouter>
  );
}
