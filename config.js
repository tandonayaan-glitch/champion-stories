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

  // The films (press coverage in Dec 2025 counted eight). For each one fill in
  // `title`, `athlete` and `url` (the film's own YouTube or Instagram link).
  // With no `url` the card links to the YouTube channel. Add `embed` (e.g.
  // "https://www.youtube.com/embed/VIDEO_ID") to play it on the site itself.
  // Add or remove entries freely; the reel adapts.
  films: [
    { title: "The Rise of Parveen Hooda", athlete: "Parveen Hooda", sport: "Boxing", url: "", embed: "" },
    { title: "", athlete: "", sport: "Boxing", url: "", embed: "" },
    { title: "", athlete: "", sport: "Boxing", url: "", embed: "" },
    { title: "", athlete: "", sport: "Boxing", url: "", embed: "" },
    { title: "", athlete: "", sport: "Boxing", url: "", embed: "" },
    { title: "", athlete: "", sport: "Boxing", url: "", embed: "" },
    { title: "", athlete: "", sport: "Boxing", url: "", embed: "" },
    { title: "", athlete: "", sport: "Boxing", url: "", embed: "" }
  ],

  // Sports offered in the "Nominate a champion" form.
  sports: [
    "Hockey", "Football", "Boxing", "Wrestling", "Athletics", "Archery",
    "Badminton", "Shooting", "Weightlifting", "Swimming", "Another sport"
  ],

  // Photographs. cat: cinema | moments | portraits | family
  gallery: [
    { cat: "cinema",   file: "film-stills-1",     w: 1800, h: 1271, alt: "Film stills: portraits and a group shot on a beach" },
    { cat: "moments",  file: "prewedding-forest", w: 1800, h: 1200, alt: "A couple kissing in a sunlit forest" },
    { cat: "portraits",file: "blur-portrait",     w: 1210, h: 1800, alt: "A woman's face glowing through warm, blurred orange light" },
    { cat: "cinema",   file: "film-stills-2",     w: 1800, h: 1271, alt: "Black and white film stills of an embracing couple" },
    { cat: "moments",  file: "bride-glow",        w: 1800, h: 1200, alt: "A bride in red smiling down, lit by warm candlelight" },
    { cat: "family",   file: "maternity",         w: 1200, h: 1800, alt: "Silhouette of a pregnant belly against a black background" },
    { cat: "cinema",   file: "film-portrait-bw",  w: 1800, h: 1196, alt: "Black and white portrait of a woman in an embroidered veil" },
    { cat: "moments",  file: "confetti",          w: 1800, h: 1200, alt: "A couple laughing as confetti falls around them" },
    { cat: "portraits",file: "joy-jump",          w: 1800, h: 1199, alt: "Two friends leaping with joy against a bright blue sky" },
    { cat: "moments",  file: "ritual",            w: 1800, h: 1181, alt: "Hands pouring water from a brass vessel during a ritual" },
    { cat: "cinema",   file: "film-still-blue",   w: 1800, h: 1196, alt: "A woman in a blue veil seated before musicians in a blue hall" },
    { cat: "moments",  file: "beach-lift",        w: 1800, h: 1200, alt: "A man lifting his partner at the edge of the sea" },
    { cat: "portraits",file: "stairs-gown",       w: 1200, h: 1800, alt: "A woman in a white gown on a wooden staircase" },
    { cat: "moments",  file: "mehndi-bw",         w: 1217, h: 1800, alt: "Black and white close-up of henna-decorated hands" },
    { cat: "family",   file: "baby-shoes",        w: 1800, h: 1200, alt: "Two pairs of adult shoes beside a tiny pair of baby shoes" },
    { cat: "moments",  file: "bride-orange",      w: 1800, h: 1200, alt: "A bride in orange against a white wall" }
  ]
};
