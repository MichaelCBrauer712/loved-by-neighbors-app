// Spoken stories for tour stops, read by an AI voice (ElevenLabs).
// The text here is what the recording says, and is shown on screen while it
// plays. Years are digits here and were spelled out for the recording. If you change a line, the matching clip in assets/audio/
// has to be made again. Keys are <tour id>-<stop number>, like the photo ids.
//
// Facts: src/data/history.ts, plus the City of Naples centennial timeline
// (naplescentennial.com/history), Naples Historical Society pier timeline
// (lifeinnaples.net), Palm Cottage (Wikipedia, National Register listing),
// "What's in a name?" (naplespress.com), Naples Mercantile Building
// (gpsmycity.com, questmag.com), Crayton Cove (fourseasonsnaples.com),
// Olde Naples Building and the Historic District (Naples Historical Society).
import type { Lang } from '../i18n/LanguageContext';

export interface Narration {
  /** The bundled recording, so it plays without signal */
  audio: number;
  text: string;
}

const NARRATION: Record<string, Record<Lang, Narration>> = {
  'old-naples-stroll-1': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-1-en.mp3'),
      text: "Welcome to Fifth Avenue South, the main street of Naples. It looks like it has always been here, but it is younger than the town. When Naples began in the 1880s, there was no road in at all. Visitors came by steamship. Shops only started going up along this avenue in the 1930s, and the Bank of Naples opened here in the forties. By the nineties the street needed new life, and the town brought it back, with tables out on the sidewalk. So take your coffee and walk slowly. We are heading toward the water, and back in time.",
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-1-de.mp3'),
      text: 'Willkommen auf der Fifth Avenue South, der Hauptstraße von Naples. Sie wirkt, als wäre sie schon immer hier gewesen, doch sie ist jünger als die Stadt. Als Naples in den 1880er-Jahren entstand, führte keine einzige Straße hierher. Die Gäste kamen mit dem Dampfschiff. Erst in den 1930er-Jahren entstanden hier die ersten Geschäfte, und in den Vierzigern eröffnete die Bank of Naples. In den Neunzigern brauchte die Straße neuen Schwung, und die Stadt holte sie zurück, mit Tischen draußen auf dem Gehweg. Nehmen Sie also Ihren Kaffee und gehen Sie langsam. Wir gehen Richtung Wasser, und zurück in der Zeit.',
    },
  },
  'old-naples-stroll-2': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-2-en.mp3'),
      text: "This is Cambier Park, the town's front yard. It is named for William Cambier, the first town engineer, who helped shape Naples in the 1920s. The park opened in the forties. Before that, golfers had the run of this part of town. An early nine-hole course stretched from Third Street almost to where you are standing. Look for the bandshell. In season, neighbors carry over their lawn chairs for concerts, and artists set up their tents nearby. If there is a bench in the shade, take it. The next stop is just a few minutes away.",
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-2-de.mp3'),
      text: 'Das ist der Cambier Park, der Vorgarten der Stadt. Er trägt den Namen von William Cambier, dem ersten Stadtingenieur, der Naples in den 1920er-Jahren mitgeprägt hat. Eröffnet wurde der Park in den Vierzigern. Davor gehörte diese Gegend den Golfspielern. Ein früher Neun-Loch-Platz reichte von der Third Street fast bis dorthin, wo Sie jetzt stehen. Halten Sie Ausschau nach dem Musikpavillon. In der Saison bringen die Nachbarn ihre Klappstühle zu den Konzerten mit, und Künstler bauen in der Nähe ihre Zelte auf. Wenn eine Bank im Schatten frei ist, setzen Sie sich. Die nächste Station ist nur ein paar Minuten entfernt.',
    },
  },
  'old-naples-stroll-3': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-3-en.mp3'),
      text: "You have reached Third Street South, the oldest shopping district in Naples. Long before the boutiques, this was where people came for groceries and supplies. Look for the old Mercantile Building, a two-story wooden building covered in stucco. It went up in 1919 and is remembered as the first commercial building in town, a general store for everyone. In 1946 Julius and Dorette Fleischmann sailed into town on their yacht, bought the building and filled it with antiques, and the street began to turn into the elegant one you see now. The Gulf is only two blocks away. Can you smell the salt?",
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-3-de.mp3'),
      text: 'Sie sind auf der Third Street South, dem ältesten Einkaufsviertel von Naples. Lange vor den Boutiquen kaufte man hier Lebensmittel und alles für den Alltag. Suchen Sie das alte Mercantile Building, ein zweistöckiges Holzhaus mit verputzter Fassade. Es wurde 1919 gebaut und gilt als das erste Geschäftshaus der Stadt, ein Kaufladen für alle. 1946 kamen Julius und Dorette Fleischmann mit ihrer Jacht nach Naples, kauften das Haus und füllten es mit Antiquitäten, und die Straße wurde langsam zu der eleganten Adresse, die Sie heute sehen. Der Golf ist nur zwei Blocks entfernt. Riechen Sie schon das Salz?',
    },
  },
  'old-naples-stroll-4': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-4-en.mp3'),
      text: 'This corner building has worn more hats than any other in town. It went up in 1921, when Naples was still a tiny winter village, and it served as the first town hall and courthouse. Over the years it was also the post office, the pharmacy, the library, a movie theater and a playhouse. If you lived here back then, almost everything you needed happened under this one roof. Today it is a private building, so enjoy it from the sidewalk. Next, we head toward the Gulf, to the oldest house in Naples.',
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-4-de.mp3'),
      text: 'Dieses Eckgebäude hatte mehr Aufgaben als jedes andere in der Stadt. Es entstand 1921, als Naples noch ein winziges Winterdorf war, und diente als erstes Rathaus und Gerichtsgebäude. Im Lauf der Jahre war es außerdem Postamt, Apotheke, Bibliothek, Kino und Theater. Wer damals hier lebte, erledigte fast alles unter diesem einen Dach. Heute ist es ein Privatgebäude, also genießen Sie es vom Gehweg aus. Als Nächstes geht es Richtung Golf, zum ältesten Haus von Naples.',
    },
  },
  'old-naples-stroll-5': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-5-en.mp3'),
      text: "This is Palm Cottage, built in 1895 and known as the oldest house in Naples. Look at the walls. They are tabby, a kind of homemade concrete that coastal builders mixed from sand, water and seashells. The cottage belonged to Walter Haldeman, a newspaper publisher from Louisville, Kentucky. He did not stop at a cottage. In 1890 he had bought the whole town company at auction, with its hotel, its pier and its steamship, for $50,000. Today the Naples Historical Society looks after the house. If the door is open, go in.",
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-5-de.mp3'),
      text: 'Das ist Palm Cottage, erbaut 1895 und bekannt als das älteste Haus von Naples. Sehen Sie sich die Wände an. Sie bestehen aus Tabby, einer Art hausgemachtem Beton, den man an der Küste aus Sand, Wasser und Muscheln mischte. Das Haus gehörte Walter Haldeman, einem Zeitungsverleger aus Louisville in Kentucky. Bei einem Häuschen blieb es nicht. Schon 1890 hatte er bei einer Auktion die ganze Stadtgesellschaft gekauft, samt Hotel, Pier und Dampfschiff, für 50.000 Dollar. Heute kümmert sich die Naples Historical Society um das Haus. Wenn die Tür offen steht, gehen Sie hinein.',
    },
  },
  'old-naples-stroll-6': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-6-en.mp3'),
      text: "Here is where Naples began. In 1888 the founders built a pier, six hundred feet out into the Gulf, because there were no roads. Every guest and every trunk came in over the water. The first guest at the town's hotel was Rose Cleveland, the sister of the President. Storms have never left this pier alone. A hurricane took it in 1910, and Hurricane Donna took it in 1960. Hurricane Ian broke it again in 2022. Each time, Naples decided to build it back. Now find a spot on the sand. On a clear evening, watch the very last second of the sun. You may see a flash of green.",
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-6-de.mp3'),
      text: 'Hier hat Naples angefangen. 1888 bauten die Gründer einen Pier, gut 180 Meter weit in den Golf hinaus, denn Straßen gab es nicht. Jeder Gast und jeder Koffer kam über das Wasser. Der erste Gast im Hotel der Stadt war Rose Cleveland, die Schwester des Präsidenten. Die Stürme haben diesen Pier nie in Ruhe gelassen. 1910 riss ihn ein Hurrikan weg, 1960 war es Hurrikan Donna. Und 2022 zerstörte ihn Hurrikan Ian erneut. Jedes Mal beschloss Naples, ihn wieder aufzubauen. Suchen Sie sich jetzt einen Platz im Sand. Achten Sie an einem klaren Abend auf die allerletzte Sekunde der Sonne. Vielleicht sehen Sie einen grünen Blitz.',
    },
  },
  'old-naples-stroll-7': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-7-en.mp3'),
      text: 'Now slow down and look around. These quiet streets are the Historic District, the oldest neighborhood in Naples. Among the big new homes, you can still spot the old wooden beach cottages, raised up a little, with wide porches made for catching the breeze off the Gulf. Long before air conditioning, a shady porch was the coolest room in the house. An old canal once cut right through this neighborhood, too. These are private homes, so stay on the street and the sidewalk. From here, we walk east, from the Gulf all the way to the bay.',
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-7-de.mp3'),
      text: 'Gehen Sie jetzt langsamer und schauen Sie sich um. Diese ruhigen Straßen sind der Historic District, das älteste Viertel von Naples. Zwischen den großen neuen Häusern entdecken Sie noch die alten hölzernen Strandhäuschen, etwas erhöht gebaut, mit breiten Veranden, die die Brise vom Golf einfangen. Lange vor der Klimaanlage war eine schattige Veranda der kühlste Raum im Haus. Früher zog sich sogar ein alter Kanal mitten durch dieses Viertel. Das sind Privathäuser, bleiben Sie also auf der Straße und dem Gehweg. Von hier gehen wir nach Osten, vom Golf bis hinüber zur Bucht.',
    },
  },
  'old-naples-stroll-8': {
    en: {
      audio: require('../../assets/audio/old-naples-stroll-8-en.mp3'),
      text: "You have crossed from the Gulf to the bay, and this is Crayton Cove. People once called it the Back Bay, a sheltered harbor where boats could wait out the weather. It is named for Ed Crayton, a developer and the first president of the town council. The fishing charters still tie up at the City Dock, so if you come at the right hour, you can see what they caught. The Dock restaurant has been feeding people here since 1976. That is our walk, from the main street to the beach to the bay. Thank you for walking it with us. Now go and get some dinner.",
    },
    de: {
      audio: require('../../assets/audio/old-naples-stroll-8-de.mp3'),
      text: 'Sie sind vom Golf zur Bucht gelaufen, und das hier ist Crayton Cove. Früher nannte man es Back Bay, einen geschützten Hafen, in dem Boote schlechtes Wetter abwarten konnten. Benannt ist es nach Ed Crayton, einem Bauunternehmer und dem ersten Präsidenten des Stadtrats. Am City Dock legen bis heute die Angelboote an. Wenn Sie zur richtigen Stunde kommen, sehen Sie den Fang des Tages. Das Restaurant The Dock bewirtet hier seit 1976 seine Gäste. Das war unser Rundgang, von der Hauptstraße zum Strand und zur Bucht. Danke, dass Sie mit uns gegangen sind. Und jetzt gehen Sie etwas essen.',
    },
  },
  'real-naples-drive-1': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-1-en.mp3'),
      text: "Welcome to the real Naples. We start on Bayshore Drive in East Naples. Not long ago this was a forgotten stretch of road that most visitors drove straight past. Then artists and neighbors moved in. Today the walls are covered in murals, and small galleries and local hangouts line the street. If you haven't had breakfast, this is a good place for it. Park, stretch your legs, and walk a few blocks of murals before we head to the bay.",
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-1-de.mp3'),
      text: 'Willkommen im echten Naples. Wir beginnen auf dem Bayshore Drive in East Naples. Vor nicht allzu langer Zeit war das eine vergessene Straße, an der die meisten Besucher einfach vorbeifuhren. Dann zogen Künstler und Nachbarn her. Heute sind die Wände voller Wandbilder, und kleine Galerien und Lokale reihen sich an der Straße. Wenn Sie noch nicht gefrühstückt haben, ist das hier ein guter Ort dafür. Parken Sie, vertreten Sie sich die Beine und gehen Sie ein paar Blocks an den Wandbildern entlang, bevor wir zur Bucht fahren.',
    },
  },
  'real-naples-drive-2': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-2-en.mp3'),
      text: "This is Tin City. These tin-roofed sheds go back to Naples' working-waterfront days, when fishermen brought their catch here to be cleaned and packed. Today the sheds hold shops and restaurants, and boat tours leave from the docks out back. Take a look at the bay. Long before the beach resorts, this water was how Naples made its living. Our next stop is just around the corner.",
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-2-de.mp3'),
      text: 'Das ist Tin City. Diese Schuppen mit Blechdach stammen aus der Zeit, als Naples vom Wasser lebte und die Fischer ihren Fang hierher brachten, um ihn zu säubern und zu verpacken. Heute sind darin Geschäfte und Restaurants, und hinten an den Stegen starten Bootstouren. Schauen Sie auf die Bucht. Lange vor den Strandhotels verdiente Naples hier sein Geld. Die nächste Station ist gleich um die Ecke.',
    },
  },
  'real-naples-drive-3': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-3-en.mp3'),
      text: 'Here is the Naples Depot. When it opened in 1927, the railroad had finally reached Naples, and the little town was no longer cut off from the rest of Florida. Before the trains, most people came by boat, and the roads were few and rough. The depot is now a free history museum. From here, we drive east on the Tamiami Trail.',
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-3-de.mp3'),
      text: 'Hier ist das Naples Depot. Als es 1927 eröffnete, hatte die Eisenbahn Naples endlich erreicht, und das kleine Städtchen war nicht mehr vom Rest Floridas abgeschnitten. Vor den Zügen kamen die meisten Menschen mit dem Boot, und Straßen gab es kaum. Heute ist der Bahnhof ein Geschichtsmuseum mit freiem Eintritt. Von hier fahren wir auf dem Tamiami Trail nach Osten.',
    },
  },
  'real-naples-drive-4': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-4-en.mp3'),
      text: 'Welcome to the Collier Museum at Government Center. In 1962, after Hurricane Donna, the county government moved here from Everglades City, and this became the heart of Collier County. The museum grounds hold five acres of history: a logging locomotive, a Sherman tank, swamp buggies, a Seminole village and restored old Naples cottages, all set in a native plant garden. It is free, Tuesday to Saturday. Next, we leave the city behind and head out to the Estates.',
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-4-de.mp3'),
      text: 'Willkommen im Collier Museum am Government Center. 1962, nach dem Hurrikan Donna, zog die Kreisverwaltung von Everglades City hierher, und dieser Ort wurde zum Herzen von Collier County. Auf rund zwei Hektar Museumsgelände finden Sie eine Holzfäller-Lokomotive, einen Sherman-Panzer, Swamp Buggys, ein Seminolendorf und restaurierte alte Häuschen aus Naples, alles in einem Garten mit heimischen Pflanzen. Der Eintritt ist frei, Dienstag bis Samstag. Als Nächstes lassen wir die Stadt hinter uns und fahren hinaus in die Estates.',
    },
  },
  'real-naples-drive-5': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-5-en.mp3'),
      text: 'You are now in Golden Gate Estates. Big wooded lots, horses, and dirt side roads. Many of our Neighbors members live out here, and it feels nothing like the beach side of town. Keep your speed down on the side roads. Deer and wild turkeys cross here, and you may even pass a Florida panther crossing sign. Next is a long drive south, to a machine that helped build the road we are about to take.',
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-5-de.mp3'),
      text: 'Sie sind jetzt in Golden Gate Estates. Große bewaldete Grundstücke, Pferde und Schotterstraßen. Viele Mitglieder unserer Neighbors-Gruppen wohnen hier draußen, und es fühlt sich ganz anders an als die Strandseite der Stadt. Fahren Sie auf den Nebenstraßen langsam. Hier kreuzen Rehe und wilde Truthähne, und vielleicht sehen Sie sogar ein Warnschild für den Florida-Panther. Jetzt folgt eine lange Fahrt nach Süden, zu einer Maschine, die die Straße mitgebaut hat, auf der wir gleich fahren.',
    },
  },
  'real-naples-drive-6': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-6-en.mp3'),
      text: 'This strange machine is the Bay City Walking Dredge, built in 1924. It really did walk, on four big feet, across the wet ground of the swamp. As it moved, its bucket dug a canal and piled up the dirt that became the Tamiami Trail. Two operators ran it in 10-hour shifts, six days a week. It is the last one of its kind, and a national engineering landmark. When you are ready, we follow the road it built, east into the Everglades.',
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-6-de.mp3'),
      text: 'Diese seltsame Maschine ist der Bay City Walking Dredge, gebaut 1924. Er konnte wirklich laufen, auf vier großen Füßen, über den nassen Boden des Sumpfes. Dabei grub seine Schaufel einen Kanal und schüttete die Erde auf, aus der der Tamiami Trail wurde. Zwei Männer bedienten ihn in Zehn-Stunden-Schichten, sechs Tage die Woche. Er ist der letzte seiner Art und ein nationales Technikdenkmal. Wenn Sie so weit sind, folgen wir der Straße, die er gebaut hat, nach Osten in die Everglades.',
    },
  },
  'real-naples-drive-7': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-7-en.mp3'),
      text: 'This is the Tamiami Trail, named for the two cities it joins, Tampa and Miami. Work began in 1915, the money ran out, and Barron Collier paid to push it through the swamp. It finally opened in 1928. Out the window you will see cypress swamp and sawgrass, with a canal right beside the road. Watch it for alligators and wading birds. If you want to stop, use only the marked pull-offs. The shoulders are narrow.',
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-7-de.mp3'),
      text: 'Das ist der Tamiami Trail, benannt nach den beiden Städten, die er verbindet: Tampa und Miami. Der Bau begann 1915, dann ging das Geld aus, und Barron Collier bezahlte den Weiterbau durch den Sumpf. Eröffnet wurde er erst 1928. Draußen sehen Sie Zypressensumpf und Sägegras, mit einem Kanal direkt neben der Straße. Halten Sie dort Ausschau nach Alligatoren und Watvögeln. Wenn Sie anhalten möchten, dann nur an den markierten Haltebuchten. Der Seitenstreifen ist schmal.',
    },
  },
  'real-naples-drive-8': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-8-en.mp3'),
      text: 'Look for a tiny white shed by the side of the road. That is the Ochopee Post Office, the smallest post office in the United States. It still sells stamps and handles real mail. Buy a postcard and mail it from here. It makes a great souvenir. Our last stop is back to the west, then south, to the edge of the Ten Thousand Islands.',
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-8-de.mp3'),
      text: 'Halten Sie Ausschau nach einem winzigen weißen Häuschen am Straßenrand. Das ist das Postamt von Ochopee, das kleinste Postamt der Vereinigten Staaten. Hier werden noch heute Briefmarken verkauft und echte Post verschickt. Kaufen Sie eine Postkarte und schicken Sie sie von hier ab. Das ist ein tolles Andenken. Unsere letzte Station liegt ein Stück zurück nach Westen und dann nach Süden, am Rand der Ten Thousand Islands.',
    },
  },
  'real-naples-drive-9': {
    en: {
      audio: require('../../assets/audio/real-naples-drive-9-en.mp3'),
      text: "Welcome to Everglades City, a fishing town at the edge of the Ten Thousand Islands. Hard to believe, but this was once the county seat. The 1928 courthouse still stands, and Barron Collier's old laundry from 1927 is now the Museum of the Everglades. The government left after Hurricane Donna, and the town went back to fishing. Cross the causeway to Chokoloskee to see the Smallwood Store, a trading post since 1906. And if it is stone crab season, try them fresh. Thanks for taking the drive.",
    },
    de: {
      audio: require('../../assets/audio/real-naples-drive-9-de.mp3'),
      text: 'Willkommen in Everglades City, einem Fischerort am Rand der Ten Thousand Islands. Kaum zu glauben, aber hier war einst der Sitz der Kreisverwaltung. Das Gerichtsgebäude von 1928 steht noch, und Barron Colliers alte Wäscherei von 1927 ist heute das Museum of the Everglades. Nach dem Hurrikan Donna zog die Verwaltung fort, und der Ort wurde wieder ein Fischerdorf. Fahren Sie über den Damm nach Chokoloskee zum Smallwood Store, einem Handelsposten seit 1906. Und wenn gerade Steinkrabben-Saison ist, probieren Sie sie frisch. Danke, dass Sie mitgefahren sind.',
    },
  },
};

export const narrationFor = (stopId: string, lang: Lang): Narration | undefined => NARRATION[stopId]?.[lang];
