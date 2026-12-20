// Positions are cumulative prose word counts at safe top-level breaks.
export function articleAdBreaks(words: number, breaks: number[]) {
  if (words < 600) return [];
  if (words <= 1200) return [words];

  const targets = words > 2000 ? [0.35, 0.75] : [0.5];
  const selected: number[] = [];
  for (const fraction of targets) {
    const target = fraction * words;
    const candidates = breaks.filter(
      (at) =>
        Math.abs(at - target) <= words * 0.15 &&
        at >= (selected.at(-1) ?? 0) + 300 &&
        words - at >= 200
    );
    if (candidates.length) {
      selected.push(
        candidates.reduce((a, b) =>
          Math.abs(a - target) <= Math.abs(b - target) ? a : b
        )
      );
    }
  }
  // If the only content is an indivisible block, never split it.
  return selected.length ? selected : [words];
}
