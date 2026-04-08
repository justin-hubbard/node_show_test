// ============================================================
// PORTFOLIO DATA — edit this file to add topics and projects
// ============================================================

export const topics = [
  {
    id: "generative-art",
    title: "Generative Art",
    description: "Algorithmic and procedural visual work",
    accent: "#e8c547",
    projects: ["example-sketch", "example-canvas"],
  },
  {
    id: "simulations",
    title: "Simulations",
    description: "Physics, biology, and emergent systems",
    accent: "#47c5e8",
    projects: [],
  },
  // Add more topics here
];

export const projects = [
  {
    id: "example-sketch",
    title: "Example p5.js Sketch",
    topic: "generative-art",
    description: "A demonstration of a standalone p5.js sketch embedded in React.",
    year: 2024,
    tags: ["p5.js", "generative"],
    // Path to your sketch file inside /public/sketches/
    // The sketch must use the "instance mode" adapter — see P5Wrapper docs
    sketchFile: process.env.PUBLIC_URL + "/sketches/example-sketch.js",
    type: "p5",
  },
  {
    id: "example-canvas",
    title: "Example Canvas Project",
    topic: "generative-art",
    description: "A demonstration of a custom HTML5 Canvas animation.",
    year: 2024,
    tags: ["canvas", "animation"],
    type: "canvas",
  },
  // Add more projects here
];

export function getProject(id) {
  return projects.find((p) => p.id === id);
}

export function getTopic(id) {
  return topics.find((t) => t.id === id);
}

export function getProjectsForTopic(topicId) {
  return projects.filter((p) => p.topic === topicId);
}
