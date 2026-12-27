const storyDepth = {
  "one-sentence": {
    agents: [
      ["Brief", "Opgave", "Christian asked for a dynamic Mac wallpaper showing Copenhagen. The agent chose the first skyline and palette.", "Christian bad om en dynamisk Mac-baggrund med København. Agenten valgte den første silhuet og farvepalet."],
      ["Tools", "Værktøjer", "Drawing code made the views. A separate packer put the pictures and the sun positions into one file.", "Tegnekode lavede billederne. Et andet værktøj samlede billederne og solens positioner i én fil."],
      ["Check", "Tjek", "The first gallery showed the same skyline over a day. That made it easy to inspect the change from daylight to night.", "Det første galleri viste samme silhuet gennem et døgn. Så var det muligt at tjekke skiftet fra dag til nat."],
      ["What had to change", "Det måtte ændres", "The skyline drew recognisable shapes, but the street was invented. The next brief was to build the actual harbour.", "Silhuetten havde genkendelige former, men gaden var opdigtet. Næste opgave var at bygge den rigtige havn."],
    ],
    modeling: [
      ["Draw the skyline", "Tegn silhuetten", "The Canvas, a drawing surface in the browser, placed buildings, windows, boats and towers in separate drawing passes.", "Canvas, en tegneflade i browseren, placerede bygninger, vinduer, både og tårne i særskilte tegnetrin."],
      ["Keep the scene in place", "Hold motivet på plads", "A fixed random seed, the starting value for repeatable variation, kept the same windows and architectural details across the day.", "Et fast tilfældighedsfrø, en startværdi for gentagelig variation, gav de samme vinduer og bygningsdetaljer gennem døgnet."],
      ["Draw the light", "Tegn lyset", "The sun's height selected colours between saved lighting states. Its direction moved the bright side of buildings, and lower light switched on more windows.", "Solens højde valgte farver mellem gemte lystilstande. Retningen flyttede bygningernes lyse side, og når lyset faldt, tændte flere vinduer."],
      ["Make the first reflections", "Lav de første spejlinger", "The illustration redrew parts of the scene into the water with reversed vertical position, blur and broken bands. Later, Blender could let the water reflect the objects themselves.", "Tegningen spejlvendte dele af motivet i vandet og lagde sløring og brudte bånd på. Senere kunne Blender lade vandet spejle objekterne selv."],
    ],
  },
  "the-real-place": {
    agents: [
      ["Brief", "Opgave", "Make individual buildings and bridges match Nyhavn from one view.", "Få de enkelte huse og broer til at passe med Nyhavn fra én vinkel."],
      ["Tools", "Værktøjer", "Saved OpenStreetMap outlines gave positions. Street photographs supplied details the map could not show.", "Gemte omrids fra OpenStreetMap gav placeringerne. Gadefotos viste detaljer, som kortet ikke kunne vise."],
      ["Check", "Tjek", "Compare the render with references along the same quay. Check the order of façades, rooflines and bridges.", "Sammenlign billedet med fotos langs samme kaj. Tjek rækkefølgen af facader, taglinjer og broer."],
      ["What was missing", "Det manglede", "A map outline was enough for a block, but it gave no reliable window pattern or shopfront.", "Kortets omrids var nok til en bygningsblok, men gav hverken et sikkert vinduesmønster eller en butiksfacade."],
    ],
    modeling: [
      ["Map to scene", "Fra kort til scene", "Longitude and latitude were converted to metres and turned so one axis runs along the north quay. The camera and the buildings then use the same positions.", "Længde- og breddegrader blev omsat til meter og drejet, så én akse følger nordkajen. Kamera og bygninger bruger derefter de samme placeringer."],
      ["Model the near houses", "Byg de nære huse", "The front widths come from map outlines. Heights and visible features were measured from photos. Walls, gables and roofs were built piece by piece.", "Facadernes bredder kommer fra kortets omrids. Højder og synlige træk blev målt på fotos. Vægge, gavle og tage blev bygget stykke for stykke."],
      ["Model the distance", "Byg baggrunden", "Farther buildings use outlines turned into volumes, with repeated windows and roof forms added. The extra detail is concentrated near the camera.", "Fjernere bygninger bruger omrids gjort til rumlige former med gentagne vinduer og tagformer. De ekstra detaljer er samlet nær kameraet."],
      ["Frame the canal", "Indram kanalen", "Camera position, field of view, the angle it covers, and vertical shift set how much street and sky the frame includes.", "Kameraets placering, synsfelt, vinklen det dækker, og lodrette forskydning afgør, hvor meget gade og himmel billedet rummer."],
      ["Set up the water", "Byg vandet", "The canal uses a water surface with small ripples. Its dark colour, low roughness and limited shine keep the repeated reflections broken.", "Kanalen bruger en vandflade med små bølger. Den mørke farve, lave ruhed og dæmpede glans holder spejlingerne brudte."],
    ],
  },
  "look-closer": {
    agents: [
      ["Brief", "Opgave", "Christian spotted the difference between the model and a real street photo. The task was to rebuild the details that identified the place.", "Christian så forskellen mellem modellen og et foto af gaden. Opgaven blev at bygge de detaljer, der gjorde stedet genkendeligt."],
      ["Tools", "Værktøjer", "The agent used reference photos and a geometry script to replace the guessed sign with measured parts.", "Agenten brugte fotos og et script til at erstatte det omtrentlige skilt med opmålte dele."],
      ["Check", "Tjek", "Save the same crop before and after the edit so the lettering, shapes and supports can be checked directly.", "Gem det samme udsnit før og efter rettelsen, så bogstaver, former og ophæng kan sammenlignes direkte."],
    ],
    modeling: [
      ["Place each outline", "Placér hvert omrids", "Photo points were converted to wall coordinates. The dragon outline was given thickness so it casts a shadow like a solid piece.", "Punkter fra fotos blev omsat til koordinater på væggen. Dragens omrids fik tykkelse, så det kaster skygge som en fast del."],
      ["Build the lettering", "Byg bogstaverne", "The lettering uses separate shapes, including holes in rounded letters. Thin tubes trace edges where the sign lights up.", "Bogstaverne består af særskilte former, også hullerne i runde bogstaver. Tynde rør følger de kanter, hvor skiltet lyser."],
      ["Hang the drum", "Hæng trommen op", "Rings of points make the edges and faces of the drum. Separate supports attach it to the wall and carry the taller metal ornament.", "Ringe af punkter danner trommens kanter og flader. Særskilte stænger fæstner den til væggen og bærer metalpynten."],
      ["Give the paint age", "Giv malingen alder", "A shader, the set of rules for how light reacts to a surface, varies plaster colour and roughness. Noise, a repeatable mottled pattern, controls parts of the flaking and wear.", "En shader, reglerne for hvordan lys rammer en flade, varierer pudsets farve og ruhed. En gentagelig støjstruktur styrer dele af afskalningen og sliddet."],
      ["Switch the lights", "Skift lyset", "The neon material uses emission, light produced by the surface itself. Its strength follows the lighting control used by nearby shop lights.", "Neonmaterialet bruger emission, lys fra selve overfladen. Styrken følger den lysstyring, som også bruges til de nærliggende butikslamper."],
    ],
  },
  people: {
    agents: [
      ["Brief", "Opgave", "Give the quayside a believable mix of people, with room to move and somewhere to sit.", "Få kajen til at se ud, som om forskellige mennesker bruger den, med plads til at gå og sidde."],
      ["Tools", "Værktøjer", "The build used a library of bodies, faces, clothes and poses. A street plan gave them specific positions.", "Bygget brugte et bibliotek af kroppe, ansigter, tøj og stillinger. Gadeplanen gav dem bestemte pladser."],
      ["What the first check missed", "Det overså det første tjek", "Repeated faces and a floating seated figure remained in a picture Christian saw. His notes turned both into concrete checks.", "Ens ansigter og en svævende person var stadig synlige på et billede, Christian så. Hans noter gjorde begge fejl konkrete at tjekke."],
      ["Recheck", "Tjek igen", "Render the same part of the quay after the corrections. Check seat contact, gaze and room between figures.", "Lav et nyt billede af samme kajudsnit efter rettelserne. Tjek sædekontakt, blikretning og plads mellem figurerne."],
    ],
    modeling: [
      ["Bodies and garments", "Kroppe og tøj", "The people library combines body meshes, surfaces made of connected faces, with selected hairstyles and clothes. Separate material slots let skin, hair and fabric react differently to light.", "Personbiblioteket kombinerer kropsmodeller, flader af sammenhængende polygoner, med udvalgte frisurer og tøj. Hver materialetype kan reagere forskelligt på lys."],
      ["Shape the faces", "Form ansigterne", "The people builder adds combinations of MakeHuman shape targets, saved shifts in the points of a face. Small asymmetries and a repeatable seed give each person the same distinct features in later builds.", "Personprogrammet kombinerer MakeHuman-formmål, gemte forskydninger af punkter i ansigtet. Små skævheder og en gentagelig startværdi giver personen de samme særtræk i senere udgaver."],
      ["Fit the wardrobe", "Tilpas garderoben", "The clothes fit the chosen body before recorded movement poses it. Skin under covered clothing can be hidden so it does not poke through the fabric.", "Tøjet tilpasses den valgte krop, før optaget bevægelse giver den en stilling. Hud under tøjet kan skjules, så den ikke stikker igennem stoffet."],
      ["Pose and gaze", "Stilling og blik", "The crowd rebuild selects poses for standing, talking and sitting. Hair uses strand-shaped meshes with a material that stretches the highlight along the strand.", "Programmet vælger stillinger til stående, talende og siddende personer. Håret bruger modeller af hårstrå med et materiale, der strækker glansen langs strået."],
      ["Seat measurement", "Opmål sædet", "Chair vertices, the points making up the shape, define the seat. Moving the person into the chair's coordinate system exposes an offset that can be hard to judge in the picture.", "Stolens knudepunkter, de punkter formen er bygget af, afgrænser sædet. I stolens eget koordinatsystem kan man se en skæv placering, der er svær at vurdere i billedet."],
      ["Clothes in contact", "Tøj tæt på kroppen", "The refit script checks garment surfaces against the body and repairs places where hems tear or skin shows through.", "Tilpasningsscriptet tjekker tøjets flader mod kroppen og reparerer steder, hvor kanten revner eller huden stikker gennem stoffet."],
      ["Place the crowds", "Placér grupperne", "Positions for walkers, standing groups and café seats are stored separately. Swapping nearby figures helps break repeated heads and outfits.", "Pladser til gående, stående grupper og cafégæster gemmes hver for sig. Et bytte mellem personer tæt på hinanden kan bryde gentagne ansigter og tøj."],
    ],
  },
  gravity: {
    agents: [
      ["Brief", "Opgave", "Make the flag behave like fabric and give standing objects somewhere to rest.", "Få flaget til at opføre sig som stof, og giv tingene noget at stå på."],
      ["Tools", "Værktøjer", "The agents used cloth simulation for the flag and scene checks for gaps, supports and objects crossing each other.", "Agenterne brugte en stofberegning til flaget og et scenetjek til mellemrum, støtte og ting, der trænger ind i hinanden."],
      ["Check", "Tjek", "The script finds suspect positions. A close crop still decides whether the gap is real and visible.", "Scriptet finder mistænkelige placeringer. Et tæt udsnit viser, om mellemrummet er reelt og synligt."],
    ],
    modeling: [
      ["Pin the edge", "Fastgør kanten", "The flag starts as a grid of small faces. A pinned vertex group, points held in place, keeps the edge attached to the pole.", "Flaget starter som et net af små flader. En fastlåst gruppe af punkter holder kanten ved stangen."],
      ["Let cloth bend", "Lad stoffet bøje", "The cloth script sets mass to 0.12 and stretch and compression stiffness to 40 in Blender. Shear and bend use separate settings. Wind strength and direction change as the calculation runs.", "Stofprogrammet sætter massen til 0,12 og stivheden ved stræk og kompression til 40 i Blender. Forskydning og bøjning har egne indstillinger. Vindens styrke og retning skifter undervejs."],
      ["Stop folds crossing", "Hold folderne adskilt", "Self-collision, the cloth colliding with itself, keeps folds from passing through one another. The build reuses selected shapes from the simulation.", "Selvkollision betyder, at stoffet kan støde mod sig selv. Så går folderne ikke gennem hinanden. Scenen genbruger udvalgte former fra beregningen."],
      ["Find the floor", "Find underlaget", "A ray cast, a line tested against nearby geometry, searches downward from low points on an object. A long gap can reveal unsupported wheels or feet.", "En stråletest sender en linje mod den nærmeste geometri. Her peger den ned fra objektets lave punkter. Et langt stykke uden træf kan afsløre hjul eller fødder uden støtte."],
    ],
  },
  "the-sky": {
    agents: [
      ["Brief", "Opgave", "The sky should light the scene in the right direction and show weather that looks believable from the canal.", "Himlen skulle lyse fra den rigtige retning og vise vejr, der så troværdigt ud fra kanalen."],
      ["Tools", "Værktøjer", "One agent made clouds from volume layers. Another selected freely licensed full-sphere sky photographs.", "Én agent byggede skyer som rumlige lag. En anden valgte frit licenserede fotos af hele himmelkuglen."],
      ["Check and result", "Tjek og resultat", "Compare both in the same scene at the same time. The computed tests looked flatter and less sharp. The photo method kept the more varied shapes.", "Sammenlign begge i samme scene og på samme tidspunkt. De beregnede prøver så fladere og blødere ud. Fotoskyerne beholdt de mere varierede former."],
    ],
    modeling: [
      ["Compute the solar angles", "Beregn solens vinkler", "Date, time and location give the sun's altitude, its height above the horizon, and azimuth, its compass direction.", "Dato, tid og sted giver solens højde over horisonten og azimut, dens kompasretning."],
      ["Build the computed sky", "Byg den beregnede himmel", "A volume stores density throughout a space. The cloud tests used drifting layers and turbulence to break the edges. The recorded comparison used 14 light samples at 4096 pixels wide, so it was a rough check.", "Et volumen beskriver tætheden gennem et rum. Skyprøverne brugte drivende lag og lufturo til at bryde kanterne. Den gemte sammenligning brugte 14 lysprøver i en bredde på 4096 pixels, så det var et groft tjek."],
      ["Align the photo sky", "Ret fotohimlen ind", "HDR images store bright and dark values beyond a normal photo. The sky builder rotated the photograph relative to the calculated sun and adjusted cloud colours to the local light.", "HDR-billeder gemmer lys- og mørkeværdier ud over et almindeligt foto. Himlen blev drejet efter den beregnede sol, og skyernes farver blev tilpasset lyset."],
      ["Separate light and detail", "Adskil lys og detalje", "The script writes a whole-sky light map and a sharper view for the camera. It also stores how much direct sunlight passes through the clouds.", "Scriptet skriver et lyskort for hele himlen og en skarpere visning til kameraet. Det gemmer også, hvor meget direkte sollys der passerer gennem skyerne."],
      ["Use the sky in the water", "Brug himlen i vandet", "The render uses the whole-sky map for illumination and reflections, so a change to the clouds changes the light on the water as well as the visible sky.", "Billedet bruger hele himlens kort til lys og spejlinger. Når skyerne ændrer sig, ændrer både lyset i vandet og den synlige himmel sig."],
    ],
  },
  fireworks: {
    agents: [
      ["Brief", "Opgave", "Make the fireworks look like launches from streets around the harbour.", "Få fyrværkeriet til at ligne opsendelser fra gaderne omkring havnen."],
      ["Tools", "Værktøjer", "The agent first simulated separate sparks. Later versions used adapted cut-outs from credited photos of New Year in Copenhagen.", "Agenten beregnede først enkelte gnister. Senere blev der brugt bearbejdede og krediterede udklip fra københavnske nytårsfotos."],
      ["What failed", "Det gik galt", "Evenly spaced, round bursts looked like a planned show. Some bright trails also ended abruptly at the edge of a cut-out.", "Jævnt fordelte, runde brag lignede et planlagt show. Nogle lyse spor stoppede også brat ved kanten af et udklip."],
      ["Check", "Tjek", "Judge the midnight crops from the same camera. Look at where the launches start, how the trails fade and how the smoke reads.", "Bedøm midnatsudsnit fra samme kamera. Se, hvor opsendelserne starter, hvordan sporene dør ud, og hvordan røgen ser ud."],
    ],
    modeling: [
      ["Trace the sparks", "Følg gnisterne", "Gravity pulls the simulated sparks down. Air drag slows them and wind shifts them. The render shows ribbons along parts of their paths, like trails in a long exposure.", "Tyngden trækker de beregnede gnister ned. Luftmodstand bremser dem, og vind flytter dem. Billedet viser bånd langs deres baner som spor ved lang eksponering."],
      ["Place firework cards", "Placér fyrværkeriets flader", "A card is a flat surface facing the camera. Each selected burst gets a card with a transparent background, a position, depth and scale.", "Et kort er en flad overflade vendt mod kameraet. Hvert valgt brag får en flade med gennemsigtig baggrund, placering, afstand og størrelse."],
      ["Put roofs in front", "Læg tagene foran", "The camera ray places the burst in the scene. Real geometry in front of it hides parts of a trail, so launches can disappear behind the roofs.", "En linje fra kameraet bruges til at placere braget. Bygningernes former skjuler de dele af sporet, der ligger bag tagene."],
      ["Light the scene", "Lys scenen op", "The photo card glows from its own material. Separate point lights supply local flashes in the scene, and finishing adjusts how bright the smoke and background look.", "Fotofladen lyser med sit eget materiale. Særskilte punktlys giver lokale blink i scenen. Efterbehandlingen justerer, hvor lys røg og baggrund ser ud."],
      ["Soften the cut edge", "Blødgør den klippede kant", "A later repair measures bright pixels near the outline and tapers the ends at different lengths. That makes a sharp crop edge less visible.", "En senere rettelse måler lyse pixels nær omridset og toner enderne ud i forskellige længder. Så ses den skarpe klippekant mindre."],
    ],
  },
  life: {
    agents: [
      ["Brief", "Opgave", "Show how the place is used through boats, public transport, birds and tracks.", "Vis stedet i brug med både, offentlig transport, fugle og spor."],
      ["Tools", "Værktøjer", "Component scripts built the harbour details, bus and birds. Another placed footprint and bicycle-track maps after the people were in position.", "Delprogrammer byggede havnedetaljer, bus og fugle. Et andet lagde fodspor og cykelspor, efter at menneskene var placeret."],
      ["Check", "Tjek", "Review each part up close and then in its place in the whole render. A bird or bus that reads in a crop can vanish in the full view.", "Tjek hver del tæt på og derefter på dens plads i hele billedet. En tydelig fugl eller bus i et udsnit kan forsvinde i helheden."],
    ],
    modeling: [
      ["Boat contact and water", "Båden i vandet", "Railings and fenders follow the hull, and mooring lines connect to the quay. A ripple mesh, a small shaped surface, breaks the reflected light near the waterline.", "Ræling og fendere følger skroget, og fortøjninger når ind til kajen. En lille bølgeflade bryder det spejlede lys ved vandlinjen."],
      ["The bus", "Bussen", "The bus is scaled and placed against the bridge geometry. The build gives the object its own time visibility, so the position can differ across images.", "Bussen skaleres og placeres i forhold til broens geometri. Bygget styrer, hvornår objektet ses, så placeringen kan ændres mellem billederne."],
      ["Daylight birds", "Fugle om dagen", "Bird meshes have different poses for flight, rest and water. The build can orient a bird to the quay and hide it in frames where it should be absent.", "Fuglemodellerne har forskellige stillinger til flugt, hvile og vand. Bygget kan vende en fugl efter kajen og skjule den i de billeder, hvor den ikke skal være der."],
      ["Height in the snow", "Højde i sneen", "A height map, an image whose brightness stands for surface height, shows where footprints press down. Another map records grey slush and exposed stone.", "Et højdekort er et billede, hvor lysstyrken står for overfladens højde. Det viser, hvor fodspor trykker ned. Et andet kort registrerer grå sjap og blotlagt sten."],
      ["Track direction", "Sporenes retning", "The track script reads positions and facing directions. Walkers leave a trail behind them, while standing figures receive marks around the feet.", "Sporprogrammet læser personernes placering og retning. Gående efterlader en række bag sig, mens stående får mærker omkring fødderne."],
    ],
  },
  "the-team": {
    agents: [
      ["Brief", "Opgave", "Christian's visual note identifies the symptom. The coordinator aims the task at an object and a check the builder can repeat.", "Christians billednote viser symptomet. Tovholderen retter opgaven mod et objekt og et tjek, som byggeren kan gentage."],
      ["Tools", "Værktøjer", "Agents used local scripts, reference pictures, a shared scene and a render queue. A file fingerprint identifies the approved inputs to a job.", "Agenterne brugte scripts, referencebilleder, en fælles scene og en kø. Et filfingeraftryk identificerer de godkendte dele til jobbet."],
      ["Check", "Tjek", "A checker reviews the new crop against the reported fault. Christian still decides whether the result feels right.", "En kontrollør sammenligner det nye udsnit med den fundne fejl. Christian vurderer stadig, om resultatet ser rigtigt ud."],
      ["What gets sent back", "Det sendes tilbage", "A successful render is only a completed picture. If the scene still has the fault, the picture goes back with a specific place to inspect.", "En vellykket billedberegning giver et færdigt billede. Hvis scenen stadig har fejlen, sendes billedet tilbage med et bestemt sted at undersøge."],
    ],
    modeling: [
      ["Scripted inputs", "Scripts som byggedele", "Each component is a repeatable build step with its own inputs. The planned order keeps changes that depend on another part, such as prints after people, in a consistent place.", "Hver del er et gentageligt byggetrin med egne input. Rækkefølgen holder afhængige rettelser på fast plads, for eksempel fodspor efter mennesker."],
      ["Exact file identity", "Præcis filidentitet", "A hash, a short fingerprint of a file's contents, is compared before the approved scene is assembled. This catches an older component with the same filename.", "En hash, et kort fingeraftryk af filens indhold, sammenlignes, før den godkendte scene samles. Det afslører en ældre del med samme filnavn."],
      ["Queue and worker", "Kø og billedcomputer", "The render queue gives a worker the build and frame to render. A PC with a graphics card does the main work and an idle second computer can help.", "Køen giver en billedcomputer oplysninger om scene og tidspunkt. En pc med et grafikkort laver hovedparten, og en anden computer kan hjælpe, når den er ledig."],
      ["Compare like with like", "Sammenlign på samme grundlag", "A new scene or finishing pass can be compared using the same camera, time and crop. That is how the reviewer can see whether the intended repair changed the right thing.", "En ny scene eller efterbehandling kan sammenlignes med samme kamera, tid og udsnit. Så kan kontrolløren se, om rettelsen ændrede det rigtige."],
    ],
  },
  "the-fault-hunt": {
    agents: [
      ["Brief", "Opgave", "Find defects that still show when someone looks closely at the wallpaper.", "Find fejl, der stadig er synlige, når nogen ser baggrunden tæt på."],
      ["Tools", "Værktøjer", "A script made a grid and enlarged crops. Another set of eyes inspected the pictures and described exactly where to look.", "Et script lavede felter og forstørrede udsnit. En anden kontrollør gennemgik billederne og beskrev præcis, hvor man skulle kigge."],
      ["What failed", "Det gik galt", "The wider review let a window overlap escape notice. The new crop exposed where the lower glass met the roof.", "Den brede gennemgang overså et overlap ved et vindue. Udsnittet viste, hvor det nederste glas mødte taget."],
      ["Check", "Tjek", "Record the crop, make the smallest scene repair and reopen the same crop for a direct comparison.", "Gem udsnittet, lav den mindste rettelse i scenen, og åbn samme udsnit til en direkte sammenligning."],
    ],
    modeling: [
      ["Samples and grain", "Prøver og billedstøj", "A sample is one light calculation contributing to a pixel. The joint New Year build asked for up to 128 samples in the brighter slots and 160 in the darker slots. Adaptive sampling stops earlier where the estimate is already clean.", "En prøve er én lysberegning, der bidrager til en pixel. I den samlede nytårsscene var loftet 128 prøver i de lysere billeder og 160 i de mørkere. En automatisk grænse lader beregningen stoppe tidligere, hvor resultatet allerede er rent."],
      ["Noise removal", "Fjern billedstøj", "Cycles uses a denoiser, a filter that reduces random grain. A sharp edge missing from the model still needs a geometry repair.", "Cycles bruger et filter, som dæmper tilfældig billedstøj. En skarp kant, der mangler i modellen, skal stadig repareres i geometrien."],
      ["Separate image passes", "Brug særskilte billedlag", "Render passes store different parts of the light or scene. The finishing script can change shadows and sky colour without rebuilding the houses.", "Billedlag gemmer forskellige dele af lyset eller scenen. Efterbehandlingen kan ændre skygger og himmelfarve uden at bygge husene igen."],
      ["Tile by pixel coordinates", "Del efter pixelkoordinater", "The crop tool uses exact image offsets, not approximate zoom. It doubles each crop for inspection and skips sheets with almost no detail.", "Udsnitsværktøjet bruger præcise pixelplaceringer. Det forstørrer hvert udsnit til dobbelt størrelse og springer ark over, hvis der næsten ingen detaljer er."],
      ["Make room for the glass", "Giv plads til glasset", "The roof repair separates the dormer's lower glass from the tiles with a board and sill. The saved before and after views show the overlap and the clearance.", "Tagrettelsen adskiller kvistens nederste glas fra tagstenene med et bræt og en sålbænk. De gemte før- og efterbilleder viser overlap og fri afstand."],
    ],
  },
  "one-day": {
    agents: [
      ["Brief", "Opgave", "Put a whole day's changing daylight into a file the Mac can use.", "Læg et helt døgns skiftende dagslys i én fil, som Mac kan bruge."],
      ["Tools", "Værktøjer", "A sun-position script supplies render times and a Swift packer writes a HEIC image collection with solar data.", "Et solprogram leverer tidspunkter, og et værktøj i Swift skriver en HEIC-fil med billeder og soldata."],
      ["Check", "Tjek", "Open the completed file again. Check picture order, size and sun values against the render inputs.", "Åbn den færdige fil igen. Tjek billedrækkefølge, størrelse og solværdier mod billedberegningens input."],
      ["Watch the transitions", "Se skiftene", "Sunrise and dusk can move quickly. Inspect the neighbours of each slot for a jarring change that a single picture would not show.", "Solopgang og skumring kan skifte hurtigt. Se på nabobillederne for spring, der ikke kan ses i ét billede alene."],
    ],
    modeling: [
      ["Choose the times", "Vælg tidspunkterne", "The sun script searches a day's calculated solar path for selected heights before and after noon. This places more pictures near fast changes in light.", "Solscriptet søger dagens beregnede bane efter valgte højder før og efter middag. Det giver flere billeder tæt på hurtige lysskift."],
      ["Keep the lens fixed", "Hold kameraet fast", "The camera and composition stay the same between frames. The render changes the sun, sky and objects that are tied to the time of day.", "Kamera og komposition bliver på plads mellem billederne. Beregningen ændrer sol, himmel og objekter, der er knyttet til tidspunktet."],
      ["Embed the solar table", "Indlejr soltabellen", "The HEIC collection contains a solar metadata table, data stored with the images. It maps an image index to sun height and bearing.", "HEIC-filen indeholder en tabel med solmetadata, data gemt sammen med billederne. Den kobler et billednummer til solens højde og kompasretning."],
      ["Read the collection back", "Læs filen igen", "ImageIO opens each encoded picture and its metadata. The release checker also compares reduced copies against the source to detect a swapped or wrong image.", "ImageIO åbner hvert kodet billede og dets metadata. Udgivelsestjekket sammenligner også små kopier med originalerne for at finde et forkert eller ombyttet billede."],
    ],
  },
  "what-it-took": {
    agents: [
      ["Brief", "Opgave", "Preserve enough intermediate pictures to show how the scene changed.", "Gem nok prøvebilleder til at vise, hvordan scenen blev til."],
      ["Tools", "Værktøjer", "Build scripts make geometry and materials, render scripts make images, and a separate packer produces the wallpaper. Keeping the stages separate makes a change easier to trace.", "Byggescripts laver geometri og materialer, billedscripts laver billeder, og et separat pakkeværktøj samler baggrunden. Så bliver ændringer lettere at spore."],
      ["What people caught", "Det fangede mennesker", "Technical checks can find geometry problems. A person still had to say when a correct-looking sign, face or firework felt wrong for the place.", "Tekniske tjek kan finde geometriske fejl. Et menneske måtte stadig sige, når et skilt, ansigt eller fyrværkeri så forkert ud for stedet."],
      ["Check the records", "Tjek arkivet", "Use named sets and documented dates. When a missing test cannot be reconstructed, count the pictures that actually survive.", "Brug navngivne sæt og dokumenterede datoer. Hvis en manglende prøve ikke kan genskabes, tælles de billeder, der stadig findes."],
    ],
    modeling: [
      ["Implement in layers", "Byg i lag", "The wall separates named render sets by their documented changes. The times within each set reuse the same view to make lighting and detail changes comparable.", "Væggen deler navngivne billedsæt efter deres dokumenterede ændringer. Inden for hvert sæt går tiden frem i samme kameravinkel, så lys og detaljer kan sammenlignes."],
      ["Render geometry and light", "Beregn form og lys", "Blender stores the scene and materials. Cycles traces light paths, which lets boats, façades and the sky affect what the water reflects.", "Blender gemmer scene og materialer. Cycles følger lysets baner, så både, facader og himmel kan påvirke det, vandet spejler."],
      ["Reuse the raw render", "Genbrug den rå beregning", "An EXR is a file that keeps a wide range of light values. A later exposure, colour or shadow adjustment can use the same raw render.", "En EXR-fil gemmer et bredt spænd af lysværdier. Et senere skift i eksponering, farve eller skygger kan bruge den samme rå beregning."],
      ["Keep sources with the work", "Gem kilderne med arbejdet", "The archive and credit records distinguish the project's own renders from third-party textures, sky photos and models used inside them.", "Arkivet og krediteringen skelner mellem projektets egne billeder og de overflader, himmelfotos og modeller fra andre, der indgår i dem."],
    ],
  },
};
