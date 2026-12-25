// Illustrative differential-drive maneuver, not the RT-1 hardware controller.
// Reverse the same path for replay: every translation is along the wheel plane.
export const RT1_BASE_DEMO_MS = 7200;
export function rt1LateralDemo(progress) {
  const p = Math.max(0, Math.min(1, progress));
  const returning = p > .5;
  const q = returning ? 2 * (1 - p) : 2 * p;
  const smooth = x => { x = Math.max(0, Math.min(1, x)); return x*x*x*(10+x*(-15+6*x)); };
  const turn = smooth(q / .25);
  const drive = smooth((q - .25) / .5);
  const align = smooth((q - .75) / .25);
  return {
    heading: Math.PI / 2 * (turn - align),
    travel: .30 * drive,
    y: .30 * drive,
    phase: returning ? 'return' : q < .25 ? 'turn' : q < .75 ? 'drive' : 'align'
  };
}
