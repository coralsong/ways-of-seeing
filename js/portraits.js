// Profile portraits for the main canvas: a hand-drawn portrait when one exists,
// otherwise the photograph in assets/people/.
//
// Drawings are PNG data URLs. They come from two places, later wins:
//   1. js/portraits-data.js  window.PORTRAITS, drawings saved into the project
//   2. localStorage          whatever you've drawn in this browser since
//
// Use from the main canvas:
//   Portraits.get("benjamin")        -> data URL, or null if not drawn yet
//   Portraits.image("benjamin")      -> HTMLImageElement (the drawing, or the photo
//                                       when nothing's drawn); cached; check .complete
//   Portraits.photo("benjamin")      -> "assets/people/benjamin.jpg"
//   Portraits.onChange(fn)           -> fn(id) when a drawing changes, even in
//                                       another tab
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
