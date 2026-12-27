// The sheet for a box in the classic wrap, in centimetres. The app uses the same numbers, and a test in the app compares the two.
function classicSheet(a, b, c) {
  const [long, wide, high] = [a, b, c].sort((x, y) => y - x);
  const hem = 1.5, overlap = 2.5, end = Math.min(high / 2 + 2, high);
  // A bit more than the next half centimetre is never needed, and a bit less doesn't close.
  const up = (x) => Math.ceil(x * 2 - 1e-6) / 2;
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
