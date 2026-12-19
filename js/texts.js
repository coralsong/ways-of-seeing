// What opens when you click an author's name, kept short:
//   who   - basic facts, mostly from the "Who is…?" slide that opens each lecture
//   work  - the text we read or watched
//   about - 3–4 sentences on the work and its ideas, from the slides and readings
//   key   - 2–3 points on what the text argues
//   top   - (optional) which three connections to show first, when there are more
// Rancière and Berger have no lecture slides; their facts come from js/research.js.

window.TEXTS = {
  plato: {
    who: [
      "Born around 428 BCE to an aristocratic family in Athens.",
      "A student of Socrates, who is the main speaker in his dialogues.",
      "Often called the origin of “Western” philosophy.",
    ],
    work: "Republic, Book VII: The Allegory of the Cave",
    about: "In Book VII of the Republic, Socrates describes prisoners chained in a cave since childhood, able to see only shadows cast on the wall by objects carried in front of a fire. When one prisoner is freed and dragged up into the sun, the light first blinds him, but slowly he learns to see things as they really are, and finally the sun itself. If he goes back down, the others mock him and would kill anyone who tried to lead them out. Plato makes this an allegory of education and of philosophy's uneasy relation to politics, and it starts a long tradition that treats knowing as a kind of seeing: a “spectator theory” of knowledge.",
    key: [
      "Prisoners chained in a cave take shadows on the wall for reality. One is freed, climbs into the sunlight, and goes back down.",
      "It is an allegory about education: turning the whole soul from illusion toward truth.",
      "It founds the primacy of vision in philosophy: seeing is knowing, yet what we see is not to be believed.",
    ],
  },

  benjamin: {
    who: [
      "Born in Berlin in 1892 to a wealthy Jewish family.",
      "Philosopher and critic, friends with Adorno, Brecht and Arendt, but never found a permanent academic job.",
      "Fled Germany in 1933 and died in 1940 while escaping the Nazis.",
    ],
    work: "The Work of Art in the Age of Mechanical Reproduction (1935)",
    about: "Benjamin starts from Marx and asks how changes in production transform art, looking for concepts that are “completely useless for the purposes of Fascism.” Art has always been copied, but lithography, photography and film make reproduction new in kind: images can now keep pace with speech, and the eye looking into a lens takes over from the hand. What withers is the aura, the original's unique presence in time and space, which tied art to ritual and tradition. Reproduced art meets viewers wherever they are, and once it is no longer based on ritual, it comes to be based on politics.",
    key: [
      "Photography and film make art endlessly reproducible.",
      "Reproduction withers the “aura”: the artwork's unique presence in time and space.",
      "Freed from ritual, art comes to be based on politics. Fascism aestheticizes politics; the answer is to politicize art.",
    ],
    top: ["adorno", "brecht", "berger"],
  },

  debord: {
    who: [
      "Born in Paris in 1931; filmmaker, cultural critic and theorist.",
      "A founder of the Situationist International, part of the French avant-garde.",
      "His book inspired the Paris revolts of May 1968, in which he took part.",
    ],
    work: "The Society of the Spectacle (1967)",
    about: "Debord's book is written as 221 short numbered theses and opens with an epigraph from Feuerbach about an age that “prefers the sign to the thing signified, the copy to the original.” Like religion for Feuerbach, the spectacle is a world of illusion, alienation and separation, in which truth and illusion trade places. Drawing on Marx's commodity fetishism, Debord argues that the spectacle is not just images or mass media but a social relation among people mediated by images, where life is watched rather than lived. Its form echoes Marx's Theses on Feuerbach, and so does its point: not only to interpret the world but to change it.",
    key: [
      "In modern society, everything that was directly lived has moved away into representation: life appears as an accumulation of spectacles.",
      "It builds on Marx's commodity fetishism and Feuerbach's critique of religion: illusion becomes sacred.",
      "Written as numbered theses, modelled on Marx's Theses on Feuerbach.",
    ],
  },

  fanon: {
    who: [
      "Born in Martinique in 1925; influenced by Aimé Césaire and the négritude movement.",
      "Trained as a psychiatrist in France and pioneered group therapy.",
      "Joined the Algerian independence struggle; died of leukemia in 1961, aged 36.",
    ],
    work: "Black Skin, White Masks, ch. 5: The Fact of Blackness (1952)",
    about: "In “The Fact of Blackness,” Fanon recalls a white child crying “Mama, see the Negro! I'm frightened!” and describes how the gaze of others fixes him as an object among objects. He turns to Hegel's dialectic of recognition and shows that it assumes a symmetry between self and other that colonial racism denies: “the black man has no ontological resistance in the eyes of the white man.” Writing partly as autobiography and partly as poetry, he draws on existentialism, phenomenology and psychoanalysis while exposing the Eurocentrism of each. The chapter shows racism as something lived in the body and inflicted through seeing.",
    key: [
      "“Look, a Negro!”: the white gaze turns Fanon into an object among objects.",
      "Hegel's struggle for recognition assumes a symmetry that colonial racism denies.",
      "Draws on existentialism, phenomenology and psychoanalysis while exposing their Eurocentrism.",
    ],
  },

  foucault: {
    who: [
      "Born in France in 1926; studied at the École Normale and the Sorbonne.",
      "Taught at the Collège de France and wrote histories of madness, the prison and sexuality.",
      "Active in prison reform; died in Paris in 1984 of AIDS-related illness.",
    ],
    work: "Discipline and Punish: Panopticism (1975)",
    about: "“Panopticism” begins with the measures taken against plague in a seventeenth-century town, sealed off and inspected house by house, and then turns to Jeremy Bentham's design for the Panopticon: a ring of backlit cells around a central tower. Each inmate is fully visible to a supervisor he cannot see, so he never knows when he is being watched and comes to watch himself. Foucault calls this a reversal of the dungeon, which hid prisoners in the dark: now “visibility is a trap.” The Panopticon becomes a diagram of disciplinary power that spreads to schools, hospitals, factories and armies, making power automatic and constant.",
    key: [
      "Bentham's Panopticon: a central tower can see into every cell, but the prisoner never sees the watcher.",
      "“Visibility is a trap”: always possibly being seen, people learn to watch themselves.",
      "The prison becomes the model for schools, hospitals, factories and modern power.",
    ],
    top: ["sartre", "ranciere", "bentham"],
  },

  mulvey: {
    who: [
      "Born in England in 1941; feminist film theorist and filmmaker.",
      "Educated at Oxford; professor of film and media studies at the University of London.",
      "Best known for the theory of the “male gaze.”",
    ],
    work: "Visual Pleasure and Narrative Cinema (1975)",
    about: "Mulvey takes psychoanalysis “as a political weapon” to show how the unconscious of patriarchal society has shaped the form of classic Hollywood film. Cinema offers two pleasures: scopophilia, the pleasure of looking at others as objects, and identification, like the child recognizing itself in Lacan's mirror. In both, the active look belongs to the man, on screen and in the audience, while the woman is displayed as image, coded for “to-be-looked-at-ness.” Reading Hitchcock and Sternberg, Mulvey shows voyeurism and fetishism at work, and calls for destroying this pleasure to make room for a new language of desire.",
    key: [
      "Uses Freud and Lacan “as a political weapon” to show how patriarchy shapes film.",
      "Classic cinema makes men the bearers of the look and women the image: “to-be-looked-at-ness.”",
      "Calls for destroying that pleasure to make way for a new language of desire.",
    ],
  },

  scott: {
    who: [
      "Born in Brooklyn, New York, in 1941.",
      "Feminist historian of France who pioneered feminist methods in history.",
      "Founded the Pembroke Center at Brown; later at the Institute for Advanced Study.",
    ],
    work: "The Evidence of Experience (1991)",
    about: "Scott begins with Samuel Delany's memoir of a 1963 visit to a New York bathhouse, where seeing a room full of men made him realize that gay men existed as a whole population with a history. For Scott this shows the power of experience as evidence: what could be truer than someone's own account of what they lived through? But treating experience as self-evident takes identities for granted and leaves unexamined the categories that produce them, such as homosexual and heterosexual, man and woman, black and white. Historians should instead ask how experience is made, because “it is not individuals who have experience, but subjects who are constituted through experience.”",
    key: [
      "Opens with Samuel Delany's memory of seeing a bathhouse full of men in 1963.",
      "Treating experience as self-evident proof (“seeing is the origin of knowing”) hides how identities are made.",
      "“It is not individuals who have experience, but subjects who are constituted through experience.”",
    ],
  },

  sontag: {
    who: [
      "Born in New York City in 1933; essayist and novelist.",
      "Wrote “Notes on Camp” (1964) and On Photography (1977).",
      "A critic of U.S. militarism, from Vietnam to the “War on Terror.”",
    ],
    work: "Regarding the Torture of Others (2004)",
    about: "Sontag argues that the Iraq war will be remembered through the photographs of American soldiers torturing prisoners at Abu Ghraib. She tracks how officials avoided the word “torture” in favour of “abuse,” and how President Bush's apology worried more about America's image than about the victims. The pictures were taken by the soldiers themselves as souvenirs, like the lynching photographs of the 1880s to 1930s, and they circulate as messages to be shared rather than as evidence. “The photographs are us,” she concludes: not the work of a few bad apples, but of the policies and culture behind the occupation.",
    key: [
      "The photographs of torture at Abu Ghraib will define how the Iraq war is remembered.",
      "Officials avoided the word “torture”; the soldiers' photos were souvenirs, like lynching photographs.",
      "“The photographs are us”: they show the corruption of occupation, not a few bad apples.",
    ],
    top: ["benjamin", "sartre", "berger"],
  },

  adorno: {
    who: [
      "Born in Frankfurt in 1903; trained in music and studied with the composer Alban Berg.",
      "Friend of Benjamin and, with Max Horkheimer, a leader of the Frankfurt School.",
      "In exile in the U.S. under Hitler; returned to West Germany and died in 1969.",
    ],
    work: "On the Fetish-Character in Music (1938) and Perennial Fashion: Jazz (1953)",
    about: "Adorno asks what happens to listening when music becomes a commodity. Under the culture industry, music is valued for what sells rather than what it is: listeners follow stars, hits and famous instruments, and hear only hooks and familiar fragments instead of a whole composition. Liking a song becomes merely recognizing it, and music turns into background noise that fills the silence between people. In “Perennial Fashion,” he applies this to jazz, which sells itself as rebellious and spontaneous but repeats standard formulas, a judgment critics have challenged as Eurocentric and blind to jazz's Black roots.",
    key: [
      "Music becomes a commodity: we love stars and hits rather than the music itself.",
      "“Regressive listening”: we hear only hooks and familiar fragments, and mistake recognizing a song for enjoying it.",
      "Jazz sells rebellion and spontaneity but repeats standard formulas, a product of the culture industry.",
    ],
    top: ["benjamin", "horkheimer", "lukacs"],
  },

  ranciere: {
    who: [
      "Born in Algiers in 1940.",
      "Studied Marx with Louis Althusser, then broke with him publicly in 1974.",
      "Taught philosophy at the University of Paris 8 for decades.",
    ],
    work: "The Emancipated Spectator (2008)",
    about: "Rancière starts from a paradox: there is no theatre without spectators, yet from Plato onward watching has been condemned as passive and ignorant. Modern reformers tried to fix this in opposite ways: Brecht by making spectators critical through distance, Artaud by abolishing distance and pulling them into the action. Rancière argues that both share the same assumption, that the spectator must be rescued, just as a schoolmaster assumes a student cannot learn without being taught. Drawing on Joseph Jacotot's “ignorant schoolmaster,” he claims spectators are already active, observing, comparing and interpreting, and that emancipation starts from the equality of intelligence.",
    key: [
      "Rejects the idea that spectators are passive and need theatre to wake them up.",
      "Looking is already acting: spectators observe, compare and interpret.",
      "Emancipation begins when we stop opposing viewing to doing, and assume everyone's intelligence is equal.",
    ],
  },

  berger: {
    who: [
      "Born in London in 1926; a painter who became an art critic and novelist.",
      "Won the 1972 Booker Prize and gave half of it to the British Black Panthers.",
      "Lived in a village in the French Alps from 1962; died in 2017.",
    ],
    work: "Ways of Seeing (BBC, 1972), four episodes",
    about: "Ways of Seeing was a four-part BBC series, made with Mike Dibb, that challenged the way art history and television presented European painting. The first episode, built on Benjamin's essay, shows how the camera changes old paintings: reproduced, cropped, set to music or placed beside other images, they take on new meanings. The second looks at the female nude, where “men act and women appear,” and the third at oil painting as a celebration of property and ownership. The last turns to advertising, which borrows the language of oil painting to sell viewers envy of who they could become.",
    key: [
      "The camera changes how we see old paintings: reproduced, they take on new meanings.",
      "In the nude, “men act and women appear”: women watch themselves being looked at.",
      "Oil painting celebrated owning things; advertising now sells us envy of our future selves.",
    ],
  },
};

// For the figures who aren't authors: who they are and how the readings use them.
window.FIGURES = {
  marx: "Philosopher and economist whose critique of capitalism runs through the course. In Capital he describes the commodity fetish: social relations between people that appear as relations between things. Debord builds the spectacle on this idea, Adorno applies it to music, and Benjamin opens his essay with Marx.",
  hegel: "German philosopher of the dialectic. In his account of master and slave, self-consciousness needs recognition from another and wins it through struggle. Fanon shows how this breaks down under colonial racism, and Debord draws on Hegel through Marx and the Left Hegelians.",
  socrates: "Athenian philosopher who wrote nothing himself and was executed in 399 BCE. He was Plato's teacher and is the main speaker in Plato's dialogues, including the allegory of the cave. He is known for the “Socratic method” and the line “the unexamined life is not worth living.”",
  bentham: "English philosopher and legal reformer who designed the Panopticon, a prison in which a supervisor in a central tower can watch every cell without being seen. Foucault makes this design the diagram of modern disciplinary power.",
  thompson: "English historian whose The Making of the English Working Class (1963) told history from below, through workers' own experience. Scott uses his work as a main example of experience taken as evidence, and argues that his idea of class was coded male.",
  delany: "American science-fiction writer and critic. His memoir The Motion of Light in Water (1988) describes a 1963 visit to the St. Marks bathhouse in New York, the scene of seeing that opens Scott's essay.",
  freud: "Founder of psychoanalysis. His ideas of the unconscious, the drives, scopophilia (the pleasure in looking) and fetishism are the tools Mulvey turns into “a political weapon” against Hollywood cinema.",
  lukacs: "Hungarian Marxist philosopher whose History and Class Consciousness (1923) developed the idea of reification, a bridge from Marx's commodity fetish to Debord's spectacle. He argued publicly with Brecht, Adorno and Sartre about realism and Marxism.",
  spivak: "Literary theorist and translator, known for the essay “Can the Subaltern Speak?” Scott draws on her account of how subjects and their experience are produced by discourse.",
  sartre: "French existentialist philosopher and writer. His account of being looked at by others, and his essay “Black Orpheus” on négritude, are what Fanon answers in “The Fact of Blackness.” He later wrote the preface to Fanon's The Wretched of the Earth.",
  hitchcock: "English film director. Mulvey uses Vertigo, Marnie and Rear Window to show voyeurism driving the plot, as the male hero investigates and controls the woman he watches.",
  feuerbach: "German philosopher whose critique of religion argued that people project their own human essence onto God. Debord's book opens with his line about an age that prefers the copy to the original, and Marx's Theses on Feuerbach answered him.",
  cesaire: "Martinican poet and politician, a founder of the négritude movement. He taught at Fanon's school in Martinique, and his poetry and politics shaped Fanon's early thinking.",
  sternberg: "Austrian-American film director, best known for his films with Marlene Dietrich. Mulvey reads them as fetishistic scopophilia, where the woman's image is offered directly to the audience as a perfect object.",
  valery: "French poet and essayist. Benjamin's essay opens with Valéry's prediction that images and sounds will come into our homes like water, gas or electricity, at the turn of a hand.",
  brecht: "German playwright and poet who created epic theatre. He kept audiences at a critical distance, so they would think instead of losing themselves in the play. Rancière names him as one of the reformers who tried to activate the spectator.",
  horkheimer: "German philosopher who directed the Institute for Social Research, the Frankfurt School, from 1930. With Adorno he wrote Dialectic of Enlightenment, which named the “culture industry.”",
  lacan: "French psychoanalyst who reread Freud through language. His “mirror stage,” in which the infant joyfully identifies with its own reflected image, is a key source for Mulvey's account of identification in cinema.",
  artaud: "French poet, actor and theorist of the “theatre of cruelty,” which aimed to overwhelm the audience and abolish the distance between stage and spectator. Rancière sets him against Brecht.",
  jacotot: "French teacher who, in exile in Belgium in the early nineteenth century, taught Flemish-speaking students French without knowing their language. Rancière's “ignorant schoolmaster,” he stands for the equality of intelligence.",
};

// One line for each personal connection, shown in the profiles (keyed "a|b", either order).
window.LINK_SHORT = {
  "benjamin|adorno": "Close friends; their letters (1928–40) argue over the “Work of Art” essay.",
  "benjamin|brecht": "Close friends; Benjamin stayed at Brecht's house in Denmark while in exile.",
  "benjamin|horkheimer": "Horkheimer's institute paid Benjamin a stipend and published his essays.",
  "adorno|horkheimer": "Co-wrote Dialectic of Enlightenment in exile in California.",
  "adorno|lukacs": "Quarrelled in print over realism in art, 1958–62.",
  "adorno|brecht": "Fellow exiles in Los Angeles; joined the same 1942 seminar.",
  "horkheimer|brecht": "Fellow exiles in Los Angeles; joined the same 1942 seminar.",
  "brecht|lukacs": "Argued over realism and modernism in the 1937–38 “Expressionism debate.”",
  "fanon|cesaire": "Césaire taught or mentored Fanon at his school in Martinique.",
  "fanon|sartre": "Met in Rome in 1961; Sartre wrote the preface to Fanon's last book.",
  "foucault|sartre": "Marched together against racism in Paris in 1971.",
  "foucault|lacan": "Attended each other's seminar and lecture in Paris.",
  "foucault|ranciere": "Rancière interviewed Foucault in 1977.",
  "sontag|artaud": "Sontag edited and introduced Artaud's selected writings (1976).",
  "sontag|benjamin": "Sontag wrote the essay “Under the Sign of Saturn” about Benjamin (1978).",
  "sontag|sartre": "Met in Paris in 1958, when Sontag was 25.",
  "lacan|artaud": "Lacan was Artaud's doctor at a Paris hospital, 1938–39.",
  "lacan|freud": "Lacan sent Freud his thesis; Freud replied with a postcard.",
  "marx|feuerbach": "Marx wrote to Feuerbach in 1844 praising his work.",
  "feuerbach|hegel": "Feuerbach studied with Hegel in Berlin.",
  "plato|socrates": "Socrates was Plato's teacher and the main speaker in his dialogues.",
  "ranciere|jacotot": "Rancière's The Ignorant Schoolmaster (1987) retells Jacotot's story.",
  "sartre|lukacs": "Argued in print over Marxism and existentialism, from 1949.",
  "scott|thompson": "Scott called Thompson's idea of class male; he rejected the criticism.",
  "scott|delany": "Scott's essay opens with Delany's memoir.",
  "mulvey|hitchcock": "Mulvey uses Hitchcock's films as her examples of voyeurism.",
  "mulvey|sternberg": "Mulvey reads Sternberg's films with Marlene Dietrich as fetishism.",
  "foucault|bentham": "Foucault made Bentham's Panopticon his model of modern power.",
  "berger|sontag": "Talked together on British TV in 1983 about storytelling.",
  "berger|benjamin": "The first episode of Ways of Seeing is built on Benjamin's essay.",
};
