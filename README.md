<img src="assets/icon.svg" width="64" height="64" alt="">

# Ways of Seeing

A map of the thinkers from the course, floating in an open field you can move through without end.
Click a name to open the reader: an account of their text, key passages, their life, and the people
they actually knew.

Three kinds of line connect the people:

- **Personal connections** (gold): they met, taught one another, corresponded, collaborated or argued
- **Shared concepts** (blue): ideas the authors' texts take up in common
- **Named in their text** (dotted): figures who appear in an author's reading

## Using it

- **Move:** drag, two-finger scroll, arrow keys or WASD
- **Zoom:** pinch, ctrl + scroll, mouse wheel, `+` / `−`
- **Read:** click a name. Click a line to see its story, or a concept to see who shares it.
- **Back out:** `Esc`, or `0` to see everything
- **The board:** every profile has a board where anyone can post a *question* or a *comment*, reply
  to other posts, and optionally connect a post to a second figure. Connections the class makes show
  up on the map as teal dashed lines, and each portrait shows how many posts it has. The Index lists
  the latest posts. You can delete your own posts from the browser you posted them from.
- **Timeline:** the Map / Timeline switch at the bottom (or `T`) lines everyone up along one axis by
  birth year. Hover or click someone to light up their lifespan. The axis is linear in years, with
  one marked break between antiquity (Socrates, Plato) and 1740.

## Pages

- `index.html`: the map and the reader
- `people.html`: Faces, where you draw each person's portrait for the map
- `citations.html`: every source used for the research, numbered to match the reader

## Run it locally

```sh
node scripts/dev.mjs
# open http://localhost:8765 (the board works, but posts are kept in memory until you stop it)
```

## Put it online (Vercel)

The site is static files plus one serverless function, `api/posts.js`, which stores the board.

1. On vercel.com, **Add New → Project** and import the `ways-of-seeing` GitHub repo. No build
   settings are needed (Framework: Other).
2. In the project, open **Storage → Create Database → Upstash for Redis** (free tier) and connect
   it to the project. Vercel adds the `KV_REST_API_URL` and `KV_REST_API_TOKEN` variables itself.
3. Under **Settings → Environment Variables**, add `ADMIN_KEY` with a long secret of your choosing.
4. Redeploy. To moderate, open the site once as `https://<your-site>/?admin=<ADMIN_KEY>`: that
   browser can then delete any post. The key is removed from the address bar and remembered.

Until a database is connected, the deployed board says it can't be reached, and nothing is lost.
Posting is rate-limited per person (6 a minute, 60 an hour).

## Edit it

- `api/posts.js`, `api/_store.js`: the board's API and storage
- `js/board.js`: the board in the browser (loading, posting, deleting; refreshes every 20 seconds)
- `js/data.js`: authors, concepts, and which authors share each concept
- `js/people-data.js`: everyone on the map, and where they're named in the readings
- `js/texts.js`: the reader text for each author (summary, passages, questions)
- `js/research.js`: personal connections, biographical facts, and their sources
