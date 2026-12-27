const storyChapters = [
  ["one-sentence", "One sentence", "Én sætning"],
  ["the-real-place", "The real place", "Det rigtige sted"],
  ["look-closer", "Look closer", "Kig nærmere"],
  ["people", "People", "Mennesker"],
  ["gravity", "Things obey gravity", "Tyngdekraft"],
  ["the-sky", "The sky", "Himlen"],
  ["fireworks", "Fireworks", "Fyrværkeri"],
  ["life", "Life", "Liv"],
  ["the-team", "The team", "Holdet"],
  ["the-fault-hunt", "The fault hunt", "På jagt efter fejl"],
  ["one-day", "18 pictures, one day", "18 billeder, ét døgn"],
  ["what-it-took", "What it took", "Hvad det krævede"],
];

const storyUI = {
  en: {
    title: "How it was made", language: "Dansk", levels: ["Story", "Agents", "3D"], level: "Reading level",
    chapter: "Chapter", chapters: "Chapters", coming: "Coming", comingCount: count => `${count} coming`, previous: "Previous", next: "Next chapter",
    start: "Back to the start", versions: "Image versions", compare: "Compare",
    slider: "Reveal more of the earlier image", reveal: value => `${value}% earlier image`,
    dayPlay: "Play the day", dayPause: "Pause the day", dayTime: "Time of day", credits: "Image credits", earlier: "Earlier", later: "Later", skip: "Skip to chapter",
    showVersion: name => `Show ${name}`, loadError: "The image could not load.", retry: "Try again",
  },
  da: {
    title: "Sådan blev det til", language: "English", levels: ["Historien", "Agenter", "3D"], level: "Læs på tre niveauer",
    chapter: "Kapitel", chapters: "Kapitler", coming: "På vej", comingCount: count => `${count} på vej`, previous: "Forrige", next: "Næste kapitel",
    start: "Tilbage til start", versions: "Billedversioner", compare: "Sammenlign",
    slider: "Vis mere af det tidligere billede", reveal: value => `${value} % af det tidligere billede`,
    dayPlay: "Afspil døgnet", dayPause: "Sæt på pause", dayTime: "Tidspunkt", credits: "Billedkreditering", earlier: "Tidligere", later: "Senere", skip: "Gå til kapitlet",
    showVersion: name => `Vis ${name}`, loadError: "Billedet kunne ikke hentes.", retry: "Prøv igen",
  },
};

const storyScenes = {
  "one-sentence": {
    focus: "26% 47%", initial: 0, before: 2, after: 3, initialCompare: false,
    quotes: {
      en: ["I want dynamic Mac wallpaper for Copenhagen cityscape"],
      da: ["Jeg vil have en dynamisk Mac-baggrund med et bybillede af København."],
    },
    versions: [
      {
        file: "sentence-illustration", single: true, label: ["Illustration", "Tegning"],
        alt: ["Copenhagen towers behind a straight row of houses reflected in the harbour.", "Københavnske tårne bag en lige række huse med spejling i havnen."],
      },
      {
        file: "sentence-street", single: true, label: ["First street", "Første gade"],
        alt: ["An imagined Nyhavn at night, with houses and boats seen straight on.", "Et opdigtet Nyhavn om natten, med huse og både set lige forfra."],
        credit: { title: "Poly Haven · CC0", url: "https://polyhaven.com/license" },
      },
      {
        file: "sentence-canal", label: ["Real canal", "Den rigtige kanal"],
        alt: ["The real canal angle, with coloured houses on the left and sky reflected in the water.", "Kanalens rigtige vinkel, med farvede huse til venstre og himlen spejlet i vandet."],
        credit: { title: "Poly Haven · CC0", url: "https://polyhaven.com/license" },
      },
      {
        file: "sentence-release", label: ["First release", "Første udgivelse"],
        alt: ["From the same canal viewpoint, more detail in the buildings, boats and clouds.", "Fra samme sted ved kanalen ses flere detaljer i huse, både og skyer."],
      },
      {
        file: "sentence-winter", single: true, label: ["Winter test", "Vinterprøve"],
        alt: ["A winter afternoon test with snow on the quayside, warm light on the houses and clouds above the canal.", "En prøve fra en vintereftermiddag med sne på kajen, varmt lys på husene og skyer over kanalen."],
        credit: { title: "Sergej Majboroda / Poly Haven · CC0", url: "https://polyhaven.com/a/sunset_in_the_chalk_quarry" },
      },
    ],
    counts: [[6, "Versions in the site history", "Versioner i sidens historik"], [570, "Saved tests, all places", "Gemte prøver, alle steder"], [4, "Days in the site history", "Dage i sidens historik"]],
    en: [
      ["Christian asked for a Mac background of Copenhagen that would change with the sun. The first street looked like Nyhavn from across the water. Its houses were made up.", "Once the agents used maps and photos, the canal began to look like a place you could stand."],
      ["The request gave the agent a city and a format. The agent chose the skyline, the colours and the day-to-night sequence. It wrote the drawing code and packaged the pictures into one Mac wallpaper.", "The street was rebuilt after checking maps and photos.", "What the agent chose"],
      ["The first prototype drew the skyline on a 2560 × 1664 canvas, with export at twice that resolution. Sun height and bearing changed the sky, window lights and reflections.", "Blender later replaced the flat drawing with 3D buildings, boats and water. Cycles drew the scene from a fixed camera.", "From drawing to 3D"],
    ],
    da: [
      ["Christian bad om en Mac-baggrund med København, der skiftede med solen. Den første gade lignede Nyhavn set fra den anden side af vandet. Husene var fundet på.", "Da agenterne brugte kort og billeder, begyndte kanalen at ligne et sted, man kunne stå."],
      ["Opgaven gav agenten en by og et format. Agenten valgte silhuetten, farverne og rækken af billeder fra dag til nat. Den skrev tegnekoden og samlede billederne i én Mac-baggrund.", "Gaden blev bygget om efter kort og fotos.", "Det valgte agenten"],
      ["Den første prototype tegnede byens silhuet på et lærred på 2560 × 1664 og kunne gemme i dobbelt opløsning. Solens højde og retning styrede himlen, vinduernes lys og spejlingerne.", "Senere erstattede Blender den flade tegning med bygninger, både og vand i 3D. Cycles tegnede motivet fra et fast kamera.", "Fra tegning til 3D"],
    ],
  },
  people: {
    focus: "35% 54%", before: 0, after: 4, initialCompare: true,
    quotes: {
      en: [
        "Twins or doppelgängers? Check the people also... yeah?",
        "Person on the left is not even sitting on a chair. Two people are just staring, one right at me. Guy in brown pants has unnaturally long legs.",
      ],
      da: [
        "Tvillinger eller dobbeltgængere? Tjek også menneskene … ikke?",
        "Personen til venstre sidder ikke engang på en stol. To står bare og stirrer, den ene lige på mig. Fyren i brune bukser har unaturligt lange ben.",
      ],
    },
    versions: [
      { file: "people-1", label: ["v1", "v1"], caption: ["The original figures", "De første figurer"], alt: ["The first figures on the quay repeat the same faces and clothes.", "De første figurer på kajen har de samme ansigter og det samme tøj."] },
      { file: "people-2", label: ["v2", "v2"], caption: ["People crowd the left side", "Folk står tæt til venstre"], alt: ["People crowd together on the left side of the quay.", "Folk står tæt på hinanden til venstre på kajen."] },
      { file: "people-3", label: ["v3", "v3"], caption: ["More room to walk", "Mere plads at gå på"], alt: ["The same quay with more space between small groups.", "Samme kaj med mere plads mellem de små grupper."] },
      { file: "people-4", label: ["v4", "v4"], caption: ["A person floats off a chair", "En person svæver over en stol"], alt: ["A seated person floats off a chair and another figure looks towards the camera.", "En person svæver over en stol, og en anden ser mod kameraet."] },
      { file: "people-5", label: ["v5", "v5"], caption: ["New seats and poses", "Nye pladser og stillinger"], alt: ["People sitting at tables and standing on the quay in more varied poses.", "Folk sidder ved borde og står på kajen i mere varierede stillinger."] },
    ],
    counts: [[5, "Saved rounds at this spot", "Gemte runder på dette sted"]],
    en: [
      ["The same faces kept turning up on the quay. Then people stood too close, and one person seemed to sit in mid-air.", "Christian pointed out where to look. The agents made room between people and gave them something to do."],
      ["Christian's comments became specific checks: look for repeated faces, give walkers room, and check that each person touches their chair.", "The project recipe gives a different agent the close-up inspection. They look at small squares for mistakes the builder might miss.", "Who checks the work"],
      ["The street plan gave walking lanes, standing groups and café guests separate positions. The crowd script swapped lookalike faces. Bodies, clothes and seated poses were revised.", "The seat check measured the chair mesh and the person's position in the chair's own coordinates. That exposed people hovering or sitting off-centre.", "How the seats were checked"],
    ],
    da: [
      ["De samme ansigter dukkede op igen og igen på kajen. Så stod folk for tæt, og en sad tilsyneladende i luften.", "Christian pegede på, hvor man skulle kigge. Agenterne gav folk mere plads og noget at tage sig til."],
      ["Christians kommentarer blev til konkrete tjek: Find ens ansigter, giv folk plads til at gå, og se efter, om hver person rører sin stol.", "Opskriften giver en anden agent opgaven med at kigge tæt på. Små felter afslører fejl, som den, der byggede scenen, kan have overset.", "Hvem tjekker arbejdet"],
      ["Gadeplanen gav egne pladser til gående, stående grupper og cafégæster. Et script byttede om på ansigter, der lignede hinanden. Kroppe, tøj og siddestillinger blev rettet.", "Stolens model og personens placering blev målt i stolens egne koordinater. Det afslørede folk, der svævede eller sad skævt.", "Sådan blev stolene tjekket"],
    ],
  },
  "the-sky": {
    focus: "51% 12%", before: 1, after: 2, initialCompare: true,
    versions: [
      {
        file: "sky-first", single: true, label: ["Early photo", "Tidligt foto"],
        alt: ["An early Nyhavn render with a pink sunset photo over the canal.", "Et tidligt Nyhavn-billede med et lyserødt solnedgangsfoto over kanalen."],
        credit: { title: "Poly Haven · CC0", url: "https://polyhaven.com/license" },
      },
      {
        file: "sky-computed", label: ["Computed", "Beregnet"], caption: ["Nyhavn at 12:09", "Nyhavn kl. 12.09"],
        alt: ["Small, evenly rounded computer-made clouds over the snowy houses at midday.", "Små, jævnt afrundede computerskyer over de snedækkede huse ved middagstid."],
      },
      {
        file: "sky-photographed", label: ["Photo clouds", "Fotoskyer"], caption: ["Nyhavn at 12:09", "Nyhavn kl. 12.09"],
        alt: ["Long, broken trails of photographed cloud above the same snowy roofs at midday.", "Lange, brudte strøg af fotograferede skyer over de samme snedækkede tage ved middagstid."],
        credit: { title: "Andreas Mischok / Poly Haven · CC0", url: "https://polyhaven.com/a/oberer_kuhberg" },
      },
    ],
    counts: [[5, "Computed cloud rounds", "Runder med beregnede skyer"], [4, "Saved comparison renders", "Gemte billeder til sammenligning"]],
    en: [
      ["First came a sky photo. Then the agents made the clouds themselves. In the tests, their shapes still looked too alike.", "The team went back to real clouds and matched their light to the sun over Copenhagen. Drag the line to see the same roofs at midday."],
      ["Two methods were tested in the same scene. One agent worked on computed clouds. Another used clouds from freely licensed sky photos.", "The team compared the renders at the same times. The chosen method kept the photographed cloud shapes and placed the sun for Nyhavn.", "How the two methods were judged"],
      ["The computed method baked turbulent cloud volumes and measured how much sunlight went through. The photographed method used full-sphere HDR images, aligned the daylight with the calculated sun and recoloured the clouds for the scene.", "The resulting sky was used for light and reflections as well as the visible clouds.", "One sky for light and reflections"],
    ],
    da: [
      ["Først kom et foto af himlen. Så lavede agenterne selv skyerne. I prøverne lignede skyernes former stadig hinanden for meget.", "Holdet vendte tilbage til rigtige skyer og tilpassede lyset efter solen over København. Træk i linjen for at se de samme tage ved middagstid."],
      ["To metoder blev prøvet i samme scene. Én agent arbejdede med beregnede skyer. En anden brugte skyer fra himmelfotos med fri licens.", "Holdet sammenlignede billederne på de samme tidspunkter. Den valgte metode beholdt skyernes former fra fotografierne og placerede solen efter Nyhavn.", "Sådan blev metoderne bedømt"],
      ["Den beregnede metode gemte lufturo i skyernes rumfang og målte, hvor meget sollys der kom igennem. Fotometoden brugte HDR-billeder af hele himmelkuglen, rettede dagslyset ind efter den beregnede sol og tilpassede skyernes farver.", "Himlen blev også brugt som lyskilde og kunne ses i vandets spejling.", "Én himmel til lys og spejling"],
    ],
  },
  "the-real-place": {
    "focus": "31% 57%",
    "before": 0,
    "after": 1,
    "initialCompare": false,
    "initial": 0,
    "versions": [
      {
        "file": "place-map",
        "label": [
          "Map",
          "Kort"
        ],
        "alt": [
          "Building outlines on either side of the Nyhavn canal.",
          "Husenes omrids på begge sider af kanalen i Nyhavn."
        ],
        "credit": {
          "title": "© OpenStreetMap contributors · ODbL",
          "url": "https://www.openstreetmap.org/copyright"
        }
      },
      {
        "file": "place-camera",
        "label": [
          "Camera",
          "Kamera"
        ],
        "alt": [
          "The camera position at the west end and its direction down the canal.",
          "Kamerapunktet i vest og blikket ned ad kanalen."
        ],
        "credit": {
          "title": "© OpenStreetMap contributors · ODbL",
          "url": "https://www.openstreetmap.org/copyright"
        }
      },
      {
        "file": "place-rebuilt",
        "label": [
          "Rebuilt street",
          "Gaden genopbygget"
        ],
        "alt": [
          "The rebuilt Nyhavn from the canal camera.",
          "Det genopbyggede Nyhavn fra kameraet ved kanalen."
        ],
        "single": true,
        "credit": {
          "title": "© OpenStreetMap contributors · ODbL",
          "url": "https://www.openstreetmap.org/copyright"
        }
      }
    ],
    "counts": [
      [
        2,
        "Map views here",
        "Kortvisninger her"
      ]
    ],
    "en": [
      [
        "The first houses could have stood anywhere. The map showed where the canal bends and where the real houses stand.",
        "The camera moved to the end of the canal, where you could look along both quays."
      ],
      [
        "The agents looked up building outlines and compared the street with reference photos.",
        "A camera view made it possible to spot a missing building, an invented sign or a bridge in the wrong place.",
        "Check against the place"
      ],
      [
        "OpenStreetMap outlines were projected into metres along and across the quay. Photo measurements set the front heights, windows and gables.",
        "The camera was placed in scene coordinates and its view checked along the canal.",
        "From outlines to façades"
      ]
    ],
    "da": [
      [
        "De første huse kunne have stået hvor som helst. Kortet viste, hvor kanalen drejer, og hvor de rigtige huse står.",
        "Kameraet flyttede til enden af kanalen, hvor man kan se langs begge kajer."
      ],
      [
        "Agenterne slog husenes omrids op og sammenlignede gaden med fotos.",
        "Fra kameraet kunne de se, om et hus manglede, et skilt var opdigtet, eller en bro lå forkert.",
        "Tjek mod det rigtige sted"
      ],
      [
        "OpenStreetMaps omrids blev omsat til meter langs og på tværs af kajen. Mål fra fotos bestemte facadehøjder, vinduer og gavle.",
        "Kameraet blev placeret i scenens koordinater, og udsynet langs kanalen blev tjekket.",
        "Fra omrids til facader"
      ]
    ]
  },
  "look-closer": {
    "focus": "44% 42%",
    "before": 0,
    "after": 1,
    "initialCompare": true,
    "versions": [
      {
        "file": "sign-before",
        "label": [
          "First sign",
          "Første skilt"
        ],
        "alt": [
          "Plain red lettering on the first Hong Kong sign in the model.",
          "Røde bogstaver på modellens første Hong Kong-skilt."
        ]
      },
      {
        "file": "sign-after",
        "label": [
          "Rebuilt sign",
          "Nyt skilt"
        ],
        "alt": [
          "Rebuilt Hong Kong sign with dragons, a hanging drum and lantern.",
          "Genopbygget Hong Kong-skilt med drager, en hængende tromme og en lygte."
        ]
      }
    ],
    "counts": [
      [
        2,
        "Saved sign views here",
        "Gemte visninger af skiltet her"
      ]
    ],
    "en": [
      [
        "The first sign had the right name. The dragons, the hanging drum and the lantern made it look like the place people know.",
        "Drag across the model to see which pieces had to be built again."
      ],
      [
        "Christian compared the render with a photo and pointed out that small features made the street recognisable.",
        "The agent listed the parts to measure, rebuilt them and made another picture from the same view.",
        "From feedback to a new render"
      ],
      [
        "The rebuild mapped points measured in photos onto the wall plane. Extruded outlines made the dragons and letters, and separate meshes made the drum and lantern.",
        "The lettering has its own material so the tubes can glow with the café lights after dark.",
        "Geometry and light"
      ]
    ],
    "da": [
      [
        "Det første skilt havde det rigtige navn. Dragerne, den hængende tromme og lygten fik stedet til at ligne det, folk kender.",
        "Træk hen over modellen for at se, hvilke dele der blev bygget om."
      ],
      [
        "Christian sammenlignede billedet med et foto og pegede på, at små detaljer gjorde gaden genkendelig.",
        "Agenten skrev delene ned, målte dem, byggede dem om og lavede et nyt billede fra samme vinkel.",
        "Fra kommentar til nyt billede"
      ],
      [
        "Punkter målt på fotos blev lagt ind på vægplanet. Omrids med tykkelse blev til drager og bogstaver. Trommen og lygten fik hver sin model.",
        "Bogstavernes materiale lader rørene lyse sammen med caféens lys efter mørkets frembrud.",
        "Form og lys"
      ]
    ]
  },
  "gravity": {
    "focus": "50% 30%",
    "before": 0,
    "after": 1,
    "initialCompare": true,
    "versions": [
      {
        "file": "gravity-stiff",
        "label": [
          "Stiff flag",
          "Stift flag"
        ],
        "alt": [
          "A flag sticks out flat without wind to hold it up.",
          "Et flag står lige ud uden vind til at holde det oppe."
        ]
      },
      {
        "file": "gravity-cloth",
        "label": [
          "Hanging cloth",
          "Hængende stof"
        ],
        "alt": [
          "The flag hangs from the pole in loose folds.",
          "Flaget hænger i løse folder fra stangen."
        ]
      },
      {
        "file": "gravity-bike",
        "label": [
          "Bicycles",
          "Cykler"
        ],
        "alt": [
          "Bicycle models with different frames and support against the ground.",
          "Cykelmodeller med forskellige stel og støtte mod jorden."
        ],
        "single": true
      },
      {
        "file": "gravity-study",
        "animated": "gravity-study-motion",
        "label": ["Cloth study", "Stofprøve"],
        "alt": ["An illustration made from the saved simulation shapes, showing how the flag moves in the wind.", "En tegning fra den gemte stofberegning viser, hvordan flaget bevæger sig i vinden."],
        "single": true
      }
    ],
    "counts": [
      [
        2,
        "Saved flag views here",
        "Gemte visninger af flaget her"
      ]
    ],
    "en": [
      [
        "A flag stuck straight out when the wind was barely blowing. A bicycle stood upright with nothing to hold it.",
        "The new flag hangs in folds. The bicycle gets a kickstand."
      ],
      [
        "A complaint about a stiff flag became a test of how the cloth hangs. The other check was support under feet, wheels and objects.",
        "The scene checker can point to suspicious gaps so an agent can look at the right spot in the picture.",
        "Check the support"
      ],
      [
        "The cloth test pins the hoist edge and lets gravity and wind move the mesh. The simulated points are saved and used to shape the flag in the scene.",
        "Collision and support checks in scene coordinates flag possible gaps. The render shows which gaps are visible.",
        "Cloth and contact"
      ]
    ],
    "da": [
      [
        "Et flag stod lige ud, selv om det næsten ikke blæste. En cykel stod oprejst uden støtte.",
        "Det nye flag hænger i folder. Cyklen får støtteben."
      ],
      [
        "En kommentar om et stift flag blev til en prøve af, hvordan stoffet hænger. Samtidig blev støtten under fødder, hjul og ting tjekket.",
        "Et script kan pege på mulige mellemrum, så en agent ved, hvor i billedet der skal kigges.",
        "Tjek støtten"
      ],
      [
        "Stofprøven fæstner kanten ved stangen. Tyngde og vind bevæger modellen. De beregnede punkter gemmes og former flaget i scenen.",
        "Tjek af overlap og støtte i scenens koordinater finder mulige mellemrum. Billedet viser, hvilke man faktisk kan se.",
        "Stof og kontakt"
      ]
    ]
  },
  "fireworks": {
    "focus": "61% 20%",
    "before": 0,
    "after": 2,
    "initialCompare": true,
    "versions": [
      {
        "file": "fire-first",
        "label": [
          "First sparks",
          "Første gnister"
        ],
        "alt": [
          "Large round bursts above the harbour in the first test.",
          "Store runde brag over havnen i den første prøve."
        ]
      },
      {
        "file": "fire-physics",
        "label": [
          "Spark trails",
          "Gnistspor"
        ],
        "alt": [
          "Thin, even trails in the spark simulation.",
          "Tynde, jævne spor i gnistberegningen."
        ]
      },
      {
        "file": "fire-midnight",
        "label": [
          "Street bursts",
          "Brag fra gaden"
        ],
        "alt": [
          "Uneven bursts with visible smoke hang above the harbour at midnight.",
          "Skæve brag med synlig røg hænger over havnen ved midnat."
        ],
        "credit": {
          "title": "Firework photographs · Paulius Malinovskis · CC BY 2.0",
          "url": "credits.html"
        }
      }
    ],
    "counts": [
      [
        4,
        "Documented firework builders",
        "Dokumenterede byggemetoder"
      ],
      [
        6,
        "Saved tests in the comparison archive",
        "Gemte prøver i sammenligningsarkivet"
      ]
    ],
    "en": [
      [
        "The early fireworks filled the sky with big, round bursts. The team wanted the uneven flashes and smoke of a street at New Year.",
        "In the later picture, the bursts overlap and the trails disappear behind the roofs."
      ],
      [
        "The agent checked New Year photos from Copenhagen and compared the test renders from the same view.",
        "The reference photos showed small launches, smoke and clusters firing close together. Those features became the tests for the next picture.",
        "What to look for"
      ],
      [
        "The spark simulation calculated drag, gravity and wind. The later build hung adapted photo cut-outs on flat surfaces placed at different depths.",
        "The placement hides the tails behind rooftops. Local lights and exposure changes affect how the smoke and fireworks read.",
        "Sparks, smoke and exposure"
      ]
    ],
    "da": [
      [
        "Det tidlige fyrværkeri fyldte himlen med store, runde brag. Holdet ville have de ujævne blink og røgen fra en nytårsgade.",
        "I det senere billede overlapper bragene, og sporene forsvinder bag tagene."
      ],
      [
        "Agenten fandt nytårsfotos fra København og sammenlignede prøvebilleder fra samme synsvinkel.",
        "Fotos viste små opsendelser, røg og brag tæt på hinanden. Det blev tjeklisten til næste billede.",
        "Se efter det her"
      ],
      [
        "I gnistberegningen virkede luftmodstand, tyngde og vind. Senere blev bearbejdede fotoudklip sat på flader i forskellig afstand i scenen.",
        "Placeringen skjuler spor bag tagene. Lys i scenen og eksponeringen afgør, hvordan røg og fyrværkeri ses.",
        "Gnister, røg og eksponering"
      ]
    ]
  },
  "life": {
    "focus": "48% 47%",
    "before": 0,
    "after": 1,
    "initialCompare": true,
    "initial": 1,
    "versions": [
      {
        "file": "life-boat-before",
        "label": [
          "Boat before",
          "Båd før"
        ],
        "alt": [
          "The side of a moored boat before the work on fenders and hull.",
          "Siden af en fortøjet båd før arbejdet med fendere og skrog."
        ]
      },
      {
        "file": "life-boat-after",
        "label": [
          "Boat after",
          "Båd efter"
        ],
        "alt": [
          "The boat with its rails, ropes and fenders in place.",
          "Båden med ræling, reb og fendere på plads."
        ]
      },
      {
        "file": "life-bus",
        "label": [
          "Bus",
          "Bus"
        ],
        "alt": [
          "A yellow city bus crossing the far bridge.",
          "En gul bybus krydser broen i baggrunden."
        ],
        "single": true
      },
      {
        "file": "life-gull",
        "label": [
          "Gull",
          "Måge"
        ],
        "alt": [
          "A gull in flight above the harbour.",
          "En måge i luften over havnen."
        ],
        "single": true,
        "credit": {
          "title": "Seagull by Dayvable, adapted · CC BY 4.0",
          "url": "https://sketchfab.com/3d-models/dc42ffc81c86480e9e7f7752fa134174"
        }
      },
      {
        "file": "life-snow",
        "label": [
          "Tracks",
          "Spor"
        ],
        "alt": [
          "A close view of tracks in the snow.",
          "Spor i sneen set tæt på."
        ],
        "single": true
      }
    ],
    "counts": [
      [
        2,
        "Saved boat views here",
        "Gemte visninger af båden her"
      ],
      [
        4,
        "Saved bus tests",
        "Gemte busprøver"
      ]
    ],
    "en": [
      [
        "A yellow bus crosses the bridge. A gull passes over the water. In the snow, tracks show where people have walked.",
        "Even the boats need signs of use. Compare the ropes and bumpers along the hull."
      ],
      [
        "Agents worked on separate parts of the scene. The boat and bridge work included a bus. Birds and snow tracks had their own builders.",
        "Their work went into one scene so the time of day and the camera stayed the same.",
        "Put the pieces together"
      ],
      [
        "The build places the boat details and bus model, then brings in people, birds and tracks. Footprints are added after the people, where the ground is walked on.",
        "The bird library supplies separate posed meshes for flight and perching. A time slot decides which objects are visible in each render.",
        "One scene, many parts"
      ]
    ],
    "da": [
      [
        "En gul bus krydser broen. En måge flyver over vandet. I sneen ses spor efter dem, der er gået forbi.",
        "Også bådene bærer præg af brug. Sammenlign reb og fendere langs skroget."
      ],
      [
        "Agenterne arbejdede med hver sin del. Arbejdet med både og bro omfattede en bus. Fugle og spor i sneen blev bygget særskilt.",
        "Delene kom ind i samme scene, så tidspunkt og kamera passede sammen.",
        "Saml delene"
      ],
      [
        "Byggerækken placerer båddetaljer og busmodel og tilføjer derefter folk, fugle og spor. Fodspor lægges efter menneskene, hvor der bliver gået.",
        "Fuglebiblioteket leverer modeller med forskellige stillinger til flugt og hvile. Tidspunktet afgør, hvilke objekter der er synlige i hvert billede.",
        "Én scene med mange dele"
      ]
    ]
  },
  "the-team": {
    "focus": "50% 50%",
    "before": null,
    "after": 0,
    "initialCompare": false,
    "mode": "workflow",
    "versions": [
      {
        "label": [
          "Direction",
          "Retning"
        ],
        "alt": [
          "Christian picks the place and points out what does not look right.",
          "Christian vælger stedet og peger på det, der ser forkert ud."
        ]
      },
      {
        "label": [
          "Build",
          "Byg"
        ],
        "alt": [
          "A coordinator divides the work. Agents build parts of the scene and a shared build puts them together.",
          "En tovholder fordeler arbejdet. Agenterne bygger hver sin del, og delene samles i én scene."
        ]
      },
      {
        "label": [
          "Render",
          "Lav billeder"
        ],
        "alt": [
          "The render queue sends the scene and times to a PC with a graphics card. Another computer helps when idle.",
          "Køen sender scenen og tidspunkterne til en pc med et grafikkort. En anden computer hjælper, når den er ledig."
        ]
      },
      {
        "label": [
          "Check",
          "Tjek"
        ],
        "alt": [
          "Agents check crops. Christian looks at the full picture and can send it back for another round.",
          "Agenterne tjekker udsnit. Christian ser på hele billedet og kan sende det tilbage til endnu en runde."
        ]
      }
    ],
    "counts": [
      [
        4,
        "Steps in the diagram",
        "Trin i diagrammet"
      ]
    ],
    "en": [
      [
        "Christian chose the places and looked at the pictures. Agents did the building and turned his comments into another round of work.",
        "Step through the diagram to see who did what."
      ],
      [
        "A coordinator split up the work and joined the parts into one scene. Render jobs went into a queue.",
        "A file fingerprint identified exactly which build the render request was approved to use. The resulting pictures went back for inspection.",
        "The handoff"
      ],
      [
        "The build recipe ran each component script in order and checked the fingerprints of the inputs. The main render queue ran on a PC with a graphics card.",
        "The second computer could take a job when idle. Keeping the same build and time settings made the images comparable.",
        "Shared setup"
      ]
    ],
    "da": [
      [
        "Christian valgte stederne og kiggede på billederne. Agenterne byggede dem og omsatte hans kommentarer til endnu en runde.",
        "Gå gennem diagrammet for at se, hvem der gjorde hvad."
      ],
      [
        "En tovholder delte arbejdet op og samlede delene i én scene. Job til billedberegning kom i en kø.",
        "Et fingeraftryk af filen viste præcis, hvilken udgave jobbet var godkendt til at bruge. Billederne blev sendt tilbage til tjek.",
        "Sådan gik opgaven videre"
      ],
      [
        "Byggeopskriften kørte delene i rækkefølge og tjekkede filernes fingeraftryk. Det meste billedarbejde kørte fra en kø på en pc med et grafikkort.",
        "Den anden computer kunne tage et job, når den var ledig. Samme scene og tidsindstillinger gjorde billederne sammenlignelige.",
        "Fælles opsætning"
      ]
    ]
  },
  "the-fault-hunt": {
    "focus": "35% 36%",
    "before": 2,
    "after": 3,
    "initialCompare": false,
    "initial": 0,
    "versions": [
      {
        "file": "inspect-whole",
        "label": [
          "Whole picture",
          "Hele billedet"
        ],
        "alt": [
          "The complete canal view before a close inspection.",
          "Hele kanalmotivet før et nærmere tjek."
        ],
        "single": true,
        "fit": true
      },
      {
        "file": "inspect-grid",
        "label": [
          "Inspection grid",
          "Tjekfelter"
        ],
        "alt": [
          "The same picture with eight columns and eight rows marked.",
          "Samme billede med otte markerede rækker og kolonner."
        ],
        "single": true,
        "fit": true
      },
      {
        "file": "inspect-roof-before",
        "label": [
          "Roof before",
          "Tag før"
        ],
        "alt": [
          "Roof tiles overlap the lower glass on the dormers.",
          "Tagsten dækker bunden af vinduerne i kvistene."
        ]
      },
      {
        "file": "inspect-roof-after",
        "label": [
          "Roof after",
          "Tag efter"
        ],
        "alt": [
          "The dormer window sits above a clear sill.",
          "Kvistvinduet har nu fri bund over sålbænken."
        ]
      }
    ],
    "counts": [
      [
        64,
        "Inspection squares",
        "Felter til tjek"
      ],
      [
        2,
        "Saved roof views here",
        "Gemte visninger af taget her"
      ]
    ],
    "en": [
      [
        "From a distance, the street looked finished. Close up, roof tiles covered part of a window.",
        "The team split the picture into squares. Open the grid, then compare the roof before and after the fix."
      ],
      [
        "A second agent inspected crops of the image. Small squares made it possible to give a precise location for a fault.",
        "The builder changed the scene and sent back the same crop to check that the repair worked.",
        "Find it, then check it again"
      ],
      [
        "The inspection tool split the full-size image into 640 × 416 pixel tiles. It enlarged the tiles and skipped sheets that contained almost no detail.",
        "In the roof crop, the lower glass had overlapped the roof tiles. A board and sill separated them in the next build.",
        "What the crop exposed"
      ]
    ],
    "da": [
      [
        "På afstand så gaden færdig ud. Tæt på dækkede tagsten en del af et vindue.",
        "Holdet delte billedet op i felter. Se felterne, og sammenlign derefter taget før og efter rettelsen."
      ],
      [
        "En anden agent gennemgik udsnit af billedet. Små felter gjorde det muligt at pege præcist på en fejl.",
        "Byggeren rettede scenen og sendte samme udsnit tilbage, så ændringen kunne tjekkes.",
        "Find fejlen og tjek igen"
      ],
      [
        "Tjekværktøjet delte det fulde billede i felter på 640 × 416 pixels. Det forstørrede felterne og sprang ark over, hvis de næsten ingen detaljer havde.",
        "På udsnittet af taget lå glasset ind i tagstenene. Et bræt og en sålbænk skilte dem ad i næste udgave.",
        "Det viste udsnittet"
      ]
    ]
  },
  "one-day": {
    "focus": "31% 49%",
    "before": null,
    "after": 9,
    "initialCompare": false,
    "mode": "day",
    "versions": [
      {
        "file": "day-00",
        "label": [
          "00:09",
          "00.09"
        ],
        "alt": [
          "Nyhavn at 00:09 in the New Year preview.",
          "Nyhavn kl. 00.09 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Grzegorz Wronkowski / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/farmland_overcast"
          },
          {
            "title": "Firework photographs · Paulius Malinovskis · CC BY 2.0",
            "url": "credits.html"
          }
        ]
      },
      {
        "file": "day-01",
        "label": [
          "06:32",
          "06.32"
        ],
        "alt": [
          "Nyhavn at 06:32 in the New Year preview.",
          "Nyhavn kl. 06.32 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Greg Zaal / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/lenong_1"
          }
        ]
      },
      {
        "file": "day-02",
        "label": [
          "07:18",
          "07.18"
        ],
        "alt": [
          "Nyhavn at 07:18 in the New Year preview.",
          "Nyhavn kl. 07.18 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Jarod Guest, Sergej Majboroda / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/evening_road_01_puresky"
          }
        ]
      },
      {
        "file": "day-03",
        "label": [
          "07:51",
          "07.51"
        ],
        "alt": [
          "Nyhavn at 07:51 in the New Year preview.",
          "Nyhavn kl. 07.51 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Greg Zaal / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/umhlanga_sunrise"
          }
        ]
      },
      {
        "file": "day-04",
        "label": [
          "08:22",
          "08.22"
        ],
        "alt": [
          "Nyhavn at 08:22 in the New Year preview.",
          "Nyhavn kl. 08.22 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Dimitrios Savva, Jarod Guest / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/flamingo_pan"
          }
        ]
      },
      {
        "file": "day-05",
        "label": [
          "08:56",
          "08.56"
        ],
        "alt": [
          "Nyhavn at 08:56 in the New Year preview.",
          "Nyhavn kl. 08.56 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Dimitrios Savva, Jarod Guest / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/minedump_flats"
          }
        ]
      },
      {
        "file": "day-06",
        "label": [
          "09:10",
          "09.10"
        ],
        "alt": [
          "Nyhavn at 09:10 in the New Year preview.",
          "Nyhavn kl. 09.10 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Dimitrios Savva, Jarod Guest / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/fouriesburg_mountain_lookout"
          }
        ]
      },
      {
        "file": "day-07",
        "label": [
          "09:37",
          "09.37"
        ],
        "alt": [
          "Nyhavn at 09:37 in the New Year preview.",
          "Nyhavn kl. 09.37 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Greg Zaal, Jarod Guest / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/kloppenheim_06_puresky"
          }
        ]
      },
      {
        "file": "day-08",
        "label": [
          "10:57",
          "10.57"
        ],
        "alt": [
          "Nyhavn at 10:57 in the New Year preview.",
          "Nyhavn kl. 10.57 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Alexander Scholten / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/lake_pier"
          }
        ]
      },
      {
        "file": "day-09",
        "label": [
          "12:09",
          "12.09"
        ],
        "alt": [
          "Nyhavn at 12:09 in the New Year preview.",
          "Nyhavn kl. 12.09 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Andreas Mischok / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/oberer_kuhberg"
          }
        ]
      },
      {
        "file": "day-10",
        "label": [
          "13:20",
          "13.20"
        ],
        "alt": [
          "Nyhavn at 13:20 in the New Year preview.",
          "Nyhavn kl. 13.20 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Grzegorz Wronkowski / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/ludwikowice_farmland"
          }
        ]
      },
      {
        "file": "day-11",
        "label": [
          "14:41",
          "14.41"
        ],
        "alt": [
          "Nyhavn at 14:41 in the New Year preview.",
          "Nyhavn kl. 14.41 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Jarod Guest, Sergej Majboroda / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/quarry_04_puresky"
          }
        ]
      },
      {
        "file": "day-12",
        "label": [
          "15:07",
          "15.07"
        ],
        "alt": [
          "Nyhavn at 15:07 in the New Year preview.",
          "Nyhavn kl. 15.07 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Sergej Majboroda / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/sunset_in_the_chalk_quarry"
          }
        ]
      },
      {
        "file": "day-13",
        "label": [
          "15:21",
          "15.21"
        ],
        "alt": [
          "Nyhavn at 15:21 in the New Year preview.",
          "Nyhavn kl. 15.21 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Jarod Guest, Sergej Majboroda / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/industrial_sunset_puresky"
          }
        ]
      },
      {
        "file": "day-14",
        "label": [
          "15:55",
          "15.55"
        ],
        "alt": [
          "Nyhavn at 15:55 in the New Year preview.",
          "Nyhavn kl. 15.55 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Sergej Majboroda / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/evening_field"
          },
          {
            "title": "Firework photographs · Paulius Malinovskis · CC BY 2.0",
            "url": "credits.html"
          }
        ]
      },
      {
        "file": "day-15",
        "label": [
          "16:26",
          "16.26"
        ],
        "alt": [
          "Nyhavn at 16:26 in the New Year preview.",
          "Nyhavn kl. 16.26 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Adrian Kubasa / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/etzwihl"
          },
          {
            "title": "Firework photographs · Paulius Malinovskis · CC BY 2.0",
            "url": "credits.html"
          }
        ]
      },
      {
        "file": "day-16",
        "label": [
          "16:59",
          "16.59"
        ],
        "alt": [
          "Nyhavn at 16:59 in the New Year preview.",
          "Nyhavn kl. 16.59 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Sergej Majboroda / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/straw_rolls_field_01"
          },
          {
            "title": "Firework photographs · Paulius Malinovskis · CC BY 2.0",
            "url": "credits.html"
          }
        ]
      },
      {
        "file": "day-17",
        "label": [
          "17:45",
          "17.45"
        ],
        "alt": [
          "Nyhavn at 17:45 in the New Year preview.",
          "Nyhavn kl. 17.45 i nytårsprøven."
        ],
        "credit": [
          {
            "title": "Dimitrios Savva, Jarod Guest / Poly Haven · CC0",
            "url": "https://polyhaven.com/a/citrus_orchard_road_puresky"
          },
          {
            "title": "Firework photographs · Paulius Malinovskis · CC BY 2.0",
            "url": "credits.html"
          }
        ]
      }
    ],
    "counts": [
      [
        18,
        "Pictures across the day",
        "Billeder gennem døgnet"
      ],
      [
        "5120 × 3328",
        "Original pixels per picture",
        "Pixels i hvert originalbillede"
      ]
    ],
    "en": [
      [
        "The view stays put while the light changes. Step from midnight through sunrise, midday and the return of the fireworks.",
        "On a Mac, the wallpaper can change by itself as the sun moves."
      ],
      [
        "Before release, the team looks through the entire day, including the awkward transitions around sunrise and dusk.",
        "The packaged file is opened again to check that each picture and its sun position are in the right place.",
        "Check the whole day"
      ],
      [
        "The wallpaper is a HEIC image collection. Its solar metadata pairs each picture index with a sun altitude and azimuth.",
        "This preview uses the same fixed camera throughout. The time slider walks through the actual render slots.",
        "How the Mac picks a picture"
      ]
    ],
    "da": [
      [
        "Udsigten bliver på plads, mens lyset skifter. Gå fra midnat over solopgang og middag, til fyrværkeriet kommer tilbage.",
        "På en Mac kan baggrunden skifte af sig selv, mens solen flytter sig."
      ],
      [
        "Før udgivelse gennemgår holdet hele døgnet, også de svære skift omkring solopgang og skumring.",
        "Den samlede fil åbnes igen for at tjekke, at hvert billede og solens position ligger det rigtige sted.",
        "Tjek hele døgnet"
      ],
      [
        "Baggrunden er en HEIC-fil med flere billeder. Dens soldata kobler hvert billednummer til solens højde og retning.",
        "Denne prøve bruger samme kamera hele vejen. Tidsskyderen går gennem de gemte tidspunkter.",
        "Sådan vælger Mac billedet"
      ]
    ]
  },
  "what-it-took": {
    "focus": "50% 50%",
    "before": null,
    "after": 0,
    "initialCompare": false,
    "mode": "wall",
    "versions": [
      {
        "file": "archive-wall",
        "label": [
          "Version wall",
          "Oversigt"
        ],
        "alt": [
          "Six saved Nyhavn versions, arranged in reading order.",
          "Seks gemte Nyhavn-versioner i læserækkefølge."
        ],
        "credit": {
          "title": ["Image and model credits", "Billed- og modelkreditering"],
          "url": "credits.html"
        },
        "fit": true
      },
      {
        "file": "archive-1",
        "label": [
          "0.1",
          "0.1"
        ],
        "alt": [
          "A street in the right style, seen straight on. Pretty at night, but the houses were invented.",
          "En gade i den rigtige stil, set lige forfra. Pæn om natten, men husene var fundet på."
        ],
        "credit": {
          "title": ["Image and model credits", "Billed- og modelkreditering"],
          "url": "credits.html"
        }
      },
      {
        "file": "archive-2",
        "label": [
          "0.2",
          "0.2"
        ],
        "alt": [
          "New angle and the real houses, built from photographs and OpenStreetMap. The sky was still a photo.",
          "Ny vinkel og de rigtige huse, bygget efter fotos og OpenStreetMap. Himlen var stadig et foto."
        ],
        "credit": {
          "title": ["Image and model credits", "Billed- og modelkreditering"],
          "url": "credits.html"
        }
      },
      {
        "file": "archive-3",
        "label": [
          "0.3",
          "0.3"
        ],
        "alt": [
          "The photo is gone. Sky and clouds are computed, the sun stands where it does in Copenhagen, and the first new people have moved in.",
          "Fotoet er væk. Himmel og skyer bliver beregnet, solen står, hvor den står i København, og de første nye mennesker er flyttet ind."
        ],
        "credit": {
          "title": ["Image and model credits", "Billed- og modelkreditering"],
          "url": "credits.html"
        }
      },
      {
        "file": "archive-4",
        "label": [
          "0.4",
          "0.4"
        ],
        "alt": [
          "Flags and parasols hang like cloth, walls have rain marks, and the signs are measured from photos of the street.",
          "Flag og parasoller hænger som stof, murene har spor af regn, og skiltene er målt efter fotos af gaden."
        ],
        "credit": {
          "title": ["Image and model credits", "Billed- og modelkreditering"],
          "url": "credits.html"
        }
      },
      {
        "file": "archive-5",
        "label": [
          "0.5",
          "0.5"
        ],
        "alt": [
          "Faces, eyes and hair were redone. The far end of the canal now shows the buildings and bridges that are there.",
          "Ansigter, øjne og hår er lavet om. For enden af kanalen står nu de bygninger og broer, der er der i virkeligheden."
        ],
        "credit": {
          "title": ["Image and model credits", "Billed- og modelkreditering"],
          "url": "credits.html"
        }
      },
      {
        "file": "archive-6",
        "label": [
          "1.0",
          "1.0"
        ],
        "alt": [
          "First release. The whole picture was searched for faults, the clouds got sharp edges, and Christmas and New Year came along.",
          "Første udgivelse. Hele billedet er gennemgået for fejl, skyerne har fået skarpe kanter, og jul og nytår er kommet med."
        ],
        "credit": {
          "title": ["Image and model credits", "Billed- og modelkreditering"],
          "url": "credits.html"
        }
      }
    ],
    "counts": [
      [
        6,
        "Versions in the site history",
        "Versioner i sidens historik"
      ],
      [
        570,
        "Saved tests, all places",
        "Gemte prøver, alle steder"
      ],
      [
        6,
        "Days with timeline notes",
        "Dage med notater"
      ]
    ],
    "en": [
      [
        "The first street and the released street tell different stories. Look along the row to see when the real buildings, people and details appeared.",
        "Christian kept looking for things that felt wrong. That gave the next round a place to start."
      ],
      [
        "Agents could build and test many changes, but missed things in their own pictures. Repeated faces, invented signs and floating parts made it through early checks.",
        "Photos, saved comparisons and a person looking closely made each correction more specific.",
        "What the agents missed"
      ],
      [
        "Blender and Cycles built and rendered the 3D scenes. Python assembled the parts and prepared the pictures. A Swift tool packaged the dynamic wallpaper.",
        "OpenStreetMap supplied mapped shapes. The credits list the source images, textures and models, including material from Poly Haven and MakeHuman.",
        "Tools and materials"
      ]
    ],
    "da": [
      [
        "Den første gade og den udgivne gade fortæller hver sin historie. Se billederne i rækkefølge, og læg mærke til, hvornår de rigtige huse, mennesker og detaljer kommer til.",
        "Christian blev ved med at se efter det, der føltes forkert. Så havde næste runde et sted at begynde."
      ],
      [
        "Agenterne kunne bygge og prøve mange ændringer, men overså ting i deres egne billeder. Ens ansigter, opdigtede skilte og svævende dele slap forbi de første tjek.",
        "Fotos, gemte sammenligninger og et menneske, der kiggede tæt på, gjorde hver rettelse mere konkret.",
        "Det overså agenterne"
      ],
      [
        "Blender og Cycles byggede og tegnede 3D-scenerne. Python samlede delene og klargjorde billederne. Et værktøj i Swift pakkede den dynamiske baggrund.",
        "OpenStreetMap leverede kortets former. Krediteringen viser kilderne til billeder, overflader og modeller, blandt andet fra Poly Haven og MakeHuman.",
        "Værktøjer og materialer"
      ]
    ]
  },
};
