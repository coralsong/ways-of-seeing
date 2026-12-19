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
    about: "In Book VII of the Republic, Socrates describes prisoners who have been chained in a cave since childhood. All they can see are shadows on the wall, cast by objects carried in front of a fire. When one prisoner is freed and dragged up into the sunlight, he's blinded at first. Slowly he learns to see things as they really are, and finally the sun itself. If he goes back down, the others laugh at him, and they would kill anyone who tried to lead them out. Plato uses the story to talk about education and about philosophy's uneasy place in politics. It also starts a long tradition of treating knowing as a kind of seeing, sometimes called a “spectator theory” of knowledge.",
    key: [
      "Prisoners chained in a cave think the shadows on the wall are real. One gets free, climbs into the sunlight, and comes back down.",
      "It's a story about education: turning the whole person away from illusion and toward the truth.",
      "It puts vision at the center of philosophy. Seeing is knowing, but you can't trust what you see.",
    ],
  },

  benjamin: {
    who: [
      "Born in Berlin in 1892 to a wealthy Jewish family.",
      "Philosopher and critic, friends with Adorno, Brecht and Arendt, but never found a permanent academic job.",
      "Fled Germany in 1933 and died in 1940 while escaping the Nazis.",
    ],
    work: "The Work of Art in the Age of Mechanical Reproduction (1935)",
    about: "Benjamin starts from Marx and asks how changes in the way things are made change art. He wants ideas that would be “completely useless for the purposes of Fascism.” Art has always been copied, but lithography, photography and film make copying something new. Images can now keep up with speech, and the eye looking through a lens takes over from the hand. What fades is the aura, the original's one-of-a-kind presence in a particular time and place, which tied art to ritual and tradition. Copies reach people wherever they are, and once art is no longer rooted in ritual, it becomes rooted in politics.",
    key: [
      "Photography and film make it possible to copy art endlessly.",
      "Copying wears away the “aura,” the artwork's unique presence in time and space.",
      "Once art is cut loose from ritual, it becomes political. Fascism turns politics into an aesthetic show, and Benjamin's answer is to make art political.",
    ],
    top: ["adorno", "brecht", "berger"],
  },

  debord: {
    who: [
      "Born in Paris in 1931. A filmmaker, cultural critic and theorist.",
      "A founder of the Situationist International, part of the French avant-garde.",
      "His book inspired the Paris revolts of May 1968, in which he took part.",
    ],
    work: "The Society of the Spectacle (1967)",
    about: "Debord wrote the book as 221 short numbered theses. It opens with a quote from Feuerbach about an age that “prefers the sign to the thing signified, the copy to the original.” Feuerbach was talking about religion, and Debord sees the spectacle the same way: a world of illusion and separation, where truth and illusion swap places. Building on Marx's idea of the commodity fetish, he argues that the spectacle isn't just images or mass media. It's a relationship between people that runs through images, so life gets watched instead of lived. The numbered form copies Marx's Theses on Feuerbach, and so does the goal, which is to change the world, not just explain it.",
    key: [
      "In modern society, everything that used to be lived directly has turned into representation. Life shows up as a pile of spectacles.",
      "It builds on Marx's commodity fetish and Feuerbach's critique of religion. Illusion becomes sacred.",
      "It's written as numbered theses, modeled on Marx's Theses on Feuerbach.",
    ],
  },

  fanon: {
    who: [
      "Born in Martinique in 1925 and shaped by Aimé Césaire and the négritude movement.",
      "Trained as a psychiatrist in France and pioneered group therapy.",
      "Joined the fight for Algerian independence and died of leukemia in 1961, at 36.",
    ],
    work: "Black Skin, White Masks, ch. 5: The Fact of Blackness (1952)",
    about: "In “The Fact of Blackness,” Fanon remembers a white child crying “Mama, see the Negro! I'm frightened!” He describes how other people's gaze pins him down as an object among objects. He turns to Hegel's idea that people become themselves through being recognized by others, and points out that it assumes both sides are equal, which colonial racism never allows. In his words, “the black man has no ontological resistance in the eyes of the white man.” The chapter is part memoir and part poetry. Fanon uses existentialism, phenomenology and psychoanalysis while showing how Eurocentric each of them is. What comes through is racism as something lived in the body, and something done to you by being looked at.",
    key: [
      "“Look, a Negro!” The white gaze turns Fanon into an object among objects.",
      "Hegel's struggle for recognition assumes both sides are equal. Colonial racism makes that impossible.",
      "He uses existentialism, phenomenology and psychoanalysis, and shows where each one is Eurocentric.",
    ],
  },

  foucault: {
    who: [
      "Born in France in 1926 and studied at the École Normale and the Sorbonne.",
      "Taught at the Collège de France and wrote histories of madness, the prison and sexuality.",
      "Worked for prison reform and died in Paris in 1984 of an AIDS-related illness.",
    ],
    work: "Discipline and Punish: Panopticism (1975)",
    about: "“Panopticism” starts with how a seventeenth-century town dealt with the plague: it was sealed off and inspected house by house. Then Foucault turns to Jeremy Bentham's design for the Panopticon, a ring of backlit cells around a central tower. Each prisoner is completely visible to a guard he can't see, so he never knows when he's being watched and starts watching himself. Foucault calls this the reverse of the old dungeon, which hid prisoners in the dark. Now “visibility is a trap.” The Panopticon becomes a model for a kind of power that spreads to schools, hospitals, factories and armies, and it runs on its own, all the time.",
    key: [
      "Bentham's Panopticon: a guard in a central tower can see into every cell, but the prisoners never see the guard.",
      "“Visibility is a trap.” Since they could be watched at any moment, people learn to watch themselves.",
      "The prison becomes the model for schools, hospitals, factories and modern power in general.",
    ],
    top: ["sartre", "ranciere", "bentham"],
  },

  mulvey: {
    who: [
      "Born in England in 1941. A feminist film theorist and filmmaker.",
      "Studied at Oxford and became a professor of film and media at the University of London.",
      "Best known for the theory of the “male gaze.”",
    ],
    work: "Visual Pleasure and Narrative Cinema (1975)",
    about: "Mulvey uses psychoanalysis “as a political weapon” to show how the unconscious of a patriarchal society has shaped classic Hollywood film. She says cinema offers two pleasures. One is scopophilia, the pleasure of looking at other people as objects. The other is identification, like a child recognizing itself in the mirror, an idea she takes from Lacan. In both, the man does the looking, on screen and in the audience, while the woman is put on display, made for “to-be-looked-at-ness.” Using films by Hitchcock and Sternberg, Mulvey shows voyeurism and fetishism at work. She calls for breaking down this pleasure to make room for a new language of desire.",
    key: [
      "She uses Freud and Lacan “as a political weapon” to show how patriarchy shapes film.",
      "In classic cinema, men do the looking and women are the image: “to-be-looked-at-ness.”",
      "She calls for destroying that pleasure to make room for a new language of desire.",
    ],
  },

  scott: {
    who: [
      "Born in Brooklyn, New York, in 1941.",
      "Feminist historian of France who pioneered feminist methods in history.",
      "Founded the Pembroke Center at Brown, then moved to the Institute for Advanced Study.",
    ],
    work: "The Evidence of Experience (1991)",
    about: "Scott opens with Samuel Delany's memoir of a 1963 visit to a New York bathhouse. Seeing a room full of men made him realize that gay men weren't scattered individuals but a whole population with a history. For Scott, this shows why experience feels like such strong evidence. What could be truer than someone's own account of what they lived through? The problem is that treating experience as obvious proof takes identities for granted. It never asks where categories like gay and straight, man and woman, or black and white come from. Scott thinks historians should ask how experience gets made, because “it is not individuals who have experience, but subjects who are constituted through experience.”",
    key: [
      "It opens with Samuel Delany's memory of seeing a bathhouse full of men in 1963.",
      "Treating experience as proof (“seeing is the origin of knowing”) hides how identities get made.",
      "“It is not individuals who have experience, but subjects who are constituted through experience.”",
    ],
  },

  sontag: {
    who: [
      "Born in New York City in 1933. An essayist and novelist.",
      "Wrote “Notes on Camp” (1964) and On Photography (1977).",
      "A critic of U.S. militarism, from Vietnam to the “War on Terror.”",
    ],
    work: "Regarding the Torture of Others (2004)",
    about: "Sontag argues that the Iraq war will be remembered through the photos of American soldiers torturing prisoners at Abu Ghraib. She notes that officials avoided the word “torture” and said “abuse” instead, and that President Bush's apology seemed more worried about America's image than about the victims. The soldiers took the pictures themselves, as souvenirs, much like the lynching photographs taken in the U.S. from the 1880s to the 1930s. The photos get passed around like messages to share, not treated as evidence. “The photographs are us,” she concludes. They aren't the work of a few bad apples but of the policies and culture behind the occupation.",
    key: [
      "The photos of torture at Abu Ghraib will shape how the Iraq war is remembered.",
      "Officials avoided saying “torture.” The soldiers took the photos as souvenirs, like lynching photographs.",
      "“The photographs are us.” They show what the occupation itself did, not just a few bad apples.",
    ],
    top: ["benjamin", "sartre", "berger"],
  },

  adorno: {
    who: [
      "Born in Frankfurt in 1903 and trained in music, studying with the composer Alban Berg.",
      "Friend of Benjamin and, with Max Horkheimer, a leader of the Frankfurt School.",
      "Lived in exile in the U.S. under Hitler, then returned to West Germany and died in 1969.",
    ],
    work: "On the Fetish-Character in Music (1938) and Perennial Fashion: Jazz (1953)",
    about: "Adorno asks what happens to listening once music becomes something to sell. In the culture industry, music is valued for what sells, not for what it is. People follow stars, hits and famous instruments, and they hear only the hooks and familiar bits instead of the whole piece. Liking a song turns into just recognizing it, and music becomes background noise that fills the silence between people. In “Perennial Fashion,” he says the same about jazz: it sells itself as rebellious and spontaneous but keeps repeating the same formulas. Critics have pushed back on that view as Eurocentric and blind to jazz's Black roots.",
    key: [
      "Music becomes a product. People love the stars and the hits rather than the music itself.",
      "“Regressive listening”: we only hear hooks and familiar bits, and we mistake recognizing a song for enjoying it.",
      "Jazz sells rebellion and spontaneity, but it repeats the same formulas. It's another product of the culture industry.",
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
    about: "Rancière starts with a paradox. There's no theatre without an audience, yet ever since Plato, watching has been dismissed as passive and ignorant. Modern reformers tried to fix this in opposite ways. Brecht wanted the audience to think critically, so he kept them at a distance. Artaud wanted to get rid of the distance and pull them into the action. Rancière says both make the same assumption, that the spectator needs rescuing, the way a teacher assumes a student can't learn without being taught. He draws on Joseph Jacotot, the “ignorant schoolmaster,” to argue that spectators are already active. They watch, compare and interpret, and freeing them starts from the idea that everyone is equally intelligent.",
    key: [
      "He rejects the idea that spectators are passive and need theatre to wake them up.",
      "Looking is already a kind of acting. Spectators observe, compare and interpret.",
      "Freedom begins when we stop treating watching and doing as opposites, and assume everyone is equally intelligent.",
    ],
  },

  berger: {
    who: [
      "Born in London in 1926. A painter who became an art critic and novelist.",
      "Won the 1972 Booker Prize and gave half of it to the British Black Panthers.",
      "Lived in a village in the French Alps from 1962 until his death in 2017.",
    ],
    work: "Ways of Seeing (BBC, 1972), four episodes",
    about: "Ways of Seeing was a four-part BBC series, made with Mike Dibb, that pushed back on how art history and television presented European painting. The first episode builds on Benjamin's essay and shows how the camera changes old paintings. Once they're reproduced, cropped, set to music or put next to other images, they take on new meanings. The second episode looks at the female nude, where “men act and women appear.” The third looks at oil painting as a way of showing off property. The last one turns to advertising, which borrows the language of oil painting to sell viewers envy of who they could become.",
    key: [
      "The camera changes how we see old paintings. Once reproduced, they take on new meanings.",
      "In the nude, “men act and women appear.” Women learn to watch themselves being looked at.",
      "Oil painting celebrated owning things. Advertising now sells us envy of the people we could become.",
    ],
  },
};

// For the figures who aren't authors: who they are and how the readings use them.
window.FIGURES = {
  marx: "Philosopher and economist whose critique of capitalism runs through the whole course. In Capital he describes the commodity fetish, where relationships between people show up as relationships between things. Debord builds the spectacle on this idea, Adorno applies it to music, and Benjamin opens his essay with Marx.",
  hegel: "German philosopher known for the dialectic. In his story of the master and the slave, a person needs to be recognized by someone else to become self-aware, and wins that recognition through struggle. Fanon shows how this falls apart under colonial racism. Debord picks up Hegel by way of Marx and the Left Hegelians.",
  socrates: "Athenian philosopher who wrote nothing himself and was executed in 399 BCE. He was Plato's teacher and is the main speaker in Plato's dialogues, including the allegory of the cave. He is known for the “Socratic method” and the line “the unexamined life is not worth living.”",
  bentham: "English philosopher and legal reformer who designed the Panopticon, a prison where a guard in a central tower can watch every cell without being seen. Foucault turns this design into his model of modern power.",
  thompson: "English historian whose The Making of the English Working Class (1963) told history from below, through workers' own experience. Scott uses it as her main example of experience treated as evidence, and argues that his idea of class quietly assumed a male worker.",
  delany: "American science-fiction writer and critic. His memoir The Motion of Light in Water (1988) describes a 1963 visit to the St. Marks bathhouse in New York, the scene of seeing that opens Scott's essay.",
  freud: "Founder of psychoanalysis. Mulvey takes his ideas about the unconscious, the drives, scopophilia (pleasure in looking) and fetishism, and turns them into “a political weapon” against Hollywood film.",
  lukacs: "Hungarian Marxist philosopher. His History and Class Consciousness (1923) developed the idea of reification, which links Marx's commodity fetish to Debord's spectacle. He argued publicly with Brecht, Adorno and Sartre about realism and Marxism.",
  spivak: "Literary theorist and translator, known for the essay “Can the Subaltern Speak?” Scott draws on her account of how subjects and their experience are produced by discourse.",
  sartre: "French existentialist philosopher and writer. His account of being looked at by others, and his essay “Black Orpheus” on négritude, are what Fanon answers in “The Fact of Blackness.” He later wrote the preface to Fanon's The Wretched of the Earth.",
  hitchcock: "English film director. Mulvey uses Vertigo, Marnie and Rear Window to show voyeurism driving the plot, as the male hero investigates and controls the woman he watches.",
  feuerbach: "German philosopher whose critique of religion argued that people project their own human essence onto God. Debord's book opens with his line about an age that prefers the copy to the original, and Marx's Theses on Feuerbach answered him.",
  cesaire: "Martinican poet and politician, a founder of the négritude movement. He taught at Fanon's school in Martinique, and his poetry and politics shaped Fanon's early thinking.",
  sternberg: "Austrian-American film director, best known for his films with Marlene Dietrich. Mulvey says these films turn Dietrich into a fetish, offering her image straight to the audience as a perfect object.",
  valery: "French poet and essayist. Benjamin's essay opens with Valéry's prediction that images and sounds will come into our homes like water, gas or electricity, at the turn of a hand.",
  brecht: "German playwright and poet who created epic theatre. He kept audiences at a distance so they would think critically instead of getting lost in the play. Rancière names him as one of the reformers who tried to wake up the spectator.",
  horkheimer: "German philosopher who directed the Institute for Social Research, the Frankfurt School, from 1930. With Adorno he wrote Dialectic of Enlightenment, which named the “culture industry.”",
  lacan: "French psychoanalyst who reread Freud through language. In his “mirror stage,” a baby happily identifies with its own reflection. Mulvey uses this to explain how audiences identify with the characters on screen.",
  artaud: "French poet, actor and theorist of the “theatre of cruelty,” which tried to overwhelm the audience and erase the distance between stage and seats. Rancière sets him against Brecht.",
  jacotot: "French teacher who, while in exile in Belgium in the early 1800s, taught Flemish-speaking students French without speaking their language. He's Rancière's “ignorant schoolmaster,” a symbol of the idea that everyone is equally intelligent.",
};

// One line for each personal connection, shown in the profiles (keyed "a|b", either order).
window.LINK_SHORT = {
  "benjamin|adorno": "Close friends. Their letters (1928–40) argue over the “Work of Art” essay.",
  "benjamin|brecht": "Close friends. Benjamin stayed at Brecht's house in Denmark while in exile.",
  "benjamin|horkheimer": "Horkheimer's institute paid Benjamin a stipend and published his essays.",
  "adorno|horkheimer": "Co-wrote Dialectic of Enlightenment in exile in California.",
  "adorno|lukacs": "Quarrelled in print over realism in art, 1958–62.",
  "adorno|brecht": "Fellow exiles in Los Angeles. Joined the same 1942 seminar.",
  "horkheimer|brecht": "Fellow exiles in Los Angeles. Joined the same 1942 seminar.",
  "brecht|lukacs": "Argued over realism and modernism in the 1937–38 “Expressionism debate.”",
  "fanon|cesaire": "Césaire taught or mentored Fanon at his school in Martinique.",
  "fanon|sartre": "Met in Rome in 1961. Sartre wrote the preface to Fanon's last book.",
  "foucault|sartre": "Marched together against racism in Paris in 1971.",
  "foucault|lacan": "Attended each other's seminar and lecture in Paris.",
  "foucault|ranciere": "Rancière interviewed Foucault in 1977.",
  "sontag|artaud": "Sontag edited and introduced Artaud's selected writings (1976).",
  "sontag|benjamin": "Sontag wrote the essay “Under the Sign of Saturn” about Benjamin (1978).",
  "sontag|sartre": "Met in Paris in 1958, when Sontag was 25.",
  "lacan|artaud": "Lacan was Artaud's doctor at a Paris hospital, 1938–39.",
  "lacan|freud": "Lacan sent Freud his thesis, and Freud replied with a postcard.",
  "marx|feuerbach": "Marx wrote to Feuerbach in 1844 praising his work.",
  "feuerbach|hegel": "Feuerbach studied with Hegel in Berlin.",
  "plato|socrates": "Socrates was Plato's teacher and the main speaker in his dialogues.",
  "ranciere|jacotot": "Rancière's The Ignorant Schoolmaster (1987) retells Jacotot's story.",
  "sartre|lukacs": "Argued in print over Marxism and existentialism, from 1949.",
  "scott|thompson": "Scott called Thompson's idea of class male. He rejected the criticism.",
  "scott|delany": "Scott's essay opens with Delany's memoir.",
  "mulvey|hitchcock": "Mulvey uses Hitchcock's films as her examples of voyeurism.",
  "mulvey|sternberg": "Mulvey reads Sternberg's films with Marlene Dietrich as fetishism.",
  "foucault|bentham": "Foucault made Bentham's Panopticon his model of modern power.",
  "berger|sontag": "Talked together on British TV in 1983 about storytelling.",
  "berger|benjamin": "The first episode of Ways of Seeing is built on Benjamin's essay.",
};
