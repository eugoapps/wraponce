// The sheet for a box in the classic wrap, in centimetres. The app uses the same numbers, and a test in the app compares the two.
// `mark` is the ruler's step the sheet is rounded up to: half a centimetre, or 0.635 for a quarter inch.
function classicSheet(a, b, c, mark = 0.5) {
  const [long, wide, high] = [a, b, c].sort((x, y) => y - x);
  const hem = 1.5, overlap = 2.5, end = Math.min(high / 2 + 2, high);
  // A bit more than the next mark is never needed, and a bit less doesn't close.
  const up = (x) => Math.ceil(x / mark - 1e-6) * mark;
  const width = up(hem + overlap + 2 * (wide + high)), height = up(long + 2 * end);
  const left = hem + wide / 2 + high + 0.5;
  return {
    width, height, hem, end,
    box: { x: left, y: end, width: wide, height: long },
    across: [left - high, left, left + wide, left + wide + high],
    along: [end, end + long],
    ribbon: 2 * long + 2 * wide + 4 * high + (long < 15 ? 45 : 60),
    fits: high >= 1.5,
  };
}
