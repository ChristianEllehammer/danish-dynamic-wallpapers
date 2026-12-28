const storyDepth = {
  "one-sentence": {
    agents: [
      ["Brief", "Min første besked", "I asked for a dynamic Mac wallpaper showing Copenhagen. The agent chose the first skyline and palette.", "Jeg bad om København som baggrund på min Mac. Agenten valgte selv tårnene og farverne."],
      ["Tools", "Fra tegning til fil", "Drawing code made the views. A separate packer put the pictures and the sun positions into one file.", "Et program tegnede billederne. Et andet samlede dem og gemte oplysninger om solens placering i filen."],
      ["Check", "Fra dag til nat", "The first gallery showed the same skyline over a day. That made it easy to inspect the change from daylight to night.", "Jeg kunne se den samme udsigt på forskellige tidspunkter og følge, hvordan den ændrede sig, når det blev mørkt."],
      ["What had to change", "Nyhavn som motiv", "The skyline drew recognisable shapes, but the street was invented. The next brief was to build the actual harbour.", "Jeg valgte Nyhavn til næste forsøg. Denne gang skulle husene langs kanalen med."],
    ],
    modeling: [
      ["Draw the skyline", "Tegningen i browseren", "The Canvas, a drawing surface in the browser, placed buildings, windows, boats and towers in separate drawing passes.", "Programmet tegnede billedet i browseren med Canvas. Huse, vinduer, både og tårne blev tegnet hver for sig."],
      ["Keep the scene in place", "Samme udsigt hele døgnet", "A fixed random seed, the starting value for repeatable variation, kept the same windows and architectural details across the day.", "Vi gav programmet det samme starttal hver gang. Så tegnede det de samme vinduer og detaljer, selv når lyset ændrede sig."],
      ["Draw the light", "Lys på facaderne", "The sun's height selected colours between saved lighting states. Its direction moved the bright side of buildings, and lower light switched on more windows.", "Solens højde styrede farverne. Retningen afgjorde, hvilke facader der fik lys. Flere vinduer lyste, efterhånden som det blev mørkt."],
      ["Make the first reflections", "Spejlingen i vandet", "The illustration redrew parts of the scene into the water with reversed vertical position, blur and broken bands. Later, Blender could let the water reflect the objects themselves.", "Programmet vendte dele af tegningen på hovedet, slørede dem og brød dem op i striber. I Blender kunne vandet senere spejle husene og bådene i selve modellen."],
    ],
  },
  "the-real-place": {
    agents: [
      ["Brief", "Motivet", "Make individual buildings and bridges match Nyhavn from one view.", "Jeg ville have husene og broerne til at ligge, som de gør, når man ser ned langs Nyhavn."],
      ["Tools", "Kort og fotos", "Saved OpenStreetMap outlines gave positions. Street photographs supplied details the map could not show.", "Agenterne fandt husenes omrids på OpenStreetMap. På billeder fra gaden kunne de se, hvordan facaderne så ud."],
      ["Check", "Hus for hus", "Compare the render with references along the same quay. Check the order of façades, rooflines and bridges.", "Vi sammenlignede den samme side af kanalen på fotos og i modellen. Husene, tagene og broerne skulle ligge i den rigtige rækkefølge."],
      ["What was missing", "Detaljer fra gaden", "A map outline was enough for a block, but it gave no reliable window pattern or shopfront.", "Kortet gav grundplanen. Vinduer og butiksfacader måtte vi finde på fotografier."],
    ],
    modeling: [
      ["Map to scene", "Fra kort til model", "Longitude and latitude were converted to metres and turned so one axis runs along the north quay. The camera and the buildings then use the same positions.", "Længde- og breddegraderne blev regnet om til meter. Modellen blev drejet, så den ene akse fulgte den nordlige kaj. Kameraet og husene bruger det samme koordinatsystem."],
      ["Model the near houses", "Husene tæt på", "The front widths come from map outlines. Heights and visible features were measured from photos. Walls, gables and roofs were built piece by piece.", "Kortet gav bredden på facaderne. Højder, vinduer og andre detaljer blev målt på fotos. Vægge, gavle og tage blev bygget hver for sig."],
      ["Model the distance", "Husene længere væk", "Farther buildings use outlines turned into volumes, with repeated windows and roof forms added. The extra detail is concentrated near the camera.", "Længere væk fik husene form efter deres omrids på kortet. Vinduer og tage kunne gentages. De fleste detaljer ligger tæt på kameraet."],
      ["Frame the canal", "Kameraet", "Camera position, field of view, the angle it covers, and vertical shift set how much street and sky the frame includes.", "Kameraets placering, synsvinkel og lodrette forskydning afgør, hvor meget af gaden og himlen der kommer med."],
      ["Set up the water", "Kanalens vand", "The canal uses a water surface with small ripples. Its dark colour, low roughness and limited shine keep the repeated reflections broken.", "Vandfladen er mørk og ret glat, med dæmpet glans. Små krusninger bryder spejlingen."],
    ],
  },
  "look-closer": {
    agents: [
      ["Brief", "Hvad manglede der?", "I spotted the difference between the model and a real street photo. The task was to rebuild the details that identified the place.", "Jeg sammenlignede modellen med et foto fra gaden. På fotoet kunne jeg se de små ting, der manglede på skiltet."],
      ["Tools", "Mål fra fotografier", "The agent used reference photos and a geometry script to replace the guessed sign with measured parts.", "Agenten målte delene på fotos og brugte et script til at tegne dem i modellen."],
      ["Check", "Samme udsnit igen", "Save the same crop before and after the edit so the lettering, shapes and supports can be checked directly.", "Vi gemte samme udsnit før og efter rettelsen. Så kunne vi sammenligne bogstaverne, pynten og ophænget."],
    ],
    modeling: [
      ["Place each outline", "Dragen på væggen", "Photo points were converted to wall coordinates. The dragon outline was given thickness so it casts a shadow like a solid piece.", "Punkterne på fotoet blev overført til den tilsvarende væg i Blender. Dragen fik tykkelse, så den også kaster skygge."],
      ["Build the lettering", "Bogstaverne", "The lettering uses separate shapes, including holes in rounded letters. Thin tubes trace edges where the sign lights up.", "Hvert bogstav har sin egen form, med hul hvor der skal være et. Tynde rør følger de dele af skiltet, der lyser."],
      ["Hang the drum", "Trommens ophæng", "Rings of points make the edges and faces of the drum. Separate supports attach it to the wall and carry the taller metal ornament.", "Trommen er bygget af ringe, der er forbundet med flader. Stænger holder den fast på væggen og bærer metalpynten ovenover."],
      ["Give the paint age", "Slid i pudset", "A shader, the set of rules for how light reacts to a surface, varies plaster colour and roughness. Noise, a repeatable mottled pattern, controls parts of the flaking and wear.", "Farve og ruhed varierer hen over væggen. Et mønster i materialet bestemmer, hvor der er afskallet maling og slid."],
      ["Switch the lights", "Lys i skiltet", "The neon material uses emission, light produced by the surface itself. Its strength follows the lighting control used by nearby shop lights.", "Neonrørene har et selvlysende materiale. Skiltet tændes sammen med lamperne ved butikkerne."],
    ],
  },
  people: {
    agents: [
      ["Brief", "Plads på kajen", "Give the quayside a believable mix of people, with room to move and somewhere to sit.", "Jeg ville have flere forskellige mennesker på kajen, med plads til at gå forbi og steder at sidde."],
      ["Tools", "Ansigter, tøj og pladser", "The build used a library of bodies, faces, clothes and poses. A street plan gave them specific positions.", "Agenterne brugte et bibliotek med kroppe, ansigter, tøj og stillinger. Et kort viste, hvor de kunne stå, gå og sidde."],
      ["What the first check missed", "Det jeg lagde mærke til", "Repeated faces and a floating seated figure remained in a picture I saw. My notes turned both into concrete checks.", "Jeg kunne genkende de samme ansigter flere steder, og en person sad i luften. Det var to ting, vi kunne se efter i næste billede."],
      ["Recheck", "Efter rettelsen", "Render the same part of the quay after the corrections. Check seat contact, gaze and room between figures.", "Vi kiggede på samme udsnit igen. Sad folk faktisk på stolene? Hvor kiggede de hen, og kunne man gå forbi dem?"],
    ],
    modeling: [
      ["Bodies and garments", "Kroppe og tøj", "The people library combines body meshes, surfaces made of connected faces, with selected hairstyles and clothes. Separate material slots let skin, hair and fabric react differently to light.", "Hår og tøj sættes på kroppens 3D-model. Hud, hår og stof har hver sit materiale, så de ser forskellige ud i lyset."],
      ["Shape the faces", "Forskellige ansigter", "The people builder adds combinations of MakeHuman shape targets, saved shifts in the points of a face. Small asymmetries and a repeatable seed give each person the same distinct features in later builds.", "MakeHuman gemmer ændringer af ansigtet som forskydninger af punkter i modellen. Vi kombinerer dem og tilføjer lidt asymmetri. Et fast starttal giver personen samme ansigt i de næste billeder."],
      ["Fit the wardrobe", "Tøjet på kroppen", "The clothes fit the chosen body before recorded movement poses it. Skin under covered clothing can be hidden so it does not poke through the fabric.", "Først tilpasses tøjet kroppen. Derefter får personen en stilling fra en optaget bevægelse. Huden under tøjet kan skjules, så den ikke stikker gennem stoffet."],
      ["Pose and gaze", "Stillinger og hår", "The crowd rebuild selects poses for standing, talking and sitting. Hair uses strand-shaped meshes with a material that stretches the highlight along the strand.", "Personerne kan blandt andet stå, tale sammen eller sidde. Materialet lader glansen følge de enkelte hårstrå."],
      ["Seat measurement", "Hvor sidder personen?", "Chair vertices, the points making up the shape, define the seat. Moving the person into the chair's coordinate system exposes an offset that can be hard to judge in the picture.", "Punkterne i stolens model afgrænser sædet. Når vi måler personens placering i forhold til stolen, kan vi se forskydninger, som er svære at bedømme på billedet."],
      ["Clothes in contact", "Når huden stikker gennem tøjet", "The refit script checks garment surfaces against the body and repairs places where hems tear or skin shows through.", "Et script sammenligner tøjets flader med kroppen og retter kanter, hvor stoffet revner, eller huden kommer til syne."],
      ["Place the crowds", "Fordelingen på kajen", "Positions for walkers, standing groups and café seats are stored separately. Swapping nearby figures helps break repeated heads and outfits.", "Gående, grupper og cafégæster har hver deres pladser. Vi byttede om på nogle af personerne, så ens ansigter og sæt tøj ikke stod tæt på hinanden."],
    ],
  },
  gravity: {
    agents: [
      ["Brief", "Flaget og underlaget", "Make the flag behave like fabric and give standing objects somewhere to rest.", "Flaget skulle hænge som stof. Cykler, mennesker og andre ting skulle have noget at stå på."],
      ["Tools", "Stof og støtte", "The agents used cloth simulation for the flag and scene checks for gaps, supports and objects crossing each other.", "Blender beregnede flagets folder. Et script ledte efter mellemrum under ting og efter dele, der gik ind i hinanden."],
      ["Check", "Se efter i billedet", "The script finds suspect positions. A close crop still decides whether the gap is real and visible.", "Scriptet peger på steder at kigge. I et nærbillede kan vi se, om tingen faktisk svæver, og om det er synligt fra kameraet."],
    ],
    modeling: [
      ["Pin the edge", "Kanten ved stangen", "The flag starts as a grid of small faces. A pinned vertex group, points held in place, keeps the edge attached to the pole.", "Flaget er et net af små flader. Punkterne langs stangen er låst fast, mens resten af stoffet kan bevæge sig."],
      ["Let cloth bend", "Stof og vind", "The cloth script sets mass to 0.12 and stretch and compression stiffness to 40 in Blender. Shear and bend use separate settings. Wind strength and direction change as the calculation runs.", "I Blender blev massen sat til 0,12 og stivheden ved stræk og tryk til 40. Forskydning og bøjning har hver deres indstilling. Vinden skifter styrke og retning under beregningen."],
      ["Stop folds crossing", "Folder i flaget", "Self-collision, the cloth colliding with itself, keeps folds from passing through one another. The build reuses selected shapes from the simulation.", "Blender tjekker, om stoffet rammer sig selv. Så kan folderne lægge sig op ad hinanden. Modellen bruger nogle af de former, der kom ud af beregningen."],
      ["Find the floor", "Hvor er underlaget?", "A ray cast, a line tested against nearby geometry, searches downward from low points on an object. A long gap can reveal unsupported wheels or feet.", "Scriptet tegner en linje ned fra et hjul eller en fod og måler, hvor langt der er til underlaget. Et stort mellemrum kan afsløre noget, der svæver."],
    ],
  },
  "the-sky": {
    agents: [
      ["Brief", "Himmel over kanalen", "The sky should light the scene in the right direction and show weather that looks believable from the canal.", "Skyerne skulle ligne vejr over Nyhavn, og solen skulle lyse fra den retning, den har dér."],
      ["Tools", "To forsøg", "One agent made clouds from volume layers. Another selected freely licensed full-sphere sky photographs.", "Én agent lavede skyerne i Blender. En anden fandt fotos af hele himlen, som vi måtte bruge."],
      ["Check and result", "Samme kamera og tidspunkt", "Compare both in the same scene at the same time. The computed tests looked flatter and less sharp. The photo method kept the more varied shapes.", "Vi sammenlignede de to himle over den samme kanal. På fotografierne var skyernes former skarpere og mere forskellige."],
    ],
    modeling: [
      ["Compute the solar angles", "Hvor står solen?", "Date, time and location give the sun's altitude, its height above the horizon, and azimuth, its compass direction.", "Ud fra dato, klokkeslæt og sted beregner programmet solens højde over horisonten og dens kompasretning."],
      ["Build the computed sky", "Skyer i 3D", "A volume stores density throughout a space. The cloud tests used drifting layers and turbulence to break the edges. The recorded comparison used 14 light samples at 4096 pixels wide, so it was a rough check.", "Programmet fordeler skytætheden i et rum. Lag og bevægelse i luften bryder de jævne kanter. Til den hurtige sammenligning var billederne 4096 pixels brede, og lysberegningen brugte 14 prøver."],
      ["Align the photo sky", "Solen på fotoet", "HDR images store bright and dark values beyond a normal photo. The sky builder rotated the photograph relative to the calculated sun and adjusted cloud colours to the local light.", "Et HDR-foto gemmer flere nuancer i både de lyse og de mørke områder. Vi drejer fotoet efter solens beregnede placering og justerer farven på skyerne."],
      ["Separate light and detail", "Ét billede til lyset og ét til kameraet", "The script writes a whole-sky light map and a sharper view for the camera. It also stores how much direct sunlight passes through the clouds.", "Scriptet laver et kort over lyset fra hele himlen og et skarpere billede til det, kameraet ser. Det gemmer også, hvor meget direkte sollys der går gennem skyerne."],
      ["Use the sky in the water", "Spejlingen i kanalen", "The render uses the whole-sky map for illumination and reflections, so a change to the clouds changes the light on the water as well as the visible sky.", "Himlen bruges både til belysningen og til spejlingen. Når vi skifter skyerne, ændrer lyset på vandet sig også."],
    ],
  },
  fireworks: {
    agents: [
      ["Brief", "Nytår omkring havnen", "Make the fireworks look like launches from streets around the harbour.", "Jeg ville have, at man kunne se raketterne komme fra gaderne omkring havnen."],
      ["Tools", "Gnister og fotos", "The agent first simulated separate sparks. Later versions used adapted cut-outs from credited photos of New Year in Copenhagen.", "Agenten regnede først de enkelte gnister ud. Senere klippede vi fyrværkeri ud af fotos fra nytår i København. Fotograferne står på siden med billedkilder."],
      ["What failed", "Det lignede et show", "Evenly spaced, round bursts looked like a planned show. Some bright trails also ended abruptly at the edge of a cut-out.", "Runde brag med samme afstand imellem lignede et planlagt show. Nogle af de lyse spor stoppede brat ved kanten af fotoudklippet."],
      ["Check", "Billeder fra midnat", "Judge the midnight crops from the same camera. Look at where the launches start, how the trails fade and how the smoke reads.", "Vi sammenlignede udsnit fra samme kamera. Vi så efter, hvor raketterne kom fra, hvordan sporene tonede ud, og hvor røgen lå."],
    ],
    modeling: [
      ["Trace the sparks", "Gnisterne i luften", "Gravity pulls the simulated sparks down. Air drag slows them and wind shifts them. The render shows ribbons along parts of their paths, like trails in a long exposure.", "Tyngdekraften trækker gnisterne ned, luften bremser dem, og vinden skubber til dem. De får lysende spor, som man kan se på et foto med lang lukkertid."],
      ["Place firework cards", "Fotoudklip i 3D", "A card is a flat surface facing the camera. Each selected burst gets a card with a transparent background, a position, depth and scale.", "Et brag er et udklip med gennemsigtig baggrund på en flade vendt mod kameraet. Hver flade har sin egen placering, afstand og størrelse."],
      ["Put roofs in front", "Spor bag husene", "The camera ray places the burst in the scene. Real geometry in front of it hides parts of a trail, so launches can disappear behind the roofs.", "En sigtelinje fra kameraet hjælper med at placere braget. Bygningerne dækker den del af sporet, der ligger bag tagene."],
      ["Light the scene", "Når bragene lyser op", "The photo card glows from its own material. Separate point lights supply local flashes in the scene, and finishing adjusts how bright the smoke and background look.", "Fotoudklippet lyser selv. Små lyskilder giver korte blink i resten af billedet. Til sidst justerer vi, hvor lys røgen og himlen ser ud."],
      ["Soften the cut edge", "Spor uden en hård kant", "A later repair measures bright pixels near the outline and tapers the ends at different lengths. That makes a sharp crop edge less visible.", "Et script finder de lyse spor tæt på kanten af udklippet. Det toner dem ud over forskellige længder, så enderne ligger forskudt."],
    ],
  },
  life: {
    agents: [
      ["Brief", "Det der sker på gaden", "Show how the place is used through boats, public transport, birds and tracks.", "Jeg ville have både ved kajen, trafik på broen og fugle over vandet. I sneen skulle man kunne se, hvor folk havde gået."],
      ["Tools", "Bus, fugle og spor", "Component scripts built the harbour details, bus and birds. Another placed footprint and bicycle-track maps after the people were in position.", "Havnedetaljer, bus og fugle blev lavet med hver deres script. Et andet lagde fodspor og cykelspor på, efter at folk var sat ind."],
      ["Check", "Se hele billedet", "Review each part up close and then in its place in the whole render. A bird or bus that reads in a crop can vanish in the full view.", "Vi kiggede først tæt på. Bagefter gik vi tilbage til hele udsigten for at se, om bussen eller fuglen stadig kunne ses."],
    ],
    modeling: [
      ["Boat contact and water", "Både ved kajen", "Railings and fenders follow the hull, and mooring lines connect to the quay. A ripple mesh, a small shaped surface, breaks the reflected light near the waterline.", "Ræling og fendere følger skroget, og fortøjningerne går ind til kajen. Små bølger bryder spejlingen lige ved båden."],
      ["The bus", "Bussen på broen", "The bus is scaled and placed against the bridge geometry. The build gives the object its own time visibility, so the position can differ across images.", "Bussen er tilpasset broens størrelse. Dens placering og synlighed kan ændre sig fra billede til billede."],
      ["Daylight birds", "Fugle over vandet", "Bird meshes have different poses for flight, rest and water. The build can orient a bird to the quay and hide it in frames where it should be absent.", "Der er forskellige modeller til fugle, der flyver, hviler eller ligger på vandet. Fuglene kan vendes efter kajen og vises på bestemte tidspunkter."],
      ["Height in the snow", "Fodspor i sneen", "A height map, an image whose brightness stands for surface height, shows where footprints press down. Another map records grey slush and exposed stone.", "Et højdekort bruger lyse og mørke felter til at vise, hvor sneen er trykket ned. Et andet kort markerer sjap og de steder, hvor fliserne er synlige."],
      ["Track direction", "Spor efter folk", "The track script reads positions and facing directions. Walkers leave a trail behind them, while standing figures receive marks around the feet.", "Programmet bruger placeringen og retningen på hver person. De gående får en sti bag sig, og de stående får mærker omkring fødderne."],
    ],
  },
  "the-team": {
    agents: [
      ["Brief", "Fra min kommentar til en opgave", "I point out what looks wrong in the picture. The coordinator aims the task at an object and a check the builder can repeat.", "Jeg peger på noget i billedet. Agenten, der holder styr på arbejdet, beskriver, hvilken del der skal rettes, og hvordan vi kan tjekke den bagefter."],
      ["Tools", "Samme udgave af modellen", "Agents used local scripts, reference pictures, a shared scene and a render queue. A file fingerprint identifies the approved inputs to a job.", "Agenterne brugte de samme fotos og den samme 3D-scene. Et fingeraftryk af filen angav, præcis hvilken udgave computeren skulle bruge til billedet."],
      ["Check", "Se på samme sted igen", "A checker reviews the new crop against the reported fault. I still decide whether the result feels right.", "En anden agent ser efter i det nye udsnit. Jeg kigger også selv på det, når billedet kommer tilbage."],
      ["What gets sent back", "En tur mere", "A successful render is only a completed picture. If the scene still has the fault, the picture goes back with a specific place to inspect.", "Hvis problemet stadig er synligt, sender vi billedet tilbage og markerer, hvor der skal kigges."],
    ],
    modeling: [
      ["Scripted inputs", "Scripts i rækkefølge", "Each component is a repeatable build step with its own inputs. The planned order keeps changes that depend on another part, such as prints after people, in a consistent place.", "Hver del af modellen laves med et script, som kan køres igen. Rækkefølgen betyder noget. Personerne skal eksempelvis stå på deres pladser, før programmet lægger fodspor."],
      ["Exact file identity", "Hvilken fil bygger vi på?", "A hash, a short fingerprint of a file's contents, is compared before the approved scene is assembled. This catches an older component with the same filename.", "En hash fungerer som fingeraftryk for filen. Programmet tjekker den, før scenen samles. Så opdager det også en ældre fil med samme navn."],
      ["Queue and worker", "Billeder i kø", "The render queue gives a worker the build and frame to render. A PC with a graphics card does the main work and an idle second computer can help.", "Hver opgave i køen angiver scenen og det tidspunkt, der skal tegnes. Det meste kører på en pc med grafikkort. En anden computer kan tage over, når den har tid."],
      ["Compare like with like", "Sammenlign samme udsnit", "A new scene or finishing pass can be compared using the same camera, time and crop. That is how the reviewer can see whether the intended repair changed the right thing.", "Vi holder kamera, tidspunkt og udsnit fast, når vi sammenligner en ny model eller en ny efterbehandling med den forrige."],
    ],
  },
  "the-fault-hunt": {
    agents: [
      ["Brief", "Fejl, man kun ser tæt på", "Find defects that still show when someone looks closely at the wallpaper.", "Vi ledte efter noget af det, man opdager, når baggrunden fylder hele skærmen."],
      ["Tools", "Billedet i felter", "A script made a grid and enlarged crops. Another set of eyes inspected the pictures and described exactly where to look.", "Et program lavede forstørrede udsnit. En anden agent så dem igennem og skrev, hvor den fandt noget."],
      ["What failed", "Tagstenen foran glasset", "The wider review let a window overlap escape notice. The new crop exposed where the lower glass met the roof.", "Vinduet så fint ud i det store billede. I udsnittet kunne man se, at tagstenene lå foran den nederste del af glasset."],
      ["Check", "Tilbage til samme felt", "Record the crop, make the smallest scene repair and reopen the same crop for a direct comparison.", "Vi gemte udsnittet, rettede modellen og lavede samme udsnit igen for at sammenligne."],
    ],
    modeling: [
      ["Samples and grain", "Lysberegning og billedstøj", "A sample is one light calculation contributing to a pixel. The joint New Year build asked for up to 128 samples in the brighter slots and 160 in the darker slots. Adaptive sampling stops earlier where the estimate is already clean.", "Hver prøve bidrager til lysberegningen for en pixel. Nytårsbillederne brugte op til 128 prøver i de lysere billeder og 160 i de mørkere. Beregningen kan stoppe tidligere i områder, hvor støjen allerede er lav."],
      ["Noise removal", "Filter mod støj", "Cycles uses a denoiser, a filter that reduces random grain. A sharp edge missing from the model still needs a geometry repair.", "Cycles har et filter mod billedstøj. Hvis en kant mangler i selve modellen, skal den bygges ind, før billedet laves igen."],
      ["Separate image passes", "Lys og skygger i egne lag", "Render passes store different parts of the light or scene. The finishing script can change shadows and sky colour without rebuilding the houses.", "Billedet gemmes i flere lag. Så kan efterbehandlingen ændre skygger eller himmelfarve, mens husene bliver stående som før."],
      ["Tile by pixel coordinates", "Udsnit på nøjagtig samme sted", "The crop tool uses exact image offsets, not approximate zoom. It doubles each crop for inspection and skips sheets with almost no detail.", "Programmet bruger faste pixelkoordinater. Det viser udsnittene i dobbelt størrelse og springer dem over, hvis der næsten ingen detaljer er."],
      ["Make room for the glass", "Plads til ruden", "The roof repair separates the dormer's lower glass from the tiles with a board and sill. The saved before and after views show the overlap and the clearance.", "Et bræt og en sålbænk skiller ruden i kvisten fra tagstenene. Før- og efterbilledet viser, hvor tagstenene gik ind over glasset."],
    ],
  },
  "one-day": {
    agents: [
      ["Brief", "Et døgn i samme fil", "Put a whole day's changing daylight into a file the Mac can use.", "Jeg ville have billeder fra hele døgnet i én fil, som Mac kan bruge som baggrund."],
      ["Tools", "Tidspunkter og filformat", "A sun-position script supplies render times and a Swift packer writes a HEIC image collection with solar data.", "Et program beregner tidspunkterne ud fra solen. Et værktøj skrevet i Swift samler billederne og oplysningerne om solen i en HEIC-fil."],
      ["Check", "Åbn filen igen", "Open the completed file again. Check picture order, size and sun values against the render inputs.", "Vi åbner den færdige fil og sammenligner billedrækkefølge, opløsning og solens position med tallene fra billedberegningen."],
      ["Watch the transitions", "Når lyset skifter hurtigt", "Sunrise and dusk can move quickly. Inspect the neighbours of each slot for a jarring change that a single picture would not show.", "Vi ser på billederne lige før og efter solopgang og skumring. Et brat skift er let at overse, når man ser ét billede ad gangen."],
    ],
    modeling: [
      ["Choose the times", "Flere billeder ved solopgang", "The sun script searches a day's calculated solar path for selected heights before and after noon. This places more pictures near fast changes in light.", "Programmet finder tidspunkter, hvor solen når bestemte højder før og efter middag. Så ligger billederne tættere på hinanden, når lyset skifter hurtigt."],
      ["Keep the lens fixed", "Samme udsigt", "The camera and composition stay the same between frames. The render changes the sun, sky and objects that are tied to the time of day.", "Kameraet står stille. Sol, himmel og de ting, der afhænger af tidspunktet, kan skifte mellem billederne."],
      ["Embed the solar table", "Solens placering i filen", "The HEIC collection contains a solar metadata table, data stored with the images. It maps an image index to sun height and bearing.", "Sammen med billederne gemmer HEIC-filen en tabel, der knytter hvert billednummer til solens højde og kompasretning."],
      ["Read the collection back", "Tjek af den færdige fil", "ImageIO opens each encoded picture and its metadata. The release checker also compares reduced copies against the source to detect a swapped or wrong image.", "ImageIO læser billederne og deres metadata tilbage fra filen. Programmet sammenligner små kopier med originalerne for at opdage forkerte eller ombyttede billeder."],
    ],
  },
  "what-it-took": {
    agents: [
      ["Brief", "Gem det vi prøvede", "Preserve enough intermediate pictures to show how the scene changed.", "Jeg har gemt prøvebillederne, så man kan se, hvad der ændrede sig fra den ene udgave til den næste."],
      ["Tools", "Fra model til baggrund", "Build scripts make geometry and materials, render scripts make images, and a separate packer produces the wallpaper. Keeping the stages separate makes a change easier to trace.", "Først bliver modellen og dens materialer lavet. Et andet program laver billederne. Til sidst samler et tredje dem i Mac-filformatet. Så kan vi følge, hvor en ændring blev lavet."],
      ["What people caught", "Det jeg kunne se", "Technical checks can find geometry problems. A person still had to say when a correct-looking sign, face or firework felt wrong for the place.", "Programmerne kan måle for eksempel afstand til en stol. Jeg kunne også se, når et ansigt, et skilt eller fyrværkeriet virkede forkert i billedet."],
      ["Check the records", "Det der er gemt", "Use named sets and documented dates. When a missing test cannot be reconstructed, count the pictures that actually survive.", "Hver serie i arkivet har et navn og en dato. Antallet er de billeder, der stadig ligger i arkivet."],
    ],
    modeling: [
      ["Implement in layers", "Billederne i arkivet", "The wall separates named render sets by their documented changes. The times within each set reuse the same view to make lighting and detail changes comparable.", "Hver serie er én udgave af modellen. Inden for serien bliver kameraet stående, så man kan sammenligne lyset og detaljerne på forskellige tidspunkter."],
      ["Render geometry and light", "Lys fra himlen og husene", "Blender stores the scene and materials. Cycles traces light paths, which lets boats, façades and the sky affect what the water reflects.", "Blender gemmer modellen og materialerne. Cycles beregner, hvordan lyset bevæger sig, blandt andet fra huse, både og himmel ned i vandets spejling."],
      ["Reuse the raw render", "Brug samme billede igen", "An EXR is a file that keeps a wide range of light values. A later exposure, colour or shadow adjustment can use the same raw render.", "EXR-filen gemmer mange flere lysværdier end et almindeligt billede. Vi kan bruge den samme fil til at justere farver, eksponering eller skygger senere."],
      ["Keep sources with the work", "Billeder og kilder", "The archive and credit records distinguish the project's own renders from third-party textures, sky photos and models used inside them.", "På siden med billedkilder står der, hvilke fotos, materialer og modeller fra andre der er brugt i mine billeder."],
    ],
  },
};
