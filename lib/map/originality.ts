// Finds runs of words our text shares with someone else's, to catch accidental copying.

const words = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .split(/\s+/)
    .filter(Boolean);

/** Each longest run of at least `n` consecutive words in `ours` that also appears in `theirs`. */
export function sharedRuns(ours: string, theirs: string, n = 10): string[] {
  const a = words(ours);
  const b = words(theirs);
  if (a.length < n || b.length < n) return [];
  const grams = new Set<string>();
  for (let i = 0; i + n <= b.length; i++) grams.add(b.slice(i, i + n).join(" "));
  const runs = new Set<string>();
  let i = 0;
  while (i + n <= a.length) {
    if (!grams.has(a.slice(i, i + n).join(" "))) {
      i++;
      continue;
    }
    let j = i;
    while (j + 1 + n <= a.length && grams.has(a.slice(j + 1, j + 1 + n).join(" "))) j++;
    runs.add(a.slice(i, j + n).join(" "));
    i = j + 1;
  }
  return [...runs];
}
