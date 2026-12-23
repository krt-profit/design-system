/** Steps per surface type, matching `--krt-body-<type>-1` to `-4`. */
const STEPS = 4;

/** Brightness of a painted planet or moon, so its symbols and names stay readable. */
const DIMMED = 0.62;

/** Brightness a body keeps at its limb when seen from above. */
const LIMB = 0.55;

/** Weight and frequency of the three noise layers. */
const LAYERS = [
  [0.55, 1],
  [0.3, 2.1],
  [0.15, 4.3],
];

/**
 * Hashes a lattice point to a number from 0 to 1.
 *
 * @param {number} x
 * @param {number} y
 * @param {number} z
 * @param {number} seed
 * @returns {number}
 */
function hash(x, y, z, seed) {
  let n =
    Math.imul(x, 374761393) ^
    Math.imul(y, 668265263) ^
    Math.imul(z, 2147483647) ^
    Math.imul(seed, 1274126177);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 0xffffffff;
}

/**
 * Returns smooth value noise from 0 to 1 at a point.
 *
 * @param {number[]} point
 * @param {number} seed
 * @returns {number}
 */
function noise(point, seed) {
  const cell = point.map(Math.floor);
  const ease = point.map((v, i) => (v - cell[i]) ** 2 * (3 - 2 * (v - cell[i])));
  let sum = 0;
  for (let corner = 0; corner < 8; corner++) {
    const step = [corner & 1, (corner >> 1) & 1, corner >> 2];
    const weight = step.reduce((w, on, i) => w * (on ? ease[i] : 1 - ease[i]), 1);
    sum += weight * hash(cell[0] + step[0], cell[1] + step[1], cell[2] + step[2], seed);
  }
  return sum;
}

/**
 * Returns the layered relief from 0 to 1 at a point of the unit sphere.
 *
 * @param {number[]} point
 * @param {number} seed
 * @returns {number}
 */
function relief(point, seed) {
  return LAYERS.reduce(
    (sum, [weight, frequency], layer) =>
      sum +
      weight *
        noise(
          point.map((v) => (v * 2.4 + 9) * frequency),
          seed + layer
        ),
    0
  );
}

/**
 * Returns the index of the first bound a value stays below, or the last step.
 *
 * @param {number} value
 * @param {number[]} bounds
 * @returns {number}
 */
function stepOf(value, bounds) {
  const index = bounds.findIndex((bound) => value < bound);
  return index < 0 ? STEPS - 1 : index;
}

/** Evenly graded steps, used by every type without a pattern of its own. */
const EVEN = [0.39, 0.5, 0.61];

/** Picks the step of a surface type from its relief `n` at a point. */
const PATTERNS = {
  gas: (n, [, , z]) => stepOf(Math.sin(z * 11 + n * 3) / 2 + 0.5, [0.25, 0.5, 0.75]),
  city: (n, point, seed) =>
    n > 0.42 &&
    noise(
      point.map((v) => v * 26 + 40),
      seed
    ) > 0.8
      ? 3
      : stepOf(n, [0.435, 0.652, Infinity]),
  temperate: (n, [, , z]) => (Math.abs(z) > 0.93 ? 3 : stepOf(n, [0.44, 0.51, 0.62])),
  volcanic: (n) => (Math.abs(n - 0.5) < 0.018 ? 3 : stepOf(n, [0.42, 0.55, Infinity])),
  desert: (n, [, , z]) => stepOf(n + 0.06 * Math.sin(z * 24 + n * 9), EVEN),
};

/**
 * Reads the four colours of a surface type from the design tokens.
 *
 * @param {string} type
 * @returns {number[][]}
 */
function palette(type) {
  const style = getComputedStyle(document.documentElement);
  return Array.from({ length: STEPS }, (_, i) => {
    const hex = style.getPropertyValue(`--krt-body-${type}-${i + 1}`).trim();
    return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
  });
}

/**
 * Paints the disc of a body as seen from above; outside the disc it stays transparent.
 *
 * @param {HTMLCanvasElement} canvas square canvas to paint on
 * @param {string} type surface type, one of the `--krt-body-*` names
 * @param {number} seed number derived from the body's identity
 */
function paintSurface(canvas, type, seed) {
  const size = canvas.width;
  const context = canvas.getContext('2d');
  const image = context.createImageData(size, size);
  const colours = palette(type);
  const pattern = PATTERNS[type] ?? ((n) => stepOf(n, EVEN));
  for (let i = 0; i < size * size; i++) {
    const x = (((i % size) + 0.5) / size) * 2 - 1;
    const y = 1 - ((Math.floor(i / size) + 0.5) / size) * 2;
    const height = 1 - x * x - y * y;
    if (height < 0) continue;
    const point = [x, y, Math.sqrt(height)];
    const light = type === 'star' ? 1 : DIMMED * (LIMB + (1 - LIMB) * point[2]);
    const colour = colours[pattern(relief(point, seed), point, seed)];
    image.data.set([...colour.map((v) => v * light), 255], i * 4);
  }
  context.putImageData(image, 0, 0);
}
