# Archive

Sections taken off the published site but kept here. Nothing on the site loads this folder.

## prototypes (Other Work)

`prototypes/section.json` is the section exactly as it was in `js/other-data.js`
(image paths are relative to `prototypes/`). To bring it back:

1. Move the images back to `assets/other/prototypes/`.
2. Put the entry back into `window.OTHER_WORK` in `js/other-data.js`, with each `src`
   prefixed by `assets/other/prototypes/`.

## other pieces and the "new work" section (Other Work)

`other-work-removed.json` lists each archived piece with the section and position it
had, its `original_src` and its file now under `other/`. It also keeps the "new work"
section (empty slots). To bring a piece back, move its file to `original_src` and put
the item back into that section in `js/other-data.js` with `src` set to `original_src`.
