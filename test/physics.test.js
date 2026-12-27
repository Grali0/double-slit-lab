const test = require("node:test");
const assert = require("node:assert");
const P = require("../physics.js");
const near = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) < e, `${a} != ${b}`);
const L = 2, d = 0.25e-3, a = 0.04e-3, w = 600e-9;

test("fringe spacing: 600 nm, 2 m, 0.25 mm gives 4.8 mm", () => near(P.fringeSpacing(w, L, d), 4.8e-3));
test("centre is the brightest point", () => near(P.intensity(0, w, L, d, a), 1));
test("dark fringe at half the spacing", () => near(P.intensity(2.4e-3, w, L, d, a), 0));
test("pattern is symmetric", () => near(P.intensity(3e-3, w, L, d, a), P.intensity(-3e-3, w, L, d, a)));
test("dark at the first single-slit minimum", () => near(P.intensity((w * L) / a, w, L, d, a), 0));
test("colours are valid over the slider range", () => {
  for (let nm = 400; nm <= 700; nm++)
    for (const c of P.wavelengthToRGB(nm)) assert.ok(c >= 0 && c <= 255);
});
