# ABYSSAL on oddbout.com

A copy of [ABYSSAL](https://token-gremlin.github.io/natural-disasters/) by Davi (Token-Gremlin)
([Token-Gremlin/natural-disasters](https://github.com/Token-Gremlin/natural-disasters), MIT), served at
`oddbout.com/games/natural-disasters/`. The one change (three.js served from `vendor/` through an import
map instead of the original's Vite bundle) and the left-out files are in `THIRD-PARTY-NOTICES.txt`. To update
it, copy `index.html` and `src/` from a newer source revision, add the import map and the `./src/main.js`
script path again, and change the revision in the notice.
