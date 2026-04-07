/**
 * example-sketch.js
 * -----------------
 * Place your standalone p5.js sketch files in /public/sketches/
 *
 * REQUIRED FORMAT: assign your sketch to window.__p5Sketch__
 * using p5's "instance mode" — the function receives a p5 object (p).
 *
 * This lets P5Wrapper mount and cleanly destroy the sketch in React.
 */
window.__p5Sketch__ = function (p) {
  let cols, rows, grid, next;
  const CELL = 8;

  p.setup = function () {
    p.createCanvas(p.windowWidth, 500);
    p.frameRate(10);
    cols = Math.floor(p.width / CELL);
    rows = Math.floor(p.height / CELL);
    grid = makeGrid(cols, rows);
    next = makeGrid(cols, rows);
    // Seed randomly
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        grid[i][j] = p.random() > 0.7 ? 1 : 0;
  };

  p.draw = function () {
    p.background(13);
    // Draw
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        if (grid[i][j]) {
          const hue = (i / cols) * 360;
          p.fill(`hsl(${hue}, 70%, 65%)`);
          p.noStroke();
          p.rect(i * CELL + 1, j * CELL + 1, CELL - 2, CELL - 2, 2);
        }
      }
    }
    // Conway step
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const n = countNeighbors(grid, i, j, cols, rows);
        const alive = grid[i][j];
        next[i][j] = alive
          ? n === 2 || n === 3 ? 1 : 0
          : n === 3 ? 1 : 0;
      }
    }
    [grid, next] = [next, grid];
  };

  p.mousePressed = function () {
    // Re-seed on click
    for (let i = 0; i < cols; i++)
      for (let j = 0; j < rows; j++)
        grid[i][j] = p.random() > 0.7 ? 1 : 0;
  };

  function makeGrid(c, r) {
    return Array.from({ length: c }, () => new Array(r).fill(0));
  }

  function countNeighbors(g, x, y, c, r) {
    let sum = 0;
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        if (i === 0 && j === 0) continue;
        sum += g[(x + i + c) % c][(y + j + r) % r];
      }
    return sum;
  }
};
