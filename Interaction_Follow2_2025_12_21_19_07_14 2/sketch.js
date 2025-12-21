
let x = [0, 0];
let y = [0, 0];
let segLength = 50;

function setup() {
  // CHANGED: canvas size
  createCanvas(880, 480);

  // CHANGED: stroke style
  strokeWeight(18);
  stroke(80, 120, 200, 180); // soft blue with transparency
}

function draw() {
  // CHANGED: background color
  background(240, 235, 225); // light warm background

  dragSegment(0, mouseX, mouseY);
  dragSegment(1, x[0], y[0]);
}

function dragSegment(i, xin, yin) {
  const dx = xin - x[i];
  const dy = yin - y[i];
  const angle = atan2(dy, dx);

  x[i] = xin - cos(angle) * segLength;
  y[i] = yin - sin(angle) * segLength;

  segment(x[i], y[i], angle);
}

function segment(x, y, a) {
  push();
  translate(x, y);
  rotate(a);
  line(0, 0, segLength, 0);
  pop();
}