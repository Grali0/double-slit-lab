// Young's double slit, far-field (Fraunhofer) model. All inputs in SI units (metres).
(function (root) {
  "use strict";

  // Distance between two neighbouring bright fringes: Δy = λL / d
  function fringeSpacing(wavelength, distance, slitGap) {
    return (wavelength * distance) / slitGap;
  }

  // Relative intensity (0..1) at height y on the screen:
  // two-slit interference multiplied by the single-slit diffraction envelope.
  function intensity(y, wavelength, distance, slitGap, slitWidth) {
    const k = (Math.PI * y) / (wavelength * distance);
    const beta = k * slitWidth;
    const envelope = Math.abs(beta) < 1e-9 ? 1 : Math.sin(beta) / beta;
    return Math.pow(Math.cos(k * slitGap), 2) * envelope * envelope;
  }

  // Approximate display colour of a wavelength in nm. Returns [r, g, b], 0..255.
  function wavelengthToRGB(nm) {
    let r = 0, g = 0, b = 0;
    if (nm < 440) { r = (440 - nm) / 60; b = 1; }
    else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
    else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
    else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
    else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
    else { r = 1; }
    let f = 1;
    if (nm < 420) f = 0.5 + (0.5 * (nm - 380)) / 40;
    else if (nm > 680) f = 0.6 + (0.4 * (780 - nm)) / 100;
    return [r, g, b].map((c) => Math.round(255 * Math.pow(Math.max(0, Math.min(1, c * f)), 0.8)));
  }

  const api = { fringeSpacing, intensity, wavelengthToRGB };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Physics = api;
})(typeof window !== "undefined" ? window : globalThis);
