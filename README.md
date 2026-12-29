# Psalm Quintos portfolio

The portfolio website of Psalm Quintos: creative designer, game developer, video editor and AI specialist from General Santos City, Philippines.

It is a plain website with no build step.

| Folder | What is in it |
| --- | --- |
| `index.html` | All the text on the page |
| `css/style.css` | Colors, fonts and layout |
| `js/main.js` | The lists of posters, designs and videos (near the top), and the page's interactions |
| `assets/img` | Pictures |
| `assets/video`, `assets/poster` | Videos and their cover pictures |
| `game/code-odyssey` | Code Odyssey, playable in the browser |

## Adding new work

1. Put the picture in `assets/img`, or the video in `assets/video` with a cover picture of the same name in `assets/poster`.
2. Add one line to the matching list near the top of `js/main.js`.

Keep each file under 100 MB, which is GitHub's limit.

## Viewing it on your computer

Run `python -m http.server` in this folder, then open http://localhost:8000. Opening `index.html` directly shows the page, but the game needs the server.
