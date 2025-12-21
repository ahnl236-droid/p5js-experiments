
let a = 0.0;
let s = 0.0;

function setup() {
  // CHANGED: canvas size
  createCanvas(900, 500);

  noStroke();
  rectMode(CENTER);
}

function draw() {
  // CHANGED: background color
  background(235, 228, 210); // warm beige

  // Original motion logic (unchanged)
  a += 0.04;
  s = cos(a) * 2;

  translate(width / 2, height / 2);

  // First square (dark)
  scale(s);
  fill(60, 55, 50); // dark brown
  
  rect(0, 0, 60, 60);

  // Second square (light)
  translate(85, 0);
  scale(s);
  fill(245, 240, 230); // soft off-white
  rect(0, 0, 60, 60);
}
