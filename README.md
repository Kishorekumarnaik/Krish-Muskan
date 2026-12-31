# For My Muskan ❤️ | New Year 2027

A cinematic New Year 2027 surprise website from Krish to Shaik Muskan: an opening screen, a
24-chapter love story, a server-synchronised countdown, a midnight photograph reveal and two
letters that open at midnight.

There are **no passwords and no admin area**. The only lock is the server clock.

Stack: **Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · PostgreSQL · Drizzle ORM**.

## The one unlock moment

| | |
|---|---|
| Unlock time | **2027-01-01 00:00:00 IST** (`Asia/Kolkata`, UTC+05:30) |
| Same instant in UTC | `2026-12-31T18:30:00.000Z` |
| Defined in | `src/lib/unlock.ts` (single source of truth) |
| Enforced in | `src/server/gate.ts` → used by every protected API route |

The server compares its own clock with that absolute instant. The visitor's clock and time zone
are never trusted; the browser only *displays* a countdown that is synchronised with `/api/time`.

## What is protected, and how

| Content | Where it lives | Returned when |
|---|---|---|
| Main love letter | `src/server/letters.ts` (`server-only`) | `GET /api/letter` after the unlock, otherwise `423` with no text |
| Private letter | `src/server/letters.ts` | `GET /api/private/letter` after the unlock, otherwise `423` |
| Reveal words | `src/server/letters.ts` | `GET /api/reveal` after the unlock, otherwise `423` |
| Couple photograph | PostgreSQL `photo` table (bytes, no public URL) | `GET /api/photo` after the unlock, otherwise `423` |

None of this is in the page HTML, the JavaScript bundles or `/public`.
After midnight, anyone who has the link can open all of it.

## Routes

- `/` — the love story (opening screen, chapters, countdown, surprise, letter)
- `/private` — "Behind Closed Doors": the private letter, which opens at midnight
- `/our-photo` — unlisted page for adding the one photograph (nothing links to it)

## Adding the photograph

1. Open `/our-photo` and choose the picture. It is stored in the database, sealed until midnight.
2. The browser that adds it becomes its *keeper*: only that browser can preview, replace or remove
   it afterwards (it holds a random key in its local storage; the server stores only a hash).
   Any other browser just sees "safely stored".
3. Until a photograph is added, the reveal shows a "K ♥ M" monogram in the golden frame.

To start over from scratch: `psql "$DATABASE_URL" -c "DELETE FROM photo"`.

## Editing the words

- `src/lib/content.ts` — opening screen, hero, footer, selected messages, song title/artist and
  the relationship timeline (titles, dates, descriptions).
- `src/lib/love.ts` — the 100 reasons, "Open When" letters, promises, wishlist and other sections.
- `src/server/letters.ts` — the two midnight letters and the reveal words (server-only).

## Music

The reference song is bundled at `public/audio/our-song.mp3`. Replace that file to change it.

## Database setup

Set `DATABASE_URL` (PostgreSQL) in `.env`, then:

```bash
npm install
npx drizzle-kit push   # creates the single table: photo
```

The app also creates the table on first use if it is missing.

## Run & deploy

```bash
npm run dev                      # local development
npm run build && npm run start   # production
```

Deploy on any Node.js host with a PostgreSQL database. Requirements:

- `DATABASE_URL` set in the environment.
- A server clock kept in sync by NTP (every mainstream host does this).
- The site must be running at midnight IST. On a new host, add the photograph again.

## Project structure

```
src/lib/unlock.ts          the single unlock timestamp
src/lib/content.ts         public website text + timeline
src/lib/love.ts            public romantic copy (reasons, open-when letters, ...)
src/server/                server-only: letters, midnight gate, photograph storage
src/app/api/               time, letter, private/letter, reveal, photo, our-photo
src/app/(site)/            love story + private room (share the music player)
src/app/our-photo/         the page for adding the photograph
src/components/site/       sections, countdown, music player, canvases, overlays
```
