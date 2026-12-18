/*
 * Champion Stories: site content you are likely to edit.
 * Everything here is plain data. No other file needs to change to update it.
 */
window.SITE = {
  // Where the "Nominate a champion" form sends its email.
  contactEmail: "avantikam09@gmail.com",

  // The project's own pages.
  instagram: {
    handle: "thechampionstories",
    url: "https://www.instagram.com/thechampionstories/"
  },
  youtube: {
    url: "https://www.youtube.com/@TheChampionStories-j5t"
  },
  // Avantika's personal page (shown in the footer).
  founderInstagram: {
    handle: "meattleavantika",
    url: "https://www.instagram.com/meattleavantika/"
  },

  // The films. `id` is the YouTube video ID (the part after ?v= in the link).
  // The thumbnail must be saved as assets/films/<id>.webp (960x540).
  // `featured` puts a film in the large slot at the top of the home page.
  films: [
    { id: "SSf7ZhslfzQ", title: "Calm in Life, Chaos in Ring", athlete: "Jasmine Lamboria", mins: 11, featured: true },
    { id: "WeEbdkEb0eI", title: "The Rise of Preeti Pawar", athlete: "Preeti Pawar", mins: 7 },
    { id: "aYf7koOGVIY", title: "From Bhiwani to the World Stage", athlete: "Nitu Ghanghas", mins: 8 },
    { id: "eFwK8DRasn8", title: "Queen of the Ring", athlete: "Saweety Boora", mins: 7 },
    { id: "14bg1mAJSmI", title: "The Rise of Parveen Hooda", athlete: "Parveen Hooda", mins: 9 },
    { id: "CZ7sKALKeLI", title: "The Rise of Minakshi Hooda", athlete: "Minakshi Hooda", mins: 9 },
    { id: "GGRO3mHb5To", title: "Married. Returned. Broke the national record", athlete: "Pooja Rani Bohra", mins: 11 },
    { id: "y1fdFn7i8mI", title: "The Weight of Legacy", athlete: "Nupur Sheoran", mins: 10 },
    { id: "jxv7Zk34LI4", title: "From Coorg to the World Stage", athlete: "Thekkada Bhavani", mins: 9 },
    { id: "pyX8eEaiRuA", title: "3,600 km in 8 days", athlete: "", mins: 10 }
  ],

  // Sports offered in the "Nominate a champion" form.
  sports: [
    "Hockey", "Football", "Boxing", "Wrestling", "Athletics", "Archery",
    "Badminton", "Shooting", "Weightlifting", "Swimming", "Another sport"
  ],

  // Photographs, shown on the Photography page (all of them) and as a teaser
  // on the home page (those marked featured). Each needs two files in
  // assets/img/: NAME.webp (full size) and NAME-t.webp (thumbnail), both
  // already watermarked. cat: cinema | moments | portraits | family
  gallery: [
    { cat: "cinema",    file: "film-stills-1",     w: 1600, h: 1130, featured: true,  alt: "Film stills: portraits and a group shot on a beach" },
    { cat: "moments",   file: "prewedding-forest", w: 1600, h: 1067, featured: true,  alt: "A couple kissing in a sunlit forest" },
    { cat: "portraits", file: "blur-portrait",     w: 1075, h: 1600, featured: true,  alt: "A woman's face glowing through warm, blurred orange light" },
    { cat: "cinema",    file: "film-stills-2",     w: 1600, h: 1130, alt: "Black and white film stills of an embracing couple" },
    { cat: "moments",   file: "bride-glow",        w: 1600, h: 1067, featured: true,  alt: "A bride in red smiling down, lit by warm candlelight" },
    { cat: "family",    file: "maternity",         w: 1067, h: 1600, featured: true,  alt: "Silhouette of a pregnant belly against a black background" },
    { cat: "cinema",    file: "film-portrait-bw",  w: 1600, h: 1063, featured: true,  alt: "Black and white portrait of a woman in an embroidered veil" },
    { cat: "moments",   file: "confetti",          w: 1600, h: 1067, featured: true,  alt: "A couple laughing as confetti falls around them" },
    { cat: "portraits", file: "joy-jump",          w: 1600, h: 1066, featured: true,  alt: "Two friends leaping with joy against a bright blue sky" },
    { cat: "moments",   file: "ritual",            w: 1600, h: 1050, alt: "Hands pouring water from a brass vessel during a ritual" },
    { cat: "cinema",    file: "film-still-blue",   w: 1600, h: 1063, alt: "A woman in a blue veil seated before musicians in a blue hall" },
    { cat: "moments",   file: "beach-lift",        w: 1600, h: 1067, alt: "A man lifting his partner at the edge of the sea" },
    { cat: "portraits", file: "stairs-gown",       w: 1067, h: 1600, alt: "A woman in a white gown on a wooden staircase" },
    { cat: "moments",   file: "mehndi-bw",         w: 1082, h: 1600, alt: "Black and white close-up of henna-decorated hands" },
    { cat: "family",    file: "baby-shoes",        w: 1600, h: 1067, alt: "Two pairs of adult shoes beside a tiny pair of baby shoes" },
    { cat: "moments",   file: "bride-orange",      w: 1600, h: 1067, alt: "A bride in orange against a white wall" },
    { cat: "moments",   file: "ruins-couple",      w: 640,  h: 427,  alt: "A bride and groom beside an old stone arch" }
  ]
};
