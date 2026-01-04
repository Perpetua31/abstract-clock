// setup() is called once at page-load
/*function setup() {
    createCanvas(800,600); // make an HTML canvas element width x height pixels
}

// draw() is called 60 times per second
function draw() {
    let hr = hour();
    let min = minute();
    let sec = second();

    background(225);
    textSize(32);
    fill(180);
    text(hr, 10, 30);
    fill(100);
    text(min, 10, 60);
    fill(0);
    text(sec, 10, 90);
} */



let lastMinute = -1;

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
}

function draw() {
  background(10);
  translate(width / 2, height / 2);

  let h = hour() % 12;
  let m = minute();
  let s = second();

  // Sun (hour) 
  fill(255, 180, 0);
  noStroke();
  ellipse(0, 0, map(h, 0, 11, 80, 200));

  // Planet (minute)
  push();
  rotate(map(m, 0, 59, 0, 360));
  fill(100, 150, 255);
  ellipse(200, 0, 30);
  pop();

  // Moon (second) 
  push();
  rotate(map(s, 0, 59, 0, 360));
  fill(220);
  ellipse(80, 0, 10);
  pop();

  // Log Minute Change
  if (m !== lastMinute) {
    console.log(m);
    lastMinute = m;
  }
}