# Publishing a piece

A piece is built in the `voice-capture` repository and copied here as a finished
folder. Nothing in this repository builds anything, and nothing publishes itself:
a piece goes in only when Behnam says "publish NAME".

## 1. Build (in voice-capture)

    python3 tools/piece.py build DIR EDITS --slug NAME --out OUT [--title T] [--with-sound]

This writes `OUT/NAME/` whole: `index.html`, `piece.json`, the voice file,
`cover.jpg`, the engine files as they were at the build, `fonts/` and `vendor/`.
Every path inside is relative, so the folder works from any address.

## 2. Check before copying

- The folder opens and plays from a local web server
  (`python3 -m http.server` inside `OUT/`, then `/NAME/`).
- `--with-sound` was used only where the rights to the added sound cover a public page.
- No single file is over 100 MB (GitHub refuses those), and the whole site stays
  under GitHub Pages' 1 GB limit. A built piece is about 25 MB, mostly the voice.
- The build's notes (printed at the end) hold nothing unexpected.

## 3. Copy and push (in this repository)

    rsync -a --delete OUT/NAME/ NAME/
    git add NAME
    git commit -m "Publish NAME"
    git push

GitHub Pages serves it a minute or two later at
`https://behnamarzaghi.github.io/pieces/NAME/`.

Then add a link to it on the front page (`index.html`), which replaces the placeholder.

## Changing or removing a piece

- Change: rebuild, copy over the same folder (step 3), push.
- Remove: `git rm -r NAME`, take its link off the front page, push. The files stay
  in the repository's history; removing them from history too needs a rewrite.

## Same address as the recorder, for now

This site and the recorder (`behnamarzaghi.github.io/voice-capture/`) share one web
origin, so in a browser they can see the same stored data. Pieces store nothing and
must keep it that way until the site moves to its own domain.

When a domain exists: add it under Settings, Pages, Custom domain (this writes a
`CNAME` file here) and set the DNS records GitHub shows. Because every piece uses
relative paths, nothing has to be rebuilt.
