/** Up to `size` questions in a random order; options keep theirs, so "all of these" stays last. */
export function drawQuestions<T>(pool: readonly T[], size: number, random: () => number = Math.random): T[] {
  const a = [...pool];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, size);
}
