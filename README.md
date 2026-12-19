<img src="assets/icon.svg" width="64" height="64" alt="">

# Ways of Seeing

A map of the thinkers from the course, floating in an open field you can move through without end.
Click a name to open their profile: who they were, what their text argues, and up to three people
they're connected to.

Three kinds of line connect the people:

- **Personal connections** (gold): they met, taught one another, corresponded, collaborated or argued
- **Shared concepts** (blue): ideas the authors' texts take up in common
- **Named in their text** (dotted): figures who appear in an author's reading

## Using it

- **Move:** drag, two-finger scroll, arrow keys or WASD
- **Zoom:** pinch, ctrl + scroll, mouse wheel, `+` / `−`
- **Read:** click a name. Click a line to see its story, or a concept to see who shares it.
- **Back out:** `Esc`, or `0` to see everything
- **Timeline:** the Map / Timeline switch at the bottom (or `T`) lines everyone up along one axis by
  birth year. Hover or click someone to light up their lifespan. The axis is linear in years, with
  one marked break between antiquity (Socrates, Plato) and 1740.

## Pages

- `index.html`: the map and the reader
- `people.html`: Faces, where you draw each person's portrait for the map
- `citations.html`: every source used for the research, numbered to match the reader

## Run it locally

```sh
python3 -m http.server 8765
# open http://localhost:8765
```

## Put it online

It's plain static files, so any static host works. On Vercel: import the GitHub repo (Framework:
Other, no build settings). Every push to `main` then redeploys the site. Turn off
**Settings → Deployment Protection → Vercel Authentication** so people can open it without a
Vercel login.

## Edit it

- `js/data.js`: authors, concepts, and which authors share each concept
- `js/people-data.js`: everyone on the map, and where they're named in the readings
- `js/texts.js`: profile text (who, about, key points, one-line connections)
- `js/research.js`: personal connections, biographical facts, and their sources
