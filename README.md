# FrameVault

A static showcase of scroll-driven websites and interactive 3D templates. Each project has a live demo, a prompt for building the site from a blank project, and a downloadable source ZIP.

## Run locally

```sh
python -m http.server 5198 --bind 127.0.0.1
```

Open [FrameVault](http://127.0.0.1:5198/). Start FrameVault.cmd runs the same server on Windows.

The library directory contains the demos and downloadable project files. The root FrameVault.zip is a local export of the whole site and is excluded from Git.

## Maintain the catalog

The Templates section displays the full catalog. The Prompts section links to the same website prompts for quick access. Each ZIP includes FRAMEVAULT.md with setup, customization, and supplemental media prompts where applicable.

Edit `catalog.py` and run `python -B package_guides.py` in this folder. It checks the file references, adds FRAMEVAULT.md to each source ZIP and writes the browser data to catalog.js. Do not hand-edit catalog.js.

For each new template, add a record with a unique ID, a screenshot at `library/ID.jpg`, a demo at `library/ID/index.html` and a matching `library/ID.zip`. The generator supports static sites and Vite projects with dev and build scripts. Add supplemental video prompts to the media list with the linked template ID. They appear in the bundled guide. The app derives categories and file sizes from the catalog.

Run collect.py only when refreshing the original six demos from sibling development projects. It expects those source folders and their builds to exist.
