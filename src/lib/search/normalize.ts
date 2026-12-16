export function fold(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[µμ]/g, "u")
    .replace(/ω/g, "ohm")
    .replace(/°/g, "")
    .replace(/·/g, " ")
    .replace(/metre/g, "meter")
    .replace(/litre/g, "liter")
    .replace(/\s+/g, " ")
    .trim();
}

export function editDistanceAtMostOne(a: string, b: string): boolean {
  if (a === b) return false;
  if (Math.abs(a.length - b.length) > 1) return false;
  let differences = 0;
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      i += 1;
      j += 1;
      continue;
    }
    differences += 1;
    if (differences > 1) return false;
    if (a.length > b.length) i += 1;
    else if (b.length > a.length) j += 1;
    else {
      i += 1;
      j += 1;
    }
  }
  if (i < a.length || j < b.length) differences += 1;
  return differences === 1;
}
