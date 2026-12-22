# tesselation

Turns a picture into a mosaic of tiles, with 18 tilings to choose from.

Open `index.html` in a browser. There is nothing to install or build, and pictures stay on your machine.

- **Never repeats:** hat family Tile(a, b), spectre, Penrose kites and darts, Penrose rhombs, Ammann–Beenker, sevenfold rhombs, Conway pinwheel, chair.
- **Repeats:** triangles, squares, hexagons, Cairo pentagons, tumbling cubes, kites, florets, herringbone, octagons with squares, hexagons with triangles.

**Edge ratio a : b** slides the hat from chevron through turtle, Tile(1,1) and hat to comet.
**Edge curve** bends every edge into an S, in the 15 tilings whose edges meet end to end.

**Colours** cuts the palette to 4, 8, 16, 128, 256 or 1024 colours chosen from the picture, or keeps them all.

## Adding a tiling

Add one line to `KIND` in `index.html`, using one of four generators: `nested` (metatiles), `cutUp` (repeated cutting),
`rhombs` (de Bruijn's multigrid) or `lattice` (a few tiles and two shifts). Then add its name to `GROUPS`.

`node test.mjs` lays out every tiling at several sizes and checks that every pixel lies under exactly one tile.
It takes a few minutes; `node test.mjs 16` runs one size.

## Credit

The hat and spectre are by David Smith, Joseph Samuel Myers, Craig S. Kaplan and Chaim Goodman-Strauss.
Their substitution rules follow Craig S. Kaplan's hat and spectre programs.
