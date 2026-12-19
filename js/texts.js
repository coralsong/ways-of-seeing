// What opens when you click an author's name: an account of the text we read,
// a few key passages, and the questions it leaves us with. Summaries are written
// from the readings and the lecture slides; page numbers refer to the course PDFs.
// Biographical facts and publication history (with sources) live in js/research.js.

window.TEXTS = {
  plato: {
    works: ["Republic, Book VII: The Allegory of the Cave"],
    summary: [
      "Socrates asks Glaucon to imagine prisoners chained since childhood in a cave, legs and necks bound so they can only look at the wall in front of them. Behind them a fire burns, and between the fire and the prisoners people carry objects whose shadows fall on the wall. The shadows are the only reality the prisoners know.",
      "One prisoner is freed and dragged up into the sunlight. At first the light hurts and he can see nothing; slowly he learns to look at reflections, then at things themselves, and finally at the sun, the source of both light and life. If he returned to the cave, his eyes would fail him in the dark, and the others would laugh at him and might kill anyone who tried to lead them out.",
      "The allegory is about education: not putting sight into blind eyes, but turning the whole soul toward the light. It is also about politics. The philosopher who has seen the good must go back down into the cave to rule, even though he would rather stay above.",
    ],
    passages: [
      { q: "Seeing is knowing. What we see is not to be believed.", cite: "lecture slides, “We are all Platonists now”" },
      { q: "Theoria as the highest form of wisdom: rational “vision” of metaphysical truths, a “spectator theory” of knowledge.", cite: "lecture slides, “What is Theory?”" },
    ],
    questions: [
      "What does it mean that Western philosophy begins by treating knowledge as a kind of seeing?",
      "Why must the one who has left the cave go back down? What does the return cost him?",
    ],
  },

  benjamin: {
    works: ["The Work of Art in the Age of Mechanical Reproduction"],
    summary: [
      "Benjamin begins with Marx: if the economic base changes slowly, how does it change culture? Art has always been copied, but mechanical reproduction is new in kind. Lithography, then photography and sound film, let images keep pace with speech, and freed the hand from making pictures: now the eye looking into a lens does the work.",
      "What withers is the aura: the original's “presence in time and space, its unique existence at the place where it happens to be.” Aura belonged to ritual and tradition. Reproduction detaches the work from tradition, replaces a unique existence with a plurality of copies, and lets the copy meet the viewer wherever they are. Exhibition value displaces cult value, and art, no longer founded on ritual, comes to be founded on politics.",
      "Film trains a new kind of perception. The audience identifies not with the actor but with the camera, and takes the position of a critic, though an absent-minded one: film is received in distraction, the way we take in architecture by habit rather than contemplation. Fascism aestheticizes politics, culminating in war; Benjamin's answer is to politicize art.",
    ],
    passages: [
      { q: "That which withers in the age of mechanical reproduction is the aura of the work of art.", cite: "§2" },
      { q: "The audience’s identification with the actor is really an identification with the camera.", cite: "§8" },
      { q: "The public is an examiner, but an absent-minded one.", cite: "§15" },
      { q: "This is the situation of politics which Fascism is rendering aesthetic. Communism responds by politicizing art.", cite: "Epilogue" },
    ],
    questions: [
      "Is the loss of aura a loss, a liberation, or both?",
      "What would “seeing as the camera sees” mean for us now, when everyone carries one?",
    ],
  },

  debord: {
    works: ["The Society of the Spectacle"],
    summary: [
      "Debord writes in numbered theses, deliberately echoing Marx's Theses on Feuerbach. His epigraph is Feuerbach on religion: our age “prefers the sign to the thing signified, the copy to the original, representation to reality.” The spectacle is the religion of a secular society: illusion, alienation, separation.",
      "The spectacle is not a collection of images, nor simply “the media.” It is a social relation among people, mediated by images, and a way of organizing society. It appears as entertainment, news, advertising, education, politics and even dissent. It connects individuals only to itself and separates them from one another.",
      "Where the industrial economy degraded being into having, the spectacle degrades having into appearing. Reality and spectacle can no longer be compared from outside: “in a world that is really turned upside down, the true is a moment of the false.” The spectacle keeps a society asleep and is the guardian of that sleep.",
    ],
    passages: [
      { q: "The spectacle is not a collection of images; it is a social relation between people that is mediated by images.", cite: "thesis 4" },
      { q: "In a world that is really turned upside down, the true is a moment of the false.", cite: "thesis 9" },
      { q: "What appears is good; what is good appears.", cite: "thesis 12" },
    ],
    questions: [
      "If the spectacle absorbs even its own critique, where can criticism stand?",
      "How does Debord's “appearing” differ from Benjamin's “exhibition value”?",
    ],
  },

  fanon: {
    works: ["Black Skin, White Masks, ch. 5: The Fact of Blackness"],
    summary: [
      "The chapter opens on a train, or a street, with a child's cry: “Look, a Negro!” Fanon describes coming into the world wanting to find meaning in things and discovering that he is “an object in the midst of other objects,” fixed by the glances of others the way a chemical solution is fixed by a dye.",
      "Hegel's dialectic of recognition assumes that each self needs the other's recognition, and that the struggle is symmetrical. In the colonial world it is not: “the black man has no ontological resistance in the eyes of the white man.” The Black body is overdetermined from without, a slave “not of the idea that others have of me but of my own appearance.” Racism is not buried in the unconscious; it is written on the skin: the epidermalization of inferiority.",
      "Fanon tries reason, then négritude, then history, to argue his way back to being a subject, and each answer is taken from him. The chapter ends in tears, refusing resolution. The white gaze is the subject of the chapter: “the only real eyes.”",
    ],
    passages: [
      { q: "I found that I was an object in the midst of other objects.", cite: "p. 82" },
      { q: "I am being dissected under white eyes, the only real eyes. I am fixed.", cite: "p. 87" },
      { q: "I am overdetermined from without. I am the slave not of the “idea” that others have of me but of my own appearance.", cite: "p. 87" },
    ],
    questions: [
      "What happens to Hegel's “desire for recognition” when one side is never seen as a subject?",
      "How does Fanon's “third-person consciousness” of the body relate to Foucault's inmate, always seen?",
    ],
  },

  foucault: {
    works: ["Discipline and Punish: Panopticism"],
    summary: [
      "Foucault opens with the plague town of the late seventeenth century: every street partitioned, every house locked, every inhabitant counted and inspected daily. The plague called for discipline; the leper, by contrast, called for exclusion. Modern power combines the two.",
      "Its architectural figure is Bentham's Panopticon: a ring of cells around a central tower. Backlit, each inmate is “perfectly individualized and constantly visible,” while the supervisor in the tower cannot be seen. The inmate is seen but does not see. Because he can never know whether he is being watched, he watches himself: he becomes the principle of his own subjection.",
      "The Panopticon is not a dream building but “a diagram of a mechanism of power reduced to its ideal form,” and it spreads: schools, barracks, hospitals and factories come to resemble prisons. A society of spectacle, Foucault says against Debord, has become a society of surveillance.",
    ],
    passages: [
      { q: "Visibility is a trap.", cite: "p. 200" },
      { q: "He is seen, but he does not see; he is the object of information, never a subject in communication.", cite: "p. 200" },
      { q: "To induce in the inmate a state of conscious and permanent visibility that assures the automatic functioning of power.", cite: "p. 201" },
      { q: "Is it surprising that prisons resemble factories, schools, barracks, hospitals, which all resemble prisons?", cite: "p. 228" },
    ],
    questions: [
      "Where is the central tower today, and who sits in it?",
      "Can visibility ever be something other than a trap?",
    ],
  },

  mulvey: {
    works: ["Visual Pleasure and Narrative Cinema"],
    summary: [
      "Mulvey takes psychoanalysis “as a political weapon” to show how the unconscious of patriarchal society has structured film form. Her declared aim is to destroy the pleasure of classical cinema by analyzing it, to make way for “a new language of desire.”",
      "Cinema offers two pleasures in looking. Scopophilia takes another person as an object, under a controlling, curious gaze. Narcissistic identification, rooted in Lacan's mirror stage, makes the man on screen an ideal ego, more perfect and more in control than the viewer. So the look is split: men look, women are looked at. Woman on screen is defined by her “to-be-looked-at-ness”; she freezes the narrative, is cut into fragments by the close-up, and is managed either through punishment (Hitchcock) or fetishism (von Sternberg and Dietrich).",
      "Three looks make cinema: the camera's, the audience's, and the characters' looks at each other. Classical cinema hides the first two inside the third. Mulvey's alternative is to free the camera's look into its materiality and the audience's into “passionate detachment.”",
    ],
    passages: [
      { q: "Psychoanalytic theory is thus appropriated here as a political weapon.", cite: "§I.A" },
      { q: "In a world ordered by sexual imbalance, pleasure in looking has been split between active/male and passive/female.", cite: "§III.A" },
      { q: "It is said that analysing pleasure, or beauty, destroys it. That is the intention of this article.", cite: "§I.B" },
    ],
    questions: [
      "Where does the female spectator stand in Mulvey's account?",
      "Do Mulvey's three looks still describe how we watch on small, personal screens?",
    ],
  },

  scott: {
    works: ["The Evidence of Experience"],
    summary: [
      "Scott opens with Samuel Delany's memoir of entering the St. Marks Baths in 1963: in the blue light, he sees “not of hundreds, not of thousands, but rather of millions of gay men.” Seeing the whole is what gives him his first sense of political power. For Delany, vision is a direct apprehension of a world of transparent objects, and writing reproduces what was seen.",
      "Histories that make hidden experience visible do important work, but they take the identities of those whose experience is documented as self-evident. They naturalize difference instead of explaining how it is established. Experience becomes the bedrock of evidence, outside discourse, beyond question.",
      "Scott turns this around: “It is not individuals who have experience, but subjects who are constituted through experience.” Experience is not the origin of our explanation but what needs explaining. We cannot do without the word, but we should historicize it, attending to the discursive processes that position subjects and produce their experiences.",
    ],
    passages: [
      { q: "It is not individuals who have experience, but subjects who are constituted through experience.", cite: "p. 779" },
      { q: "Experience is at once always already an interpretation and something that needs to be interpreted.", cite: "p. 797" },
      { q: "Knowledge is gained through vision; vision is a direct apprehension of a world of transparent objects.", cite: "p. 775" },
    ],
    questions: [
      "If experience is not evidence, what grounds a history of the oppressed?",
      "How does Scott's critique of visibility echo Foucault's “visibility is a trap”?",
    ],
  },

  sontag: {
    works: ["Regarding the Torture of Others"],
    summary: [
      "Writing in May 2004, Sontag predicts that the defining images of the Iraq war will be the photographs taken by American soldiers of prisoners being tortured at Abu Ghraib. The Western memory museum is now mostly a visual one.",
      "She attends to the language of officials who would only say “abuse” or “humiliation,” never “torture,” and to President Bush's apology for the damage to America's image. Against them she writes: “the photographs are us.” They represent the corruptions of any occupation together with specific policies. Like lynching photographs, they are souvenirs of a collective action whose participants felt justified, but now they are messages meant to be circulated.",
      "The grin is a grin for the camera; the events were in part staged to be photographed, and many borrow the poses of pornography. In “our digital hall of mirrors,” endless war produces an endless stream of images, and the pictures are not going to go away.",
    ],
    passages: [
      { q: "The photographs are us.", cite: "NYT Magazine, 23 May 2004" },
      { q: "The events are in part designed to be photographed. The grin is a grin for the camera.", cite: "ibid." },
      { q: "Endless war: endless stream of photographs.", cite: "ibid." },
    ],
    questions: [
      "Does circulating these photographs repeat the violence, or expose it?",
      "How has the “digital hall of mirrors” changed since 2004?",
    ],
  },

  adorno: {
    works: [
      "On the Fetish-Character in Music and the Regression of Listening",
      "Perennial Fashion — Jazz",
    ],
    summary: [
      "Adorno turns from ways of seeing to ways of listening. Music under capitalism becomes a commodity, and Marx's commodity fetishism takes musical form: listeners worship the hit, the star, the famous voice, the expensive violin, instead of the music. Consumers “fetishize the money they themselves have paid for the ticket.” Entertainment music fills the silences between people molded by anxiety, work and docility.",
      "Listening regresses. Hearing for isolated hooks instead of the whole, mistaking familiarity for pleasure, listeners become like children who demand the same dish again. Radio, which seems to bring great music to everyone, atomizes it; this is Adorno's quarrel with his friend Benjamin, who hoped mass reproduction could be emancipatory.",
      "In “Perennial Fashion,” jazz is his example of the culture industry: sold as rebellion and spontaneity, it repeats a standard catalogue with tricks of syncopation and embellishment, a fashion that claims to be permanent. The lecture asks hard questions back: which jazz was Adorno hearing, and what does his account of it as “primitive” say about his own Eurocentrism?",
    ],
    passages: [
      { q: "If nobody can any longer speak, then certainly nobody can any longer listen.", cite: "“On the Fetish-Character”" },
      { q: "The pressure to be permitted to obey musically, as elsewhere, is today more general than ever.", cite: "“On the Fetish-Character”" },
      { q: "Jazz is the consummate product of the culture industry.", cite: "lecture slides, “Adorno’s Critique of Jazz”" },
    ],
    questions: [
      "Is there no place for the pleasure of familiarity and repetition?",
      "What would Adorno say about algorithmic streaming and music “for studying”?",
    ],
  },

  ranciere: {
    works: ["The Emancipated Spectator"],
    summary: [
      "Rancière starts from what he calls the paradox of the spectator: there is no theatre without spectators, yet being a spectator is supposedly bad. To look is to be passive, separated from both knowing and acting. This critique runs from Plato, who condemned theatre as a place of illusion, to Brecht, who wanted to make the spectator a distanced investigator, to Artaud, who wanted to abolish distance and draw spectators into the action, and on to Debord.",
      "All of these reformers share a premise: the opposition between looking and acting, and the assumption that someone else, the director or the critic, knows what the spectators need to see. Rancière borrows from Joseph Jacotot, the “ignorant schoolmaster,” the principle of the equality of intelligences: the teacher's job is not to transmit knowledge across a gap that the teaching itself keeps open.",
      "Emancipation begins when we challenge the opposition between viewing and acting. The spectator already acts: she observes, selects, compares, interprets, and links what she sees to many other things she has seen. “An emancipated community is a community of narrators and translators.”",
    ],
    passages: [
      { q: "Emancipation begins when we challenge the opposition between viewing and acting.", cite: "p. 13" },
      { q: "The spectator also acts, like the pupil or scholar. She observes, selects, compares, interprets.", cite: "p. 13" },
      { q: "An emancipated community is a community of narrators and translators.", cite: "p. 22" },
    ],
    questions: [
      "Does Rancière answer Plato's cave, or reject the whole question?",
      "If every spectator is already active, what is left for political art to do?",
    ],
  },

  berger: {
    works: ["Ways of Seeing (BBC Two, 1972), four films with Mike Dibb"],
    summary: [
      "The first film opens with Berger taking a knife to a reproduction of Botticelli's Venus and Mars. The camera, he argues, has changed the way we see the art of the past. A painting once belonged to a single place; reproduced, it can travel into any home, sit beside any other image, and be given new meanings by the words, the music, and the sequence of pictures around it. Paintings become information, and whoever controls their reproduction controls what they are said to mean.",
      "The second and third films ask whose way of seeing the European tradition records. In the nude, a woman is painted to be looked at by a male spectator who stands outside the frame: to be naked is to be oneself, to be nude is to be seen naked by others. Oil painting, from the Renaissance to the nineteenth century, is shown as a celebration of property. Its texture renders things so they look like they could be touched and owned, and it shows the patron's land, goods, and wives.",
      "The fourth film turns to publicity. Advertising borrows the language of oil painting, but where oil painting showed what its owner already possessed, publicity shows the viewer what they lack. It works on envy, promising that buying will make you the envy of others: glamour. Berger sets advertising images next to news photographs of war and poverty, and asks what it means that we see both on the same page.",
    ],
    passages: [
      { q: "Seeing comes before words. The child looks and recognizes before it can speak.", cite: "book, ch. 1, p. 7" },
      { q: "The way we see things is affected by what we know or what we believe.", cite: "book, ch. 1, p. 8" },
      { q: "Every image embodies a way of seeing.", cite: "book, ch. 1, p. 10" },
      { q: "Men look at women. Women watch themselves being looked at.", cite: "book, ch. 3, p. 47" },
      { q: "To be naked is to be oneself. To be nude is to be seen naked by others and yet not recognized for oneself.", cite: "book, ch. 3, p. 54" },
    ],
    questions: [
      "Berger cuts up a painting on camera. What does a reproduction keep, and what does it lose, when it is cut, captioned or set to music?",
      "How does “men act and women appear” anticipate Mulvey's male gaze three years later? Where do the two part ways?",
      "Berger built his first film on Benjamin's essay. What changes when the argument moves from print onto television, the medium it describes?",
    ],
  },
};
