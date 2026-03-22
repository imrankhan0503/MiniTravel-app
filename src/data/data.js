export const homeData = {
  title: "Explore Sweden",
  description: "Discover beautiful cities, stunning northern lights, historic islands and amazing landscapes. Plan your adventure today!",
  highlights: [
    "14 islands in Stockholm",
    "Northern Lights in Kiruna",
    "Historic Visby in Gotland",
    "Beaches and scenic coastal towns"
  ],
  buttons: [
    { text: "View Places", page: "places" },
    { text: "Open Gallery", page: "gallery" }
  ]
};

export const placesData = [
  {
    city: "Stockholm",
    images: [
      { id: 1, image: "stockholm1.jpg", text: "Beautiful old town Gamla Stan", detail: "Old town with colorful buildings and cafes."  },
      { id: 2, image: "stockholm2.jpg", text: "City skyline and harbor", detail: "Old town with colorful buildings and cafes."  },
      { id: 3, image: "stockholm3.jpg", text: "Archipelago views", detail: "Famous ship museum in Stockholm." },
    ],
  },
  {
    city: "Kiruna",
    images: [
      { id: 4, image: "kiruna.jpg", text: "Northern lights view", detail: "Thousands of beautiful islands." },
      { id: 5, image: "kiruna2.jpg", text: "Snowy landscape", detail: "World famous ice hotel" },
      { id: 6, image: "kiruna3.jpg", text: "Winter adventure",  },
    ],
  },
  {
    city: "Gotland",
    images: [
      { id: 7, image: "gotland.jpg", text: "Medieval town Visby", detail: "Beautiful Waterly"},
      { id: 8, image: "gotland2.jpg", text: "Coastal cliffs", detail: "Famous limestone cliffs with stunning sea views."},
      { id: 9, image: "gotland3.jpg", text: "Beach views", detail: "Relaxing sandy beaches with clear blue water." },
    ],
  },
];


export const galleryData = [
  // STOCKHOLM
  { id: 1, name: "Stockholm Skyline", image: "galary1.jpg" },
  { id: 4, name: "Stockholm Harbor", image: "galary2.jpg" },
  { id: 7, name: "Stockholm Archipelago", image: "galary3.jpg" },

  // KIRUNA
  { id: 2, name: "Northern Lights in Kiruna", image: "galary4.jpg" },
  { id: 5, name: "Kiruna Snow", image: "galary5.jpg" },
  { id: 8, name: "Kiruna Aurora", image: "galary6.jpg" },

  // GOTLAND
  { id: 3, name: "Gotland Coast", image: "galary7.jpg" },
  { id: 6, name: "Gotland Beach", image: "gotland.jpg" },
];






