// Genuary 2026 - Day 01
// Theme: Radar Scanner

let t = 0;
let contacts = [];
let maxRange;

const BEAM_LENGTH = 0.9;     // % of max range
const BEAM_WIDTH  = 0.07;    // radians
const BEAM_THICKNESS = 7;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  maxRange = min(width, height) * 0.45;

  for (let i = 0; i < 30; i++) {
    contacts.push({
      a: random(TWO_PI),
      d: random(maxRange * 0.2, maxRange),
      glow: 0
    });
  }
}

function draw() {
  // CRT fade
  background(0, 40);
  translate(width / 2, height / 2);

  let sweep = (t * 0.7) % TWO_PI;

  // Scan rings
  for (let r = 0; r < 6; r++) {
    let radius = ((t * 80 + r * 120) % maxRange);
    let alpha = map(radius, 0, maxRange, 70, 0);
    fill(0, 255, 200, alpha);
    circle(0, 0, radius * 2);
  }

  // Shorter sweep beam
  let beamMax = maxRange * BEAM_LENGTH;
  for (let d = 0; d < beamMax; d += 9) {
    fill(0, 255, 200, 160);
    circle(cos(sweep) * d, sin(sweep) * d, BEAM_THICKNESS);
  }

  // Contacts with phosphor persistence
  for (let c of contacts) {
    let delta = angleDelta(sweep, c.a);

    if (abs(delta) < BEAM_WIDTH) {
      c.glow = 1; // beam just hit
    }

    c.glow *= 0.96; // decay

    if (c.glow > 0.02) {
      let alpha = c.glow * 255;
      fill(0, 255, 200, alpha);
      circle(
        cos(c.a) * c.d,
        sin(c.a) * c.d,
        12 + c.glow * 8
      );
    }
  }

  t += 0.01;
}

function angleDelta(a, b) {
  return atan2(sin(a - b), cos(a - b));
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  maxRange = min(width, height) * 0.45;
}