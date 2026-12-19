// The map: authors, their texts, and the concepts that connect them.
// Text ids match js/texts.js and the `in` keys in js/people-data.js.

window.AUTHORS = [
  {
    id: "plato", name: "Plato", dates: "c. 428–348 BCE",
    texts: [{ id: "plato", title: "Republic, Book VII: The Allegory of the Cave" }],
    note: "Prisoners chained up watching shadows, then the climb into the sun. Seeing is knowing, but you can't trust what you see.",
  },
  {
    id: "benjamin", name: "Walter Benjamin", dates: "1892–1940",
    texts: [{ id: "benjamin", title: "The Work of Art in the Age of Mechanical Reproduction (1935)" }],
    note: "Copying wears away the aura. Art stops being something to worship and becomes something to show, and the audience sees through the camera's eye.",
  },
  {
    id: "debord", name: "Guy Debord", dates: "1931–1994",
    texts: [{ id: "debord", title: "The Society of the Spectacle (1967)" }],
    note: "The spectacle isn't a collection of images. It's a relationship between people, carried by images.",
  },
  {
    id: "fanon", name: "Frantz Fanon", dates: "1925–1961",
    texts: [{ id: "fanon", title: "Black Skin, White Masks, ch. 5: The Fact of Blackness (1952)" }],
    note: "“Look, a Negro!” The white gaze pins him down, writes inferiority onto his skin, and pushes him into a “zone of non-being.”",
  },
  {
    id: "foucault", name: "Michel Foucault", dates: "1926–1984",
    texts: [{ id: "foucault", title: "Discipline and Punish: Panopticism (1975)" }],
    note: "He is seen, but he does not see. Visibility is a trap, and the prisoner ends up policing himself.",
  },
  {
    id: "mulvey", name: "Laura Mulvey", dates: "b. 1941",
    texts: [{ id: "mulvey", title: "Visual Pleasure and Narrative Cinema (1975)" }],
    note: "Men look and women are looked at. Film runs on the pleasure of looking, and women are made for “to-be-looked-at-ness.”",
  },
  {
    id: "scott", name: "Joan W. Scott", dates: "b. 1941",
    texts: [{ id: "scott", title: "The Evidence of Experience (1991)" }],
    note: "It is not individuals who have experience, but subjects who are constituted through experience.",
  },
  {
    id: "sontag", name: "Susan Sontag", dates: "1933–2004",
    texts: [{ id: "sontag", title: "Regarding the Torture of Others (2004)" }],
    note: "The photographs are us. An endless war brings an endless stream of images, in a digital hall of mirrors.",
  },
  {
    id: "adorno", name: "Theodor W. Adorno", dates: "1903–1969",
    texts: [
      { id: "adorno-fetish", title: "On the Fetish-Character in Music and the Regression of Listening (1938)" },
      { id: "adorno-jazz", title: "Perennial Fashion — Jazz (1953)" },
    ],
    note: "Ways of listening. Once music is a product, the culture industry trains our ears to hear less.",
  },
  {
    id: "ranciere", name: "Jacques Rancière", dates: "b. 1940",
    texts: [{ id: "ranciere", title: "The Emancipated Spectator (2008)" }],
    note: "Looking is also acting. Freedom starts when we stop treating watching and doing as opposites.",
  },
  {
    id: "berger", name: "John Berger", dates: "1926–2017",
    texts: [{ id: "berger", title: "Ways of Seeing (BBC, 1972), episodes 1–4" }],
    note: "Seeing comes before words. Through reproduction, the nude, oil painting and advertising, he shows that every image carries a way of seeing.",
  },
];

// Each concept links the authors whose texts take it up.
window.CONCEPTS = [
  { id: "vision", name: "seeing is knowing", authors: ["plato", "scott", "fanon", "benjamin", "berger"],
    note: "Vision as the main way we know things, the “spectator theory” of knowledge, and the people who question it." },
  { id: "spectator", name: "the spectator", authors: ["plato", "ranciere", "debord", "benjamin", "mulvey", "sontag", "berger"],
    note: "Who watches, from where, and whether watching is passive." },
  { id: "spectacle", name: "spectacle", authors: ["debord", "benjamin", "mulvey", "ranciere", "sontag"],
    note: "Images as a relationship between people, women as spectacle, and the mass spectacle of film." },
  { id: "illusion", name: "illusion & reality", authors: ["plato", "debord", "benjamin"],
    note: "Shadows on the cave wall, the copy preferred to the original, and truth as just a moment of the false." },
  { id: "aura", name: "aura & reproduction", authors: ["benjamin", "adorno", "sontag", "berger"],
    note: "Copying by machine, from photography and sound film to radio, TV and the digital snapshot." },
  { id: "fetish", name: "commodity fetish", authors: ["debord", "adorno", "benjamin"],
    note: "Marx's strange commodity, where relationships between people look like relationships between things." },
  { id: "gaze", name: "the gaze", authors: ["fanon", "mulvey", "foucault", "sontag", "berger"],
    note: "Being looked at: the white gaze, the male gaze, the guard's eye, the grin for the camera, and women who watch themselves being watched." },
  { id: "surveillance", name: "visibility is a trap", authors: ["foucault", "scott", "fanon"],
    note: "Making visible is not the same as making free." },
  { id: "distraction", name: "distraction & passivity", authors: ["benjamin", "adorno", "debord", "ranciere", "plato"],
    note: "Benjamin's distracted viewer, Adorno's regressive listening, Debord's sleeping society, Plato's chained prisoner." },
  { id: "emancipation", name: "emancipation", authors: ["ranciere", "plato", "benjamin", "mulvey"],
    note: "Leaving the cave, art freed from ritual, a new language of desire, and the emancipated spectator." },
  { id: "body", name: "the body", authors: ["fanon", "foucault", "mulvey", "sontag", "berger"],
    note: "Race written on the skin, the disciplined body, the body cut into pieces on screen, the tortured body in the photo." },
  { id: "experience", name: "experience & the subject", authors: ["scott", "fanon", "foucault"],
    note: "Lived experience as evidence, and how identities get made." },
  { id: "camera", name: "photography & film", authors: ["benjamin", "sontag", "mulvey", "berger"],
    note: "Seeing as the camera sees." },
  { id: "desire", name: "desire & psychoanalysis", authors: ["mulvey", "fanon"],
    note: "The pleasure of looking, the mirror stage, and bodies that are made into objects of fear." },
  { id: "culture", name: "culture industry", authors: ["adorno", "debord", "benjamin", "berger"],
    note: "Mass culture as a way of managing attention, and advertising as the culture of consumer society." },
  { id: "captivity", name: "prisons & captives", authors: ["plato", "foucault", "sontag"],
    note: "The cave, the Panopticon, Abu Ghraib." },
  { id: "pedagogy", name: "teaching & equality", authors: ["plato", "ranciere"],
    note: "The philosopher who goes back into the cave, and the ignorant schoolmaster." },
  { id: "listening", name: "ways of listening", authors: ["adorno", "benjamin"],
    note: "The ear in the age of the radio." },
];
