/**
 * Spread a list so consecutive entries come from different groups (countries)
 * and each group's items are distributed across the whole sequence instead of
 * piling up at the end.
 */
export function interleaveByGroup<T>(items: readonly T[], groupOf: (item: T) => string): T[] {
  if (!items.length) return [];
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const key = groupOf(item);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  const total = items.length;
  const placed: { position: number; order: number; item: T }[] = [];
  let order = 0;
  for (const [, list] of groups) {
    list.forEach((item, index) => placed.push({ position: (index * total) / list.length, order: order++, item }));
  }
  return separateNeighbours(
    placed.sort((a, b) => a.position - b.position || a.order - b.order).map(entry => entry.item),
    groupOf,
  );
}

/** True when no two neighbours share a group. */
export function hasNoAdjacentGroup<T>(items: readonly T[], groupOf: (item: T) => string): boolean {
  return items.every((item, index) => index === 0 || groupOf(items[index - 1]!) !== groupOf(item));
}

/** Pull a later item into a duplicated slot, then swap what is left over. */
function separateNeighbours<T>(out: T[], groupOf: (item: T) => string): T[] {
  const ok = (index: number) => index <= 0 || index >= out.length || groupOf(out[index - 1]!) !== groupOf(out[index]!);
  for (let index = 1; index < out.length; index++) {
    if (ok(index)) continue;
    for (let j = index + 1; j < out.length; j++) {
      const candidate = out[j]!;
      if (groupOf(candidate) === groupOf(out[index - 1]!)) continue;
      const before = out[j - 1]!;
      const after = out[j + 1];
      if (after && groupOf(before) === groupOf(after)) continue;
      out.splice(j, 1);
      out.splice(index, 0, candidate);
      break;
    }
  }
  for (let index = out.length - 1; index >= 1; index--) {
    if (ok(index)) continue;
    for (let j = index - 1; j >= 0; j--) {
      const moved = out[index]!;
      const swapped = out[j]!;
      if (groupOf(moved) === groupOf(swapped)) continue;
      if (groupOf(swapped) === groupOf(out[index - 1]!)) continue;
      if (index + 1 < out.length && groupOf(swapped) === groupOf(out[index + 1]!)) continue;
      if (j > 0 && groupOf(moved) === groupOf(out[j - 1]!)) continue;
      if (j + 1 < out.length && groupOf(moved) === groupOf(out[j + 1]!)) continue;
      out[j] = moved;
      out[index] = swapped;
      break;
    }
  }
  return out;
}
