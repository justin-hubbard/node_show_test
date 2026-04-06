# Portfolio

A React portfolio with interactive Canvas and p5.js projects, deployed to GitHub Pages.

## Quick start

```bash
npm install
npm start
```

## Deploy

1. Update `"homepage"` in `package.json` with your GitHub username and repo name.
2. Push the repo to GitHub.
3. Run:

```bash
npm run deploy
```

4. In your GitHub repo → **Settings → Pages**, set the source to the `gh-pages` branch.

---

## Adding a new project

### 1. Register it in `src/data/portfolio.js`

```js
{
  id: "my-project",          // used in the URL: /#/projects/my-project
  title: "My Project",
  topic: "generative-art",   // must match a topic id
  description: "Short description",
  year: 2024,
  tags: ["p5.js"],
  type: "p5",                // "p5" | "canvas" | "custom"
  sketchFile: "/sketches/my-project.js",  // for type: "p5" only
}
```

Also add the `id` to the relevant topic's `projects` array.

### 2. Create the project page

```
src/projects/my-project/index.jsx
```

Copy `src/projects/example-sketch/index.jsx` (for p5) or `example-canvas/index.jsx` (for canvas) as a starting point.

### 3. Add the route in `src/App.jsx`

```jsx
const MyProject = lazy(() => import("./projects/my-project"));
// ...
<Route path="/projects/my-project" element={<MyProject />} />
```

---

## Using p5.js sketches

Place sketch files in `/public/sketches/`. Each file must set `window.__p5Sketch__`:

```js
window.__p5Sketch__ = function(p) {
  p.setup = function() {
    p.createCanvas(p.windowWidth, 500);
  };
  p.draw = function() {
    // your sketch
  };
};
```

Then in your project page:

```jsx
<P5Wrapper sketchFile="/sketches/my-sketch.js" height="500px" />
```

## Using Canvas

Use the `useCanvasSketch` hook:

```jsx
const canvasRef = useCanvasSketch(({ ctx, canvas, frame }) => {
  // your draw logic
});
return <canvas ref={canvasRef} width={1000} height={500} style={{ width: "100%" }} />;
```

---

## Project structure

```
src/
  App.jsx                  ← router + lazy imports
  data/
    portfolio.js           ← ALL topics and projects defined here
  pages/
    Home.jsx               ← main landing page
    topics/
      TopicPage.jsx        ← reusable topic template
  projects/
    example-sketch/        ← one folder per project
      index.jsx
    example-canvas/
      index.jsx
  components/
    P5Wrapper.jsx          ← mounts standalone p5 sketch files
    ProjectLayout.jsx      ← shared chrome for every project page
  hooks/
    useCanvasSketch.js     ← rAF loop manager for canvas projects
public/
  sketches/               ← standalone p5.js sketch .js files go here
```
