# tesselation

Turns a picture into a mosaic of aperiodic monotiles: the hat family Tile(a, b) or the spectre.

Open `index.html` in a browser. There is nothing to install or build, and pictures stay on your machine.

- **Edge ratio a : b** slides the tile from chevron through turtle, Tile(1,1) and hat to comet. The tiling keeps its pattern; only the edge lengths change.
- **Spectre** uses one hand of the tile only. **Edge curve** at 0 gives straight edges, Tile(1,1). Above 0 each edge is an S that a mirrored tile cannot fit.

`node test.mjs` lays out 244 mosaics and checks that every pixel lies under exactly one tile.

## Credit

The hat and spectre are by David Smith, Joseph Samuel Myers, Craig S. Kaplan and Chaim Goodman-Strauss.
The substitution rules follow Craig S. Kaplan's hat and spectre programs.
