import {patchCoordinates} from '@mattbusel/throng-review/coordinates'

// listFiles returns individual hunks without file headers. Pair only actual
// additions with their head coordinates, skipping context and removals.
export function firstAddedMarker(patch: string | undefined, marker: string): number | undefined {
  if (!patch?.startsWith('@@ ')) return undefined
  const additions = patch.match(/^\+[^\r\n]*/gm) ?? []
  let index = 0
  for (const row of patchCoordinates(patch)) {
    if (row.type !== 'added') continue
    if (additions[index++]?.slice(1).includes(marker)) return row.newLine
  }
  return undefined
}
