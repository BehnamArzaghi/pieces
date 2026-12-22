# Pieces

Interactive pages made from voice recordings by Behnam Arzaghi. Each piece is a
recording with its captions on a moving ground, and a few controls a visitor can turn.

This repository holds only the finished, built pages. It is kept apart from the
recorder and studio (`BehnamArzaghi/voice-capture`), where the pages are built.

## Layout

    index.html        the front page: a link to each published piece
    <name>/           one folder per published piece, self-contained, relative paths only
    .nojekyll         tells GitHub Pages to serve the files as they are

The site is served by GitHub Pages from the `main` branch.

## Status

Miracles & Mere-Ologies (18 Dec 2026) moved to https://arzighitallyspeaking.github.io/miracles/ on 22 Dec 2026. `miracles/index.html` sends visitors there; the rest of that folder is the last version published here, no longer opened or kept up. A piece is added only on Behnam's word ("publish NAME").

## How a piece gets here

See [DEPLOY.md](DEPLOY.md).

## Rights

See [LICENSE.md](LICENSE.md).
