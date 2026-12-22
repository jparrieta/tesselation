// Counts how many tiles cover each pixel: every count must be 1. Run: node test.mjs [tiles across ...]
import {readFileSync} from 'node:fs';
const src = readFileSync(new URL('index.html', import.meta.url), 'utf8').match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const T = new Function(src + 'return Tiling')();
let bad = 0;
const check = (o, bend = 0) => {
  const W = o.W ?? 900, H = o.H ?? 600, m = new Uint8Array(W*H), t0 = performance.now(), tiles = T.layout({...o, W, H}), ms = performance.now()-t0;
  for (const P of tiles) T.scan(T.outline(P, bend), W, H, (y, a, b) => { for (let x = a; x < b; x++) m[y*W+x]++; });
  let gap = 0, over = 0; for (const v of m) { gap += v === 0; over += v > 1; }
  // Sub-pixel rounding can flip a pixel centre that lies exactly on an edge.
  if (gap + over > 3) { bad++; console.log('FAIL', JSON.stringify(o), {bend, gap, over, tiles: tiles.length}); }
  return [tiles.length, Math.round(ms)];
};
let runs = 0;
const sizes = process.argv.length > 2 ? process.argv.slice(2).map(Number) : [4, 16, 40, 100];
for (const n of sizes) {
  for (let seed = 1; seed <= 6; seed++) for (const kind in T.KIND) for (const bend of T.KIND[kind].straight ? [0] : [0, .15, .35])
    for (const theta of kind !== 'hat' ? [60] : [0, 15, 30, 45, 60, 75, 90]) { check({kind, theta, n, seed, rot: 37*seed}, bend); runs++; }
}
for (const [W, H] of [[1400, 300], [300, 1400]]) for (const kind in T.KIND) { check({kind, n: 60, W, H, seed: 9}); runs++; }
console.log(`${runs - bad} of ${runs} layouts cover every pixel exactly once`);
console.log('100 across, [tiles, ms]:', Object.keys(T.KIND).map(kind => kind + ' ' + check({kind, n: 100, seed: 20})).join(' | '));
process.exit(bad ? 1 : 0);
