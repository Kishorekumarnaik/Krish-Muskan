# For My Muskan ❤️ | New Year 2027

The whole website is **one file**: `public/for-muskan.html` (about 6.5 MB).

It contains everything: the pages, styles, fonts, background images, the song, both letters and,
once added, the one photograph. It needs no server, no database and no internet connection, and
it loads nothing from anywhere else.

## Getting the file

- In this project: `public/for-muskan.html`
- From the running preview: open `/download` (or `/#setup` and press "Save")

The preview address simply serves that same file at `/`.

## Adding the photograph

1. Open the file (or the preview address) with `#setup` at the end, for example `for-muskan.html#setup`.
2. Choose the picture and press **Save The Finished File**.
3. Your browser saves a new `for-muskan.html` with the photograph inside. Use that file from now on.

A web page cannot change the file it was opened from, which is why the tool saves a new copy.
The same tool replaces or removes the photograph later. Until a photograph is added, the midnight
reveal shows "K ♥ M" in the golden frame.

Developers can instead place the picture at `content/our-photo.jpg` (or `.png` / `.webp`) and rebuild.

## Sharing it

- **Recommended:** put the file on any static web host and send the link.
- Or send the file itself. It has to be opened in a real browser such as Chrome or Safari;
  the previews built into chat and file apps often do not run web pages.

## The midnight lock, honestly

Everything opens at **2027-01-01 00:00:00 IST** (`2026-12-31T18:30:00Z`), defined in `src/lib/unlock.ts`.

Because there is no server any more, the lock is enforced by the page itself:

- The time comes from the clock of the device that opens the file. If the file is served from a
  website, that website's clock is also read, and it can only move the time forward (so a slow
  device clock cannot make the surprise late). The device's time zone never matters.
- Both letters, the reveal words and the photograph are **scrambled** inside the file, so they
  cannot be read by opening the file in a text editor, and they are never placed on the page
  before midnight.
- This is not real protection. Setting a device's date forward opens everything early, and a
  technical person could unscramble the contents. A single file cannot do better than that.

## Screens inside the file

| Address ending | Screen |
|---|---|
| *(nothing)* | the love story |
| `#private` | "Behind Closed Doors" and the private letter |
| `#setup` | the photo tool (nothing links to it) |

## Changing the words, then rebuilding

| What | Where |
|---|---|
| Opening screen, hero, footer, song title, timeline | `src/lib/content.ts` |
| 100 reasons, "Open When" letters, promises, wishlist | `src/lib/love.ts` |
| The two midnight letters and the reveal words | `content/letters.mjs` |
| Song, background images, icon | `assets/` |

```bash
npm install
node scripts/build-html.mjs     # writes public/for-muskan.html
```

## Project layout

```
public/for-muskan.html     THE website (generated)
scripts/build-html.mjs     bundles everything below into that one file
src/main.tsx               entry point of the pages
src/site.css               all styles
src/components/            the pages (React)
src/lib/                   unlock time, clock, sealed content, public text
content/letters.mjs        the two letters (scrambled into the file at build time)
assets/                    song, images, icon
src/app/                   a minimal Next.js shell that serves the file in the preview
```

The Next.js shell (`npm run build && npm run start`) exists only for the preview: `/` shows the
file, `/download` downloads it and `/api/health` reports status. The file itself runs anywhere.
