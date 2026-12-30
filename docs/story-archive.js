const storyArchive = [
  {
    "id": "street",
    "title": [
      "The street gets detail",
      "Gaden får detaljer"
    ],
    "description": [
      "The early canal view after the first camera-style finish.",
      "Et tidligt forsøg med udsigten langs kanalen, hvor lys og farver er justeret."
    ],
    "slots": [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17"
    ]
  },
  {
    "id": "clouds",
    "title": [
      "Before the sky and sail changes",
      "Før ændringerne af skyer og sejl"
    ],
    "description": [
      "The day kept for comparison before the clouds and stowed sails were changed.",
      "Billeder fra hele døgnet, før skyerne og de sammenrullede sejl blev lavet om."
    ],
    "slots": [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17"
    ]
  },
  {
    "id": "sails",
    "title": [
      "New clouds and lighter sails",
      "Nye skyer og lysere sejl"
    ],
    "description": [
      "The next build replaces two skies and makes the stowed canvas lighter.",
      "I denne udgave blev to af himmelbillederne skiftet ud, og sejldugen blev lysere."
    ],
    "slots": [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17"
    ]
  },
  {
    "id": "winter",
    "title": [
      "Christmas on the quay",
      "Jul på kajen"
    ],
    "description": [
      "The checked Christmas set adds snow, seasonal detail and the corrected night clouds.",
      "Juleudgaven med sne, julepynt og nye skyer om natten."
    ],
    "slots": [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17"
    ]
  },
  {
    "id": "new-year",
    "title": [
      "New Year in the harbour",
      "Nytår i havnen"
    ],
    "description": [
      "All eighteen New Year images from edition 1.1, joining the rebuilt boats, photo clouds and fireworks in one scene.",
      "Alle 18 nytårsbilleder fra udgave 1.1 med nye både, fotoskyer og fyrværkeri over havnen."
    ],
    "slots": [
      "00",
      "01",
      "02",
      "03",
      "04",
      "05",
      "06",
      "07",
      "08",
      "09",
      "10",
      "11",
      "12",
      "13",
      "14",
      "15",
      "16",
      "17"
    ]
  }
];

const archiveScene = storyScenes["what-it-took"];
archiveScene.versions = storyArchive.flatMap(group => group.slots.map((slot, index) => {
  const thumb = `wall/${group.id}-${slot}`;
  if (group.id === "new-year") {
    return { ...storyScenes["one-day"].versions[index], thumb, caption: group.title };
  }
  return {
    file: thumb, thumb, label: [`Frame ${slot}`, `Billede ${slot}`], caption: group.title,
    alt: [`${group.title[0]}, frame ${slot}.`, `${group.title[1]}, billede ${slot}.`],
    credit: { title: ["Image and model credits", "Billed- og modelkreditering"], url: "credits.html" },
  };
}));
archiveScene.counts = [[archiveScene.versions.length, "Archive views", "Billeder fra arkivet"]];
