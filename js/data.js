// The map: authors, their texts, and the concepts that connect them.
// Text ids match js/texts.js and the `in` keys in js/people-data.js.

window.AUTHORS = [
  {
    id: "plato", name: "Plato", dates: "c. 428–348 BCE",
    texts: [{ id: "plato", title: "Republic, Book VII: The Allegory of the Cave" }],
    note: "Prisoners chained to watch shadows; the ascent to the sun. Seeing is knowing, and what we see is not to be believed.",
  },
  {
    id: "benjamin", name: "Walter Benjamin", dates: "1892–1940",
    texts: [{ id: "benjamin", title: "The Work of Art in the Age of Mechanical Reproduction (1935)" }],
    note: "Reproduction withers the aura; exhibition-value displaces cult-value; the audience identifies with the camera.",
  },
  {
    id: "debord", name: "Guy Debord", dates: "1931–1994",
    texts: [{ id: "debord", title: "The Society of the Spectacle (1967)" }],
    note: "The spectacle is not a collection of images but a social relation among people, mediated by images.",
  },
  {
    id: "fanon", name: "Frantz Fanon", dates: "1925–1961",
    texts: [{ id: "fanon", title: "Black Skin, White Masks, ch. 5: The Fact of Blackness (1952)" }],
    note: "“Look, a Negro!” Fixed by the white gaze; the epidermalization of inferiority; the zone of non-being.",
  },
  {
    id: "foucault", name: "Michel Foucault", dates: "1926–1984",
    texts: [{ id: "foucault", title: "Discipline and Punish: Panopticism (1975)" }],
    note: "He is seen, but he does not see. Visibility is a trap; the inmate becomes the bearer of power.",
  },
  {
    id: "mulvey", name: "Laura Mulvey", dates: "b. 1941",
    texts: [{ id: "mulvey", title: "Visual Pleasure and Narrative Cinema (1975)" }],
    note: "Men look, women are looked at: scopophilia, identification, and “to-be-looked-at-ness.”",
  },
  {
    id: "scott", name: "Joan W. Scott", dates: "b. 1941",
    texts: [{ id: "scott", title: "The Evidence of Experience (1991)" }],
    note: "It is not individuals who have experience, but subjects who are constituted through experience.",
  },
  {
    id: "sontag", name: "Susan Sontag", dates: "1933–2004",
    texts: [{ id: "sontag", title: "Regarding the Torture of Others (2004)" }],
    note: "The photographs are us. Endless war, endless stream of images, in a digital hall of mirrors.",
  },
  {
    id: "adorno", name: "Theodor W. Adorno", dates: "1903–1969",
    texts: [
      { id: "adorno-fetish", title: "On the Fetish-Character in Music and the Regression of Listening (1938)" },
      { id: "adorno-jazz", title: "Perennial Fashion — Jazz (1953)" },
    ],
    note: "Ways of listening: the culture industry, the commodity as fetish, the regression of the ear.",
  },
  {
    id: "ranciere", name: "Jacques Rancière", dates: "b. 1940",
    texts: [{ id: "ranciere", title: "The Emancipated Spectator (2008)" }],
    note: "Looking is also acting. Emancipation begins when we dismiss the opposition between viewing and doing.",
  },
  {
    id: "berger", name: "John Berger", dates: "1926–2017",
    texts: [{ id: "berger", title: "Ways of Seeing (BBC, 1972), episodes 1–4" }],
    note: "Seeing comes before words. Reproduction, the nude, oil painting as property, and publicity: every image embodies a way of seeing.",
  },
];

// Each concept links the authors whose texts take it up.
window.CONCEPTS = [
  { id: "vision", name: "seeing is knowing", authors: ["plato", "scott", "fanon", "benjamin", "berger"],
    note: "The primacy of vision: theoria as a “spectator theory” of knowledge, and its critics." },
  { id: "spectator", name: "the spectator", authors: ["plato", "ranciere", "debord", "benjamin", "mulvey", "sontag", "berger"],
    note: "Who watches, from where, and whether watching is passive." },
  { id: "spectacle", name: "spectacle", authors: ["debord", "benjamin", "mulvey", "ranciere", "sontag"],
    note: "Images as social relation; woman as spectacle; the mass spectacle of film." },
  { id: "illusion", name: "illusion & reality", authors: ["plato", "debord", "benjamin"],
    note: "Shadows on the cave wall, the copy preferred to the original, the true as a moment of the false." },
  { id: "aura", name: "aura & reproduction", authors: ["benjamin", "adorno", "sontag", "berger"],
    note: "Mechanical reproduction: from the photograph and sound film to radio, television and the digital snapshot." },
  { id: "fetish", name: "commodity fetish", authors: ["debord", "adorno", "benjamin"],
    note: "Marx's mysterious commodity: social relations appearing as relations between things." },
  { id: "gaze", name: "the gaze", authors: ["fanon", "mulvey", "foucault", "sontag", "berger"],
    note: "Being looked at: the white gaze, the male gaze, the supervisor's eye, the grin for the camera, women who watch themselves being looked at." },
  { id: "surveillance", name: "visibility is a trap", authors: ["foucault", "scott", "fanon"],
    note: "Making visible is not the same as making free." },
  { id: "distraction", name: "distraction & passivity", authors: ["benjamin", "adorno", "debord", "ranciere", "plato"],
    note: "The absent-minded examiner, regressive listening, a society asleep, the chained prisoner." },
  { id: "emancipation", name: "emancipation", authors: ["ranciere", "plato", "benjamin", "mulvey"],
    note: "Leaving the cave, art freed from ritual, a new language of desire, the emancipated spectator." },
  { id: "body", name: "the body", authors: ["fanon", "foucault", "mulvey", "sontag", "berger"],
    note: "Epidermalization, the disciplined body, the fragmented body on screen, the tortured body in the photograph." },
  { id: "experience", name: "experience & the subject", authors: ["scott", "fanon", "foucault"],
    note: "Lived experience as evidence, and how subjects are produced." },
  { id: "camera", name: "photography & film", authors: ["benjamin", "sontag", "mulvey", "berger"],
    note: "Seeing as the camera sees." },
  { id: "desire", name: "desire & psychoanalysis", authors: ["mulvey", "fanon"],
    note: "Scopophilia, the mirror stage, phobogenic objects." },
  { id: "culture", name: "culture industry", authors: ["adorno", "debord", "benjamin", "berger"],
    note: "Mass culture as the organization of attention; publicity as the culture of the consumer society." },
  { id: "captivity", name: "prisons & captives", authors: ["plato", "foucault", "sontag"],
    note: "The cave, the Panopticon, Abu Ghraib." },
  { id: "pedagogy", name: "teaching & equality", authors: ["plato", "ranciere"],
    note: "The philosopher who returns to the cave; the ignorant schoolmaster." },
  { id: "listening", name: "ways of listening", authors: ["adorno", "benjamin"],
    note: "The ear in the age of the radio." },
];
