// Hand-drawn profile portraits, shared between people.html (where you draw them)
// and the main canvas (where they're used as avatars).
//
// Drawings are PNG data URLs. They come from two places, later wins:
//   1. js/portraits-data.js  window.PORTRAITS, a file you export from people.html
//                            and save into the project, so drawings travel with it
//   2. localStorage          whatever you've drawn in this browser since
//
// Use from the main canvas:
//   Portraits.get("benjamin")        -> data URL, or null if not drawn yet
//   Portraits.image("benjamin")      -> HTMLImageElement (the drawing, or the photo
//                                       when nothing's drawn); cached; check .complete
//   Portraits.photo("benjamin")      -> "assets/people/benjamin.jpg"
//   Portraits.onChange(fn)           -> fn(id) when a drawing changes, even in
//                                       another tab (e.g. people.html open beside it)
(function () {
  const PREFIX = "wos.portrait.";
  const baked = window.PORTRAITS || {};
  const listeners = new Set();
  const images = new Map();

  function read(id) {
    try { return localStorage.getItem(PREFIX + id); } catch { return null; }
  }

  function get(id) {
    const local = read(id);
    if (local === "") return null; // cleared on purpose, even if a baked one exists
    return local || baked[id] || null;
  }

  function set(id, dataURL) {
    // Returns false when storage is full or unavailable.
    try {
      localStorage.setItem(PREFIX + id, dataURL || "");
    } catch {
      return false;
    }
    images.delete(id);
    listeners.forEach((fn) => fn(id));
    return true;
  }

  function all() {
    const out = {};
    for (const p of window.PEOPLE || []) {
      const d = get(p.id);
      if (d) out[p.id] = d;
    }
    return out;
  }

  const photo = (id) => `assets/people/${id}.jpg`;

  function image(id) {
    let img = images.get(id);
    if (!img) {
      img = new Image();
      img.src = get(id) || photo(id);
      images.set(id, img);
    }
    return img;
  }

  function onChange(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  // Drawings made in another tab.
  window.addEventListener("storage", (e) => {
    if (!e.key || !e.key.startsWith(PREFIX)) return;
    const id = e.key.slice(PREFIX.length);
    images.delete(id);
    listeners.forEach((fn) => fn(id));
  });

  window.Portraits = { get, set, all, image, photo, onChange };
})();
