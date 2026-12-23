// German (Deutsch) translation of the Naples Visitor Guide.
// Keyed by the IDs in visitorGuide.ts, tours.ts and history.ts. Anything
// missing here falls back to English. Distances are in kilometers.

import { hasVotes } from '../data/votes';

type Text = { blurb: string; tip: string; area?: string; name?: string };

export const DE_UI = {
  guideTitle: 'Der Naples-Reiseführer',
  guideSub:
    'Strände, Sonnenuntergänge, feine Restaurants und die Orte, an die Einheimische wirklich gehen, von den Machern der 22 Neighbors-Gruppen in Naples.',
  previewActive: 'Testversion: Reiseführer zum Testen freigeschaltet.',
  passActiveUntil: (date: string) => `Ihr Pass ist gültig bis ${date}.`,
  toursHeading: 'Touren & Geschichte',
  guideHeading: 'Der Reiseführer',
  historyTitle: 'Die Geschichte von Naples',
  historySub: 'Von den Calusa bis zum „Square Grouper“',
  walkingTour: 'Rundgang',
  drivingTour: 'Autotour',
  stops: 'Stationen',
  picks: 'Tipps',
  passTitle: 'Naples Visitor Pass',
  forDays: (n: number) => `für ${n} Tage`,
  perks: (n: number) => [
    `${n} handverlesene Orte mit Insider-Tipps`,
    'Zwei Touren zum Selbsterkunden und die Geschichte von Naples mit lokalen Anekdoten',
    'Angeln: heimische Fische, die besten Stellen und die Regeln',
    'Golf mit Greenfees, Nachtleben, Spas, Kinderziele und Veranstaltungen im Jahr',
    'Gut zu wissen: Parken, Sicherheit am Strand, Trinkgeld und mehr',
    'Ausflüge nach Sanibel, Fort Myers, in die Everglades und mehr',
    hasVotes() ? 'Lieblingsorte der Einheimischen, mit echten Stimmenzahlen aus der Nachbarschaft' : 'Lieblingsorte: bewährte Adressen in Naples',
    'Ein Tipp für Karte, Anruf und Website',
    'Einmalkauf, kein Abo. Beim nächsten Besuch einfach neu kaufen.',
  ],
  listen: 'Geschichte anhören',
  pause: 'Pause',
  computerVoice: 'Gelesen von einer Computerstimme',
  sampleTitle: 'Kostenlose Leseprobe',
  sampleSub: 'Drei Tourstationen und drei lokale Tipps, ohne Pass',
  sampleIntro: 'Ein kostenloser Vorgeschmack auf den Naples-Reiseführer: der Anfang unseres Rundgangs durch Old Naples und drei unserer Lieblingsorte.',
  sampleStops: (n: number, total: number) => `Die ersten ${n} von ${total} Stationen`,
  samplePicks: 'Drei lokale Tipps',
  sampleMoreTitle: 'Gefällt Ihnen der Reiseführer?',
  sampleMore: (n: number) => `Mit dem Pass öffnen Sie den Rest des Rundgangs, eine Autotour, fertige Tagespläne und alle ${n} Orte.`,
  sampleOpenGuide: 'Zum ganzen Reiseführer',
  unlockFor: (price: string) => `Freischalten für ${price}`,
  fine: (n: number) =>
    `Bezahlung über Google Play. Schaltet den Reiseführer auf diesem Telefon für ${n} Tage ab Kauf frei.`,
  map: 'Karte',
  website: 'Website',
  directions: 'Route',
  lovedByLocals: 'Lokaler Favorit',
  pickedBy: (n: number) => (n === 1 ? 'Von 1 Nachbarn empfohlen' : `Von ${n} Nachbarn empfohlen`),
  stapleSince: (y: number) => `Lokale Institution seit ${y}`,
  localStory: 'Lokale Geschichte',
  sources: 'Quellen',
  localFish: 'Heimische Fische',
  bookLocal: 'Bei einem lokalen Anbieter buchen',
  bookLocalSub: 'Anbieter aus unserem Neighbors-Verzeichnis',
  listYours: 'Sie bieten Charter, Touren oder Verleih an? Lassen Sie Ihr Unternehmen hier eintragen.',
  listYoursCta: 'Unternehmen eintragen',
  rulesLink: 'Regeln bei der FWC',
  call: 'Anrufen',
  whereToFish: 'Gute Stellen',
  onTheWater: 'Am Wasser',
  mapTitle: 'Gebietskarte',
  mapSub: 'Tippen Sie auf ein Gebiet, um alles darin zu sehen',
  mapPlaces: (n: number) => `${n} Orte`,
  save: 'Merken',
  savedTitle: 'Gemerkt',
  savedSub: 'Orte und Firmen mit Herz',
  savedEmpty: 'Tippen Sie bei einem Ort oder einer Firma auf das Herz, um ihn hier zu speichern.',
  searchTitle: 'Reiseführer durchsuchen',
  searchSub: 'Jeden Ort, Tipp oder jede Tour finden',
  searchPlaceholder: 'Zum Beispiel Eis, Keewaydin oder Sonnenuntergang',
  searchNone: 'Nichts gefunden. Versuchen Sie ein anderes Wort.',
  itinerariesHeading: 'Fertige Tagespläne',
  eventsTitle: 'Veranstaltungen',
  eventsSub: 'Festivals, Shows, Konzerte und Märkte, diese Woche und später.',
  eventsEmpty: 'Gerade keine Veranstaltungen. Schauen Sie bald wieder vorbei.',
  eventsToday: 'Heute',
  eventsWeekend: 'Dieses Wochenende',
  eventsWeek: 'Diese Woche',
  eventsLater: 'Demnächst',
  eventsAll: 'Alle',
  eventTickets: 'Tickets',
  eventInfo: 'Mehr Infos',
  kinds: { music: 'Musik', theater: 'Theater', food: 'Essen', family: 'Familie', festival: 'Festivals', market: 'Märkte', sports: 'Sport', arts: 'Kunst', community: 'Gemeinde' } as Record<string, string>,
  dealsTitle: 'Angebote',
  dealsSub: 'Sonderangebote und Rabattcodes von lokalen Geschäften.',
  dealsEmpty: 'Gerade keine Angebote.',
  dealCode: 'Code',
  dealCopied: 'Kopiert',
  dealUntil: (d: string) => `Bis ${d}`,
  dealSee: 'Zum Angebot',
  staysTitle: 'Unterkünfte',
  staysSub: 'Hotels, Resorts und Ferienwohnungen.',
  staysEmpty: 'Noch keine Unterkünfte eingetragen.',
  bookNow: 'Jetzt buchen',
  signupTitle: 'Naples-Tipps per E-Mail',
  signupSub: 'Veranstaltungen, Angebote und lokale Tipps vor Ihrer Reise. Kein Spam, jederzeit abbestellbar.',
  signupPlaceholder: 'Ihre E-Mail',
  signupButton: 'Anmelden',
  signupDone: 'Danke! Sie sind dabei.',
  privacyPolicy: 'Datenschutzerklärung (auf Englisch)',
  reviewLink: 'Zugang für App-Prüfer',
  reviewPlaceholder: 'Prüfcode',
  reviewButton: 'Freischalten',
  reviewBad: 'Dieser Code hat nicht funktioniert.',
  signupBad: 'Bitte prüfen Sie die E-Mail-Adresse.',
  signupFail: 'Das hat nicht geklappt. Bitte später erneut versuchen.',
  cuisineAny: 'Alle Küchen',
  parkingTitle: 'Parken',
  parkingSub: 'Parkplätze, Parkhäuser, Preise und mein Auto',
  parkingSaveStreet: 'Parkplatz merken',
  parkingYourCar: 'Ihr Auto',
  parkingSince: (when: string) => `Geparkt: ${when}`,
  parkingNoteLot: 'Ebene, Reihe oder Platz',
  parkingNoteStreet: 'Straße oder Adresse',
  parkingFindCar: 'Zurück zum Auto',
  parkingClear: 'Löschen',
  parkingPrivate: 'Nur auf diesem Handy gespeichert.',
  parkingHere: 'Hier geparkt',
  parkingDirections: 'Route',
  parkingRestrooms: 'Toiletten',
  parkingPermitTitle: 'Schilder an den Strandzugängen beachten',
  parkingPermitText:
    'Rund zwei Dutzend Strandzugänge in Naples sind nur für Autos mit Genehmigung. Ein Strafzettel am Strand kostet 102 Dollar. Von 23 bis 5 Uhr ist Parken am Strand verboten.',
  parkingGroups: {
    downtown: { title: 'Innenstadt', sub: 'Die städtischen Parkhäuser gelten als kostenlos. Bei der Einfahrt auf das Schild achten.' },
    cityBeach: { title: 'Strände der Stadt', sub: 'Bezahlt wird pro Stunde an der Parkuhr oder am Automaten.' },
    countyBeach: {
      title: 'County- und State-Park-Strände',
      sub: 'Eine Zahlung von 10 Dollar gilt an dem Tag auf allen County-Strandparkplätzen. Bezahlt wird mit dem Handy über den Code auf dem Schild.',
    },
  },
  parkingChecked: (d: string) => `Preise geprüft am ${d}. Es gilt immer das Schild vor Ort.`,
  lingoTitle: 'So spricht Naples',
  lingoSub: 'Wörter, die Sie hier hören werden',
  lingoGroups: { people: 'Menschen und Alltag', season: 'Saison und Wetter', places: 'Orte und Straßen', nature: 'Natur', beach: 'Strand, Boote und Angeln', food: 'Essen' },
  parkingFind: 'Parkplatz suchen',
  licenseLink: 'Lizenzen und Preise bei der FWC',
  boatingLink: 'Zum befristeten Bootszertifikat',
  tipsTitle: 'Gut zu wissen',
  tipsSub: 'Reisezeit, Parken, Sicherheit, Trinkgeld und Regeln',
  toursHeading2: 'Touren, Geschichte & Tipps',
};

export const DE_SECTIONS: Record<string, { title: string; subtitle: string }> = {
  beaches: { title: 'Strände & Sonnenuntergänge', subtitle: 'Den richtigen Strand finden und den Sonnenuntergang erleben' },
  'on-water': { title: 'Auf dem Wasser', subtitle: 'Delfine, Muscheln, Segeln zum Sonnenuntergang und Seekühe' },
  'must-see': { title: 'Naples-Highlights', subtitle: 'Die Klassiker, mit einem lokalen Dreh' },
  arts: { title: 'Kunst & Kultur', subtitle: 'Musik, Theater, Galerien und Kunstmessen' },
  waterfront: { title: 'Essen am Wasser', subtitle: 'Sonnenuntergang am Golf und Blick auf die Bucht zum Abendessen' },
  dinner: { title: 'Abendessen in der Stadt', subtitle: 'Gute Restaurants abseits des Wassers' },
  lunch: { title: 'Frühstück & Mittagessen', subtitle: 'Unkomplizierte Adressen zwischen Strand und Shopping' },
  desserts: { title: 'Desserts & Eis', subtitle: 'Gelato, Eiscreme und Schokolade' },
  golf: { title: 'Golf & Pickleball', subtitle: 'Plätze für Gäste, mit Greenfees' },
  nightlife: { title: 'Nachtleben & Livemusik', subtitle: 'Dachterrassen, Jazz, Weinbars und lange Nächte' },
  kids: { title: 'Kinder & Familien', subtitle: 'Wasserrutschen, Tiere und Natur für Kinder' },
  spas: { title: 'Spas', subtitle: 'Resort-Spas und Day Spas' },
  events: { title: 'Veranstaltungen im Jahr', subtitle: 'Feste und große Events, für die sich die Planung lohnt' },
  'fine-dining': { title: 'Feine Küche', subtitle: 'Für den besonderen Abend' },
  locals: { title: 'Beliebt bei Einheimischen', subtitle: 'Bewährte Lieblingsadressen in Naples' },
  staples: { title: 'Lokale Institutionen', subtitle: 'Bars und Restaurants, die es seit 10 Jahren oder länger gibt' },
  'florida-food': { title: 'Alligator & Florida-Küche', subtitle: 'Alligator, Steinkrabben, Froschschenkel, Zackenbarsch und Key Lime Pie' },
  sports: { title: 'Sport live', subtitle: 'Baseball-Frühjahrstraining, Profifußball und Eishockey' },
  shopping: { title: 'Exklusives Shopping', subtitle: 'Luxusmarken, Boutiquen und Bummeln am Wasser' },
  'day-trips': { title: 'Tagesausflüge', subtitle: 'Everglades, Sanibel, Fort Myers und das wilde Florida' },
  nearby: { title: 'Marco, Sanibel & Everglades City', subtitle: 'Essen und Sehenswertes außerhalb von Naples' },
  fishing: { title: 'Angeln', subtitle: 'Heimische Fische, gute Stellen und die Regeln' },
  'rainy-day': { title: 'Regentag', subtitle: 'Kunst, Autos und Shopping unter Dach' },
};

export const DE_GROUPS: Record<string, string> = {
  'The big three': 'Die drei großen Einkaufsmeilen',
  'More places to shop': 'Weitere Einkaufsorte',
  Clothing: 'Mode',
  'Jewelry & watches': 'Schmuck & Uhren',
  Shoes: 'Schuhe',
  'Boat rentals': 'Bootsverleih',
  'Marco Island': 'Marco Island',
  'Sanibel & Captiva': 'Sanibel & Captiva',
  'Everglades City': 'Everglades City',
};

export const DE_PLACES: Record<string, Text> = {
  lowdermilk: {
    blurb: 'Familienfreundlicher Strand mit Picknick-Pavillons, Volleyball, Spielplatz und Imbiss.',
    tip: 'In der Saison vor 10 Uhr kommen. Die Parkplätze mit Parkuhr sind an Winterwochenenden schnell voll.',
  },
  vanderbilt: {
    blurb: 'Breiter, weicher Sandstrand vor Resorts und einer der beliebtesten Orte für den Sonnenuntergang.',
    tip: 'Im Parkhaus des Countys an der Vanderbilt Beach Rd parken, dann einen Sundowner an einer Strandbar trinken.',
  },
  'clam-pass': {
    blurb: 'Ein gut 1 km langer Holzsteg durch die Mangroven zu einem ruhigen Strand. Auf dem Steg fährt auch eine Bahn.',
    tip: 'Langsam gehen und nach unten schauen: Oft sieht man Krabben, Watvögel und manchmal eine Seekuh.',
  },
  'delnor-wiggins': {
    blurb: 'State-Park-Strand mit natürlichen Dünen, Schatten, Duschen und Picknicktischen.',
    tip: 'Kleine Eintrittsgebühr pro Auto. Nach Norden zur Durchfahrt laufen: gut zum Muschelsammeln und für Delfine.',
  },
  barefoot: {
    blurb: 'Unbebauter Strand auf einer Barriereinsel: keine Hochhäuser, nur Strandhafer, Gopherschildkröten und Muscheln.',
    tip: 'Die Zufahrt führt durch eine bewachte Wohnanlage. Sagen Sie am Tor, dass Sie zum County-Park wollen.',
  },
  'sunset-ends': {
    name: 'Strandzugänge in Old Naples',
    blurb: 'Jede Straße westlich des Gulf Shore Blvd endet an einem kleinen öffentlichen Strandzugang. Einheimische suchen sich einen aus und gehen zum Sonnenuntergang hin.',
    tip: 'Der Naples Pier wird neu gebaut und soll etwa Mitte 2027 wieder öffnen. Der Strand daneben ist trotzdem ein toller Ort für den Sonnenuntergang.',
  },
  'fifth-ave': {
    blurb: 'Die Hauptstraße von Naples: Boutiquen, Galerien, Straßencafés und Leute beobachten.',
    tip: 'Nach dem Abendessen hingehen, wenn die Straße beleuchtet und belebt ist. Die städtischen Parkhäuser liegen einen Block abseits.',
  },
  'third-street': {
    blurb: 'Historisches Viertel mit Läden, Galerien und Restaurants in alten Strandhäuschen, zwei Blocks vom Golf entfernt.',
    tip: 'Der Bauernmarkt am Samstagmorgen ist ein lokales Ritual. Früh kommen für Kaffee und Gebäck.',
  },
  'botanical-garden': {
    blurb: '70 Hektar tropische Gärten aus Florida, der Karibik, Asien und mehr.',
    tip: 'Morgens ist es am kühlsten und am besten für Vögel. Mindestens 2 bis 3 Stunden einplanen.',
  },
  zoo: {
    blurb: 'Ein Zoo in einem historischen tropischen Garten, mit Bootsfahrt an Primateninseln vorbei.',
    tip: 'Die Bootsfahrt früh machen, bevor sich Schlangen bilden, dann tagsüber die Tierpfleger-Vorträge.',
  },
  'tin-city': {
    blurb: 'Alte Fischverarbeitungshallen am Wasser, heute Läden und Restaurants an der Naples Bay.',
    tip: 'Hier starten viele Delfin-, Sonnenuntergangs- und Everglades-Bootstouren. Eine buchen und vorher bummeln.',
  },
  bayfront: {
    name: 'Crayton Cove und der Naples City Dock',
    blurb: 'Kleiner Hafen, in dem die Angelboote anlegen, mit Restaurants am Wasser gleich nebenan.',
    tip: 'Am Nachmittag über den Steg gehen, wenn die Boote zurückkommen und den Fang des Tages ausnehmen.',
  },
  bicyclette: {
    blurb: 'Kreative amerikanische Küche mit verspielten Ideen.',
    tip: 'Eines der ersten beiden Restaurants in Naples im Guide Michelin. In der Saison früh reservieren.',
  },
  'tong-yin': {
    blurb: 'Thailändische Küche mit südostasiatischen Einflüssen, versteckt in einem Einkaufszentrum am Tamiami Trail.',
    tip: 'Khao Soi bestellen. Im Guide Michelin, aber trotzdem entspannt.',
  },
  'osteria-tulia': {
    blurb: 'Rustikale italienische Küche an der Fifth Avenue mit hausgemachter Pasta und gegrilltem Oktopus.',
    tip: 'An der Bar sitzen, wenn Sie keinen Tisch bekommen haben.',
  },
  campiello: {
    blurb: 'Toskanische Küche aus dem Holzofen im historischen Mercantile Building an der Third Street South.',
    tip: 'Nach einem Platz im Innenhof fragen. Der Klassiker für einen romantischen Abend in Naples.',
  },
  'bleu-provence': {
    blurb: 'Französisches Bistro mit provenzalischen Gerichten seit 1999 und einer riesigen Weinkarte.',
    tip: 'Lassen Sie sich bei der Weinkarte beraten. Sie gehört zu den umfangreichsten der Stadt.',
  },
  tigress: {
    blurb: 'Kantonesisches Steakhaus im obersten Stock des Perry Hotel, mit Blick auf den Fluss.',
    tip: 'Zum Sonnenuntergang kommen, wegen der Aussicht von der Dachbar.',
  },
  'the-dock': {
    blurb: 'Fisch und Meeresfrüchte unter freiem Himmel an der Naples Bay, seit 1976.',
    tip: 'Keine Reservierung, also früh kommen. Einheimische bestellen den Zackenbarsch (Grouper).',
  },
  kellys: {
    blurb: 'Traditionelles Fischrestaurant im Old-Florida-Stil am Wasser, seit den 1950er-Jahren.',
    tip: 'Das älteste noch geöffnete Restaurant in Naples. Nach einem Fensterplatz über dem Fluss fragen.',
  },
  'pastrami-dans': {
    blurb: 'Familiengeführtes Deli seit 1975, mit Pastrami vom selben Metzger aus der Bronx seit dem ersten Tag.',
    tip: 'Mittags ist viel los. Das Warten lohnt sich.',
  },
  'real-macaw': {
    blurb: 'Inselküche im Key-West-Stil und Livemusik.',
    tip: 'Mit einem Spaziergang zu den Wandbildern an der Bayshore und dem nahen Botanischen Garten verbinden.',
  },
  riverwalk: {
    blurb: 'Fisch und Meeresfrüchte am Gordon River, seit 1974.',
    tip: 'Ideal vor oder nach einer Bootstour ab Tin City.',
  },
  'em-ons': {
    blurb: 'Kleines, günstiges und authentisches Thai-Restaurant.',
    tip: 'Einheimische schwören auf das Pad See Ew.',
  },
  'everglades-airboat': {
    name: 'Airboat-Fahrt in den Everglades',
    area: 'Everglades City (ca. 45 Min.)',
    blurb: 'Über die Ten Thousand Islands und das Sägegras gleiten, auf der Suche nach Alligatoren, Delfinen und Vögeln.',
    tip: 'Halbtagestouren ab Tin City ersparen die Fahrt. Im Februar und März vorher buchen.',
  },
  corkscrew: {
    area: 'Östlich von Naples (ca. 40 Min.)',
    blurb: 'Ein 3,6 km langer Holzsteg durch uralte Sumpfzypressen, betrieben von Audubon.',
    tip: 'Früh morgens hingehen, wegen der Vögel und weniger Besucher. Fernglas mitnehmen.',
  },
  keewaydin: {
    area: 'Südlich von Naples, nur per Boot',
    blurb: '13 km unbebauter Strand, nur über das Wasser erreichbar. Ein Wochenend-Liebling der Einheimischen.',
    tip: 'Keine Autos und keine Läden: Mit dem Wassertaxi ab Naples fahren und alles Nötige mitnehmen.',
  },
  'marco-tigertail': {
    name: 'Marco Island und Tigertail Beach',
    area: 'Marco Island (ca. 30 Min.)',
    blurb: 'Muscheln, eine Lagune und breite Sandbänke auf der ruhigeren Seite von Marco.',
    tip: 'Bei Ebbe durch die Lagune zur Sand Dollar Spit waten.',
  },
  'rookery-bay': {
    area: 'Zwischen Naples und Marco',
    blurb: 'Naturzentrum zum Anfassen über das Mangroven-Ästuar, mit Kajak- und Bootstouren.',
    tip: 'Gut für Familien mit Kindern und ein schöner Halt auf dem Weg nach Marco.',
  },
  sanibel: {
    area: 'Lee County (ca. 1 Std.)',
    blurb: 'Weltberühmte Muschelstrände, Radwege und der historische Leuchtturm von Sanibel.',
    tip: 'Die besten Muscheln findet man bei Ebbe direkt nach einem Sturm. Lebende Muscheln mitzunehmen ist verboten.',
  },
  'ding-darling': {
    area: 'Sanibel Island',
    blurb: 'Mangroven-Schutzgebiet mit einer Panoramastraße, bekannt für Rosalöffler und Watvögel.',
    tip: 'Bei Ebbe hinfahren, wenn die Vögel auf den Watten fressen. Der Wildlife Drive ist freitags geschlossen.',
  },
  'edison-ford': {
    name: 'Winterhäuser von Edison und Ford',
    area: 'Fort Myers (ca. 50 Min.)',
    blurb: 'Die Winterhäuser, Gärten und das Labor von Thomas Edison und Henry Ford am Fluss.',
    tip: 'Mit einem Mittagessen im River District in der Innenstadt von Fort Myers verbinden.',
  },
  koreshan: {
    area: 'Estero (ca. 30 Min.)',
    blurb: 'Die erhaltene Siedlung einer utopischen Gemeinschaft aus den 1890er-Jahren am Estero River.',
    tip: 'Nach dem Rundgang durch die alten Gebäude ein Kanu mieten und auf dem Fluss paddeln.',
  },
  'big-cypress': {
    area: 'Am US-41 nach Osten (ca. 1 Std.)',
    blurb: 'Riesiger Zypressensumpf am Tamiami Trail, mit Holzstegen, Panoramastraßen und vielen Alligatoren.',
    tip: 'Am Kirby-Storter-Steg und am Oasis Visitor Center halten: Dort sieht man Alligatoren direkt unter sich.',
  },
  'seminole-casino': {
    area: 'Immokalee (ca. 45 Min.)',
    blurb: 'Spielautomaten, Tischspiele, Restaurants und Live-Unterhaltung, betrieben vom Stamm der Seminolen.',
    tip: 'Zutritt ab 21 Jahren. Mit einer Fahrt durch das Farmland und dem Immokalee Pioneer Museum verbinden.',
  },
  'gordon-pass': {
    name: 'Molen am Gordon Pass',
    area: 'Südende des Naples Beach',
    blurb: 'An den Steinmolen, wo die Naples Bay in den Golf mündet, beißen Snook, Rotbarsch (Redfish), Snapper, Stachelmakrelen und Haie.',
    tip: 'Bei laufender Tide angeln, egal in welche Richtung. Vom nächsten Parkplatz ist es ein langer Fußweg am Strand, also leicht packen.',
  },
  'keewaydin-backwater': {
    name: 'Hinterland von Keewaydin und Rookery Bay',
    area: 'Südlich von Naples, per Boot oder Kajak',
    blurb: 'Mangrovenufer und Austernbänke hinter Keewaydin Island, voller Snook, Redfish und Gefleckter Meerforelle.',
    tip: 'Bei ablaufendem Wasser dicht an die Mangrovenwurzeln werfen. Ein lokaler Guide findet Fische, die man allein nie finden würde.',
  },
  'wiggins-pass': {
    area: 'North Naples, im Delnor-Wiggins Pass State Park',
    blurb: 'Ein belebter Durchlass: im Sommer Snook am Strand, in den kühleren Monaten Pompano, Whiting und Schafskopfbrassen.',
    tip: 'Früh am Morgen am Strand Richtung Durchlass gehen und nach Snook schauen, die direkt vor den Füßen in der Rinne ziehen.',
  },
  'ten-thousand-islands-fishing': {
    area: 'Everglades City und Chokoloskee (ca. 45 Min.)',
    blurb: 'Hunderte Mangroveninseln, wo die Everglades auf den Golf treffen. Snook, Redfish, Tarpon und Meerforelle, und kaum ein anderes Boot.',
    tip: 'Beim ersten Mal nicht allein hinausfahren. Die Kanäle sehen alle gleich aus, und die alten Schmuggler kannten sie ein Leben lang. Einen Guide buchen.',
  },
  'offshore-reefs': {
    name: 'Riffe und Wracks vor der Küste',
    area: '15 bis 50 km draußen im Golf',
    blurb: 'Künstliche Riffe, Wracks und Felskanten mit Zackenbarsch, Snapper, Königsmakrele, Cobia und Permit.',
    tip: 'Einen halb- oder ganztägigen Charter buchen. Morgens ist das Meer am ruhigsten. Die Saison für Zackenbarsche ist oft begrenzt, also den Kapitän fragen, was man behalten darf.',
  },
  baker: {
    blurb: 'Das Kunstmuseum von Naples, renoviert und ganzjährig geöffnet.',
    tip: 'Den Veranstaltungskalender von Artis—Naples prüfen. Nebenan spielt die Naples Philharmonic.',
  },
  revs: {
    blurb: 'Eine Sammlung historischer Renn- und Sportwagen von Weltrang.',
    tip: 'Besuch nur mit Zeitfenster-Ticket. Vorher online buchen.',
  },
  waterside: {
    area: 'Pelican Bay, North Naples',
    blurb: 'Die Luxusadresse von Naples: Saks Fifth Avenue, Louis Vuitton, Gucci, Tiffany & Co. und mehr, rund um Lagunen und Wasserfälle.',
    tip: 'Die Wege sind überdacht, also auch ein Plan für Regentage. Zum Mittagessen in eines der Restaurants am Wasser.',
  },
  'gumbo-limbo': {
    area: 'Vanderbilt Beach, im Ritz-Carlton',
    blurb: 'Offenes Fischrestaurant direkt am Strand, mit dem Golf vor Augen.',
    tip: 'Zum Sonnenuntergang früh kommen. Die besten Tische sind zuerst weg.',
  },
  'turtle-club': {
    area: 'Vanderbilt Beach',
    blurb: 'Fisch und Steaks mit Tischen direkt im Sand. Seit 2024 nach Hurrikan Ian wieder geöffnet.',
    tip: 'Nach einem Tisch im Sand fragen und das Essen um den Sonnenuntergang planen.',
  },
  'baleen': {
    area: 'LaPlaya Resort, Vanderbilt Beach',
    blurb: 'Elegante Fischküche auf einer Terrasse über dem Golf, mit preisgekrönter Weinkarte.',
    tip: 'Einen Terrassentisch zum Sonnenuntergang reservieren.',
  },
  'boathouse': {
    area: 'Naples City Dock, Old Naples',
    blurb: 'Fisch aus Neuengland und vom Golf sowie Steaks, direkt an der Bucht, wo die Boote anlegen.',
    tip: 'Happy Hour täglich von 15:30 bis 17:30 Uhr. Bootsfahrer können während des Essens kostenlos anlegen.',
  },
  'm-waterfront': {
    area: 'Village Shops on Venetian Bay',
    blurb: 'Gepflegte moderne amerikanische Küche mit floridianischer Note, mit Blick auf die Venetian Bay.',
    tip: 'Gut für einen besonderen Abend, etwas weniger förmlich als die Michelin-Restaurants.',
  },
  'buzzs': {
    area: 'Vanderbilt Beach, an der hinteren Bucht',
    blurb: 'Seit 1980 in Familienbesitz, mit lockerer Fischküche am Wasser und entspanntem Publikum.',
    tip: 'Günstiger als die Strandresorts und in der Dämmerung genauso schön.',
  },
  'bay-house': {
    area: 'North Naples, am Cocohatchee River',
    blurb: 'Fischküche im Südstaatenstil am Fluss, mit Feuerstelle auf der Terrasse und jeden Abend Livemusik in der Tavern.',
    tip: 'Vor dem Essen etwas an der Feuerstelle trinken.',
  },
  'sea-salt': {
    blurb: 'Eines der bekanntesten Restaurants der Third Street, bekannt für kreative Fischküche.',
    tip: 'Draußen am Gehweg sitzen und Leute beobachten.',
  },
  'barbatella': {
    blurb: 'Lebhafter Italiener mit Pizza, Pasta und eigener Gelato-Theke.',
    tip: 'Gut für Familien. Platz für das Gelato lassen.',
  },
  'ocean-prime': {
    area: 'Inn on Fifth, Fifth Avenue South',
    blurb: 'Steak und Fisch in einem eleganten Speisesaal an der Fifth.',
    tip: 'In der Saison vorher reservieren und mit einem Abendspaziergang über die Fifth verbinden.',
  },
  'trulucks': {
    area: 'Inn on Fifth, Fifth Avenue South',
    blurb: 'Fisch, Steak und frische Krabben, mit lebhafter Bar.',
    tip: 'In der Saison, Mitte Oktober bis Mai, nach Steinkrabben fragen.',
  },
  'bha-bha': {
    blurb: 'Seit vielen Jahren ein Favorit in Naples für persische Küche, eine schöne Abwechslung zum Fisch.',
    tip: 'Mehrere Gerichte zum Teilen bestellen.',
  },
  'the-local': {
    blurb: 'Küche vom Bauernhof auf den Tisch, direkt von Höfen in Florida.',
    tip: 'Die Karte wechselt mit der Saison, also fragen, was diese Woche frisch kam.',
  },
  'rhodes-end': {
    area: 'Clam Pass Beach, Pelican Bay',
    blurb: 'Ein mediterranes Strandcafé am Ende des Clam-Pass-Holzstegs, mit Mittagessen im Sand.',
    tip: 'Nur Kartenzahlung, keine Reservierungen, die Küche schließt um 17 Uhr. Über den Steg laufen oder die Bahn nehmen.',
  },
  'celebration-park': {
    area: 'Bayshore, East Naples',
    blurb: 'Ein Foodtruck-Park am Wasser mit wechselnden Trucks, einer Bar und Picknicktischen am Kanal.',
    tip: 'Mit dem Boot oder Auto anreisen. Kinder lieben es, und auch am Wochenendabend ist viel los.',
  },
  'janes-cafe': {
    blurb: 'Seit Jahren ein Favorit an der Third Street für Frühstück und Brunch.',
    tip: 'Am Wochenende früh kommen, dann zum Strand laufen.',
  },
  'the-cafe-fifth': {
    blurb: 'Unkompliziertes Frühstück oder ein lockeres Mittagessen direkt an der Fifth Avenue.',
    tip: 'Vor dem Shopping einen Tisch draußen sichern.',
  },
  'ejs-bayfront': {
    area: 'Bayfront, nahe Tin City',
    blurb: 'Ein lockeres Lokal für Frühstück und Mittagessen nahe der Bucht.',
    tip: 'Mit einem Spaziergang durch Tin City verbinden.',
  },
  'tommy-bahama': {
    blurb: 'Mittagessen und Drinks im Inselstil an der Third Street, neben dem Laden.',
    tip: 'Ein entspanntes Mittagessen zwischen den Geschäften. Die Kokos-Garnelen sind beliebt.',
  },
  'kilwins': {
    blurb: 'Schokolade, Fudge und Eis, im Laden selbst hergestellt.',
    tip: 'Der perfekte Stopp beim Abendspaziergang über die Fifth.',
  },
  'gelato-co': {
    blurb: 'Gelato und Sorbet, auch ohne Milchprodukte.',
    tip: 'Vorher ein paar Sorten probieren.',
  },
  'cesibon': {
    area: 'Innenstadt, nahe der Fifth Avenue',
    blurb: 'Echtes italienisches Gelato, so nah an Italien wie es hier geht.',
    tip: 'Pistazie probieren.',
  },
  'naples-ice-cream-shoppe': {
    blurb: 'Über 30 Premium-Sorten, dazu Eisbecher, Shakes und Eistorten.',
    tip: 'Abseits der Touristenmeile, also ein guter Stopp nach dem Zoo oder dem Botanischen Garten.',
  },
  'royal-scoop': {
    blurb: 'Hausgemachtes Eis aus Familienhand, mit klassischen und ausgefallenen Sorten.',
    tip: 'Ein lokaler Favorit nach einem Tag am Vanderbilt oder Delnor-Wiggins Beach.',
  },
  'sub-zero': {
    blurb: 'Eis, das vor Ihren Augen mit flüssigem Stickstoff frisch zubereitet wird.',
    tip: 'Kinder lieben die Nebelwolke.',
  },
  'naples-bay-resort-rentals': {
    name: 'Bootsverleih im Naples Bay Resort',
    area: 'Naples Bay, bei Tin City',
    blurb: 'Boote, um die Naples Bay selbst zu erkunden, dazu Kajaks, Paddleboards und Fahrräder.',
    tip: 'Sich vom Personal die Langsamfahrzonen und den Weg nach Keewaydin auf der Karte zeigen lassen. Wer fährt, muss mindestens 25 sein. Ab Jahrgang 1988 braucht man zusätzlich einen Bootssicherheitsausweis oder das befristete Online-Zertifikat.',
  },
  'port-o-call': {
    area: 'East Naples, an der Naples Bay',
    blurb: 'Verleih von Ponton- und Deckbooten, Jetskis gibt es nebenan.',
    tip: 'Pontonboote sind für Familien am einfachsten. Preise ab etwa 274 Dollar für 2 Stunden plus Benzin und Steuer. Wer fährt, muss mindestens 26 sein, und die Boote bleiben in der Bucht.',
  },
  'rose-marina': {
    blurb: 'Pontonboote für 7 oder 10 Personen, dazu Deck- und Offshore-Boote, für einen halben oder ganzen Tag.',
    tip: 'Ein ganzer Tag sind 7 Stunden, ein halber 4. Wer fährt, muss mindestens 25 sein.',
  },
  'dolphin-cove': {
    blurb: 'Ponton-, Angel- und Deckboote für einen halben Tag, einen ganzen Tag oder mehrere Tage.',
    tip: 'Eine gute Wahl, wenn Sie das Boot länger als einen Tag möchten.',
  },
  'gator-boat-rentals': {
    blurb: 'Pontonboote für bis zu 12 Personen und kleine Boote für 4.',
    tip: 'Sie wohnen am Wasser? Das Boot wird auch an Ihren Steg gebracht.',
  },
  'naples-outfitters': {
    blurb: 'Verleih von Kajaks und Paddleboards für Touren in der Bucht und den Mangroven.',
    tip: 'Morgens paddeln, wenn das Wasser ruhig und der Wind schwach ist.',
  },
  'saks': {
    blurb: 'Das Herzstück von Waterside, mit Designermode, Abendgarderobe, Schuhen und Kosmetik.',
    tip: 'Die schnelle Lösung, wenn Sie ein Outfit für eine Gala oder ein feines Abendessen brauchen.',
  },
  'louis-vuitton': {
    blurb: 'Lederwaren, Mode und Accessoires.',
    tip: 'Unter der Woche vormittags ist es am ruhigsten.',
  },
  'gucci': {
    blurb: 'Italienische Mode, Taschen und Schuhe, darunter High Heels und Stiefel.',
    tip: 'Mit Ferragamo ein paar Schritte weiter verbinden.',
  },
  'marissa-collections': {
    blurb: 'Eine berühmte Boutique in Naples für Abendmode und Roben, mit Designern von Alexander McQueen bis Valentino.',
    tip: 'Hier kaufen Einheimische für die großen Wintergalas ein.',
  },
  'john-craig': {
    blurb: 'Ein klassischer Herrenausstatter für Sakkos, Hemden und Resortmode.',
    tip: 'Nach Änderungen fragen, wenn Sie ein paar Wochen bleiben.',
  },
  'tiffany': {
    blurb: 'Diamanten, Verlobungsringe und die berühmte blaue Schachtel.',
    tip: '',
  },
  'van-cleef': {
    blurb: 'Französische Haute Joaillerie, bekannt für die Alhambra-Kollektion.',
    tip: '',
  },
  'waterside-watches': {
    name: 'Rolex und OMEGA',
    blurb: 'Feine Schweizer Uhren von zwei der bekanntesten Marken.',
    tip: 'Für gefragte Modelle gibt es oft Wartelisten, also vorher anrufen.',
  },
  'provident': {
    blurb: 'Ein feiner Juwelier an der Fifth mit Marken wie Cartier und Chopard.',
    tip: '',
  },
  'william-phelps': {
    blurb: 'Individuell entworfener Schmuck, für Sie angefertigt.',
    tip: 'Für ein Einzelstück vor der Abreise rechtzeitig planen.',
  },
  'a-jaron': {
    area: 'Bayshore Arts District',
    blurb: 'Feiner Schmuck im künstlerischen Viertel Bayshore.',
    tip: 'Mit einem Mittagessen im nahen Celebration Park verbinden.',
  },
  'pratts': {
    blurb: 'Designerschuhe, Taschen und Mode für Damen, seit 1975 von derselben Familie geführt, viele Modelle auch in schmalen Weiten.',
    tip: 'Eine Seltenheit, wenn Sie schmale Größen tragen.',
  },
  'lacquaniti': {
    area: 'Innenstadt, gegenüber dem Cambier Park',
    blurb: 'Ein italienischer Schuhmacher mit eigenen handgefertigten Modellen.',
    tip: 'Nach einer individuellen Anpassung fragen.',
  },
  'ferragamo': {
    blurb: 'Das italienische Haus, berühmt für seine Schuhe, dazu Taschen und Mode.',
    tip: '',
  },
  'shop-fifth': {
    blurb: 'Die Hauptstraße von Naples: feine Juweliere wie Provident Jewelers, Boutiquen, Galerien und Einrichtungsläden, dazwischen Straßencafés und Restaurants.',
    tip: 'Nachmittags bummeln und zum Abendessen bleiben. Am schönsten ist die Fifth beim Abendspaziergang.',
    area: 'Innenstadt von Naples',
  },
  'shop-third': {
    area: 'Old Naples, zwei Blocks vom Strand',
    blurb: 'Designerboutiquen wie Marissa Collections und John Craig Clothier in einem hübschen historischen Viertel am Golf.',
    tip: 'Einkaufen, dann zum Sonnenuntergang an den Strand. Samstagmorgens ist Bauernmarkt.',
  },
  'tiburon': {
    area: 'The Ritz-Carlton Golf Resort, North Naples',
    blurb: 'Zwei Plätze von Greg Norman, Gold und Black, ohne klassisches Rough. Jedes Jahr Austragungsort von Profiturnieren.',
    tip: 'Spielen dürfen Hotelgäste und Mitglieder, also ein Paket mit Übernachtung buchen. Die Greenfee liegt etwa zwischen 99 Dollar in der Nebensaison und 500 Dollar in der Hochsaison.',
  },
  'laplaya-golf': {
    blurb: 'Ein Par-72-Platz mit etwa 14 Seen, verbunden mit einem der besten Resorts am Vanderbilt Beach.',
    tip: 'Bei der Zimmerbuchung nach Golfpaketen fragen.',
  },
  'tpc-treviso': {
    blurb: 'Ein TPC-Meisterschaftsplatz, 6.736 Meter von den hinteren Abschlägen.',
    tip: 'Nur von Mai bis Oktober öffentlich. Etwa sieben Tage im Voraus buchen.',
  },
  'lely': {
    area: 'East Naples, am Collier Blvd',
    blurb: 'Zwei öffentliche Par-72-Plätze: Flamingo Island von Robert Trent Jones und The Mustang von Lee Trevino.',
    tip: 'Zwei sehr unterschiedliche Plätze an einer Adresse, also beide bei einer Reise spielen.',
  },
  'hibiscus': {
    blurb: 'Ein Par-71-Platz mit breiten, verzeihenden Fairways, gut für gemischte Gruppen und höhere Handicaps.',
    tip: 'Eine entspannte Runde, die einen Urlaubsschwung nicht bestraft.',
  },
  'valencia-golf': {
    blurb: 'Ein Par-72-Platz mit 6.533 Metern, 2018 renoviert und von Golf Digest mit vier Sternen bewertet.',
    tip: 'Gutes Preis-Leistungs-Verhältnis im Vergleich zu den Resortplätzen.',
  },
  'arrowhead': {
    blurb: 'Ein Par-72-Platz von 1997 mit 16 Seen im Spiel.',
    tip: 'Die Greenfee liegt in der Saison bei etwa 125 bis 145 Dollar.',
  },
  'eagle-lakes': {
    area: 'East Naples, am US-41',
    blurb: 'Ein Par-72-Platz rund um 21 Seen, mit Everglades-Flair.',
    tip: 'Eine der günstigeren Runden der Stadt, unter der Woche ab etwa 49 Dollar.',
  },
  'links-of-naples': {
    blurb: 'Ein kürzerer Par-61-Platz mit Flutlicht für Nachtgolf von November bis April, mittwochs bis samstags.',
    tip: 'Ein Spaß mit Freunden nach dem Abendessen. Eine Runde kostet etwa 65 Dollar, am späten Nachmittag etwa 45 Dollar.',
  },
  'pickleball': {
    blurb: 'Naples nennt sich die Pickleball-Hauptstadt der Welt. In diesem Park finden vom 17. bis 24. April 2027 die US Open Pickleball Championships statt.',
    tip: 'Während der US Open ist der Eintritt zum Gelände und zu den 59 Außenplätzen frei. Den Rest des Jahres nach offenen Spielzeiten im Park schauen.',
  },
  'seventh-south': {
    name: 'Seventh South Waterfront',
    area: 'Bayshore Drive, East Naples',
    blurb: 'Livemusik und spätes Essen am Haldeman Creek, gegenüber vom Celebration Park. Die Bar hat dienstags bis sonntags bis 1 Uhr geöffnet.',
    tip: '2025 aus Old Naples hierher umgezogen. Immer noch die Adresse, wenn alles andere schon zu hat.',
  },
  'limon-rooftop': {
    area: 'AC Hotel, Fifth Avenue South',
    blurb: 'Eine Dachterrassenbar mit Blick auf die Naples Bay, mediterranen Kleinigkeiten und Cocktails.',
    tip: 'Zum Sonnenuntergang kommen. Sonntags gibt es den ganzen Tag zwei Drinks zum Preis von einem.',
  },
  'vine-room': {
    blurb: 'Eine gehobene Cocktail- und Weinlounge mit kleinen Gerichten. Die Plätze sind begrenzt.',
    tip: 'Reservierungen öffnen 14 Tage vorher, also buchen, sobald die Reisedaten feststehen.',
  },
  'london-club': {
    area: 'Bellasera Hotel, Fifth Avenue South',
    blurb: 'Ein Supper Club nur mit Reservierung, mit Meeresfrüchte-Etageren und freiem Live-Jazz freitags und samstags.',
    tip: 'Etwas schicker anziehen. Ein richtiger Abend aus.',
  },
  'blue-martini': {
    blurb: 'Bars drinnen und draußen, Livebands, Themenabende und eine Tanzfläche.',
    tip: 'Happy Hour von 16 bis 20 Uhr. Später am Abend wird daraus ein Tanzclub.',
  },
  'burn-lounge': {
    blurb: 'Eine Zigarren- und Spirituosenlounge mit DJs und Musikern.',
    tip: 'Ein guter Stopp nach dem Essen, wenn Sie gern Zigarre rauchen.',
  },
  'rebeccas': {
    blurb: 'Eine Weinbar mit Verkostungen bis spät und Abendveranstaltungen.',
    tip: 'Mit einem Abendessen im Bayshore-Viertel verbinden.',
  },
  'little-bar': {
    area: 'Goodland, bei Marco Island',
    blurb: 'Eine urige Bar im alten Fischerdorf mit Fisch und fast jeden Abend Livemusik.',
    tip: 'Saisonal geöffnet, etwa Oktober bis Juni. Die Fahrt lohnt sich für die Atmosphäre.',
  },
  'cjs-on-the-bay': {
    blurb: 'Eine Pavillon-Bar am Wasser mit Livemusik und Blick auf den Sonnenuntergang.',
    tip: 'Mit einem Strandtag auf Marco verbinden.',
  },
  'sun-n-fun': {
    blurb: 'Der Wasserpark des Countys: fünf hohe Wasserrutschen, ein Strömungskanal und Becken für jedes Alter, auch für Kleinkinder.',
    tip: 'Er ist saisonal geöffnet, zuletzt ab den Frühjahrsferien. Vorher auf der Website der County-Parks die Termine prüfen.',
  },
  'conservancy': {
    blurb: 'Ein Naturzentrum mit Tierausstellungen, Wanderwegen und einer ruhigen Elektroboot-Fahrt auf dem Fluss.',
    tip: 'Ein guter halber Tag für tierbegeisterte Kinder und passend zur Mangroven-Geschichte im Geschichtsteil.',
  },
  'zoo-kids': {
    name: 'Naples Zoo für Kinder',
    blurb: 'Kinder können Giraffen füttern, Löwen hinter Glas aus nächster Nähe sehen und mit dem Boot an Inseln voller Affen und Lemuren vorbeifahren.',
    tip: 'Früh am Tag hingehen, wenn die Tiere aktiv sind und es kühler ist.',
  },
  'gordon-river-greenway': {
    area: 'Central Naples, beim Zoo',
    blurb: 'Einfache, schattige Holzstege und Wege am Fluss, mitten in der Stadt.',
    tip: 'Fahrräder oder Kinderwagen mitbringen. Der Weg verbindet Zoo und Conservancy.',
  },
  'childrens-garden': {
    name: 'Kindergarten im Botanischen Garten',
    blurb: 'Ein Garten zum Entdecken und Spielen für Kinder im Botanischen Garten.',
    tip: 'Ein bis zwei Stunden einplanen, dann sehen die Erwachsenen den Rest des Gartens.',
  },
  'ritz-spa': {
    blurb: 'Mit 4.700 m² das größte Spa der Gegend, mit Mineral-Außenpool und Dampfbädern.',
    tip: 'Eine Behandlung buchen und den Nachmittag am Pool bleiben.',
  },
  'sanctuary-spa': {
    blurb: 'Ein Spa auf drei Etagen mit großem Thermalbereich, Mineral-Körperritualen, LED-Gesichtsbehandlungen und Kryotherapie.',
    tip: 'Auch bei einer kurzen Behandlung nach dem Thermalbereich fragen.',
  },
  'spaterre': {
    blurb: 'Ein Spa am Strand mit japanischem Badebecken und privaten Infrarotsaunen.',
    tip: 'Mit einem Abendessen zum Sonnenuntergang im BALEEN im selben Resort verbinden.',
  },
  'jw-marco-spa': {
    blurb: 'Ein Spa mit rund 2.200 m² auf zwei Etagen, mit Dampfbädern, Saunen und Kaltwasserbecken.',
    tip: 'Einen ganzen Tag daraus machen, mit Mittagessen auf Marco.',
  },
  'spa-on-fifth': {
    area: 'Inn on Fifth, Innenstadt',
    blurb: 'Ein Spa in der Innenstadt mit Zen-inspirierten Behandlungen und Ruhelounge, auch für Nicht-Hotelgäste.',
    tip: 'Passt gut zwischen Shopping und Abendessen auf der Fifth.',
  },
  'spa-41': {
    blurb: 'Ein Day Spa seit über 30 Jahren, bekannt für Gesichts- und Hautbehandlungen.',
    tip: 'Ein lokaler Favorit abseits der Resorts.',
  },
  'winter-wine': {
    area: 'Januar',
    blurb: 'Eine der bekanntesten Wohltätigkeits-Weinauktionen der USA, mit berühmten Winzern und Köchen.',
    tip: 'Die Karten sind teuer und schnell weg, also früh planen.',
  },
  'marco-art-fest': {
    area: 'Januar, Veterans Community Park, Marco Island',
    blurb: 'Eine Kunstmesse unter freiem Himmel auf Marco Island.',
    tip: 'Mit einem Strandtag auf Marco verbinden.',
  },
  'national-art-fair': {
    area: '19. bis 21. Februar 2027, Cambier Park',
    blurb: 'Die große Kunstmesse des Naples Art Institute in der Innenstadt.',
    tip: 'Am Freitagabend von 17 bis 20 Uhr ist es am wenigsten voll.',
  },
  'seafood-fest': {
    area: 'Februar, Everglades City',
    blurb: 'Steinkrabben, Livemusik und Spaß wie im alten Florida im kleinen Fischerort.',
    tip: 'Früh kommen. Die Parkplätze sind schnell voll, und der Ort ist winzig.',
  },
  'swamp-buggy': {
    area: 'Mehrmals im Jahr, Florida Sports Park',
    blurb: 'Eine wilde, schlammige Tradition aus Naples: selbstgebaute Sumpffahrzeuge rasen durch eine Strecke voller Wasser.',
    tip: 'Kleidung tragen, die schmutzig werden darf.',
  },
  'us-open-pickleball': {
    area: '17. bis 24. April 2027, East Naples Community Park',
    blurb: 'Das größte Pickleball-Turnier der Welt, mit freiem Eintritt zum Gelände.',
    tip: 'Restplätze für den Hauptplatz werden täglich um 7 Uhr ausgegeben.',
  },
  'fourth-of-july': {
    name: 'Unabhängigkeitstag in Naples',
    area: '4. Juli, Innenstadt',
    blurb: 'Eine Parade in der Innenstadt und Feuerwerk über dem Golf.',
    tip: 'Für das Feuerwerk früh einen Platz am Strand sichern.',
  },
  'stone-crab-fest': {
    area: 'Oktober, Tin City und Bayfront',
    blurb: 'Der Auftakt der Steinkrabben-Saison mit Essen, Musik und Booten auf der Bucht.',
    tip: 'Die Saison läuft vom 15. Oktober bis 1. Mai. Die Scheren kalt mit Senfsoße essen.',
  },
  'christmas-third': {
    area: 'November',
    blurb: 'Die Third Street läutet die Weihnachtszeit mit Lichtern, Musik und Shopping ein.',
    tip: 'Mit einem Abendessen an der Third Street verbinden.',
  },
  'night-lights': {
    name: 'Night Lights im Botanischen Garten',
    area: 'Weihnachtszeit, Naples Botanical Garden',
    blurb: 'Der Botanische Garten leuchtet nach Einbruch der Dunkelheit.',
    tip: 'Zeitfenster-Tickets vorher kaufen. Die Wochenenden sind ausverkauft.',
  },
  'dog-beach': {
    area: 'Bonita Springs, ca. 25 Min. nördlich',
    blurb: 'Hunde sind an den Stränden von Collier County verboten, deshalb bringen Besucher aus Naples ihre Hunde hierher zum Toben im Wasser.',
    tip: 'Parken ist kostenlos. Wasser und Handtücher mitbringen: Es gibt Hundeduschen, aber nur eine mobile Toilette.',
  },
  'keewaydin-shelling': {
    name: 'Muschelfahrt nach Keewaydin Island',
    area: 'Ab Tin City oder dem Naples City Dock',
    blurb: 'Eine Bootsfahrt durch die Naples Bay, meist mit Delfinen an der Seite, zu einem Inselstrand ohne Straßen und Gebäude. Dort bleiben ein paar Stunden zum Muschelsuchen.',
    tip: 'Am besten morgens bei Niedrigwasser, besonders nach einer winterlichen Kaltfront. Einen Netzbeutel mitbringen und lebende Muscheln liegen lassen.',
  },
  'sunset-sail': {
    name: 'Segeln zum Sonnenuntergang auf der Sweet Liberty',
    blurb: 'Ein 16 Meter langer Segelkatamaran, der jeden Abend zum Sonnenuntergang in den Golf hinausfährt. Morgens gibt es auch eine Muscheltour und nachmittags eine Naturfahrt.',
    tip: 'In der Saison ein bis zwei Tage vorher buchen. Für die beste Aussicht einen Platz auf den Netzen vorne sichern.',
  },
  'naples-princess': {
    name: 'Dinner-Kreuzfahrt mit der Naples Princess',
    blurb: 'Eine gemütliche Rundfahrt mit Mittag- oder Abendessen durch die Naples Bay, vorbei an Villen am Wasser.',
    tip: 'Gut für Großeltern und alle, die eine ruhige Fahrt mögen. Im Kielwasser nach Delfinen Ausschau halten.',
  },
  'dolphin-explorer': {
    area: 'Marco Island (ca. 30 Min.)',
    blurb: 'Eine Öko-Bootsfahrt, bei der Sie dem 10,000 Islands Dolphin Project helfen, wilde Große Tümmler anhand ihrer Rückenflossen zu erkennen.',
    tip: 'Ideal für Kinder, die sich wie echte Forscher fühlen. Mit einem Mittagessen auf Marco verbinden.',
  },
  manatees: {
    name: 'Seekühe in Port of the Islands',
    area: 'Am US-41, ca. 30 Min. südöstlich',
    blurb: 'In den kühleren Monaten sammeln sich Seekühe im ruhigen, wärmeren Wasser dieses Jachthafens. Kleine Boote fahren hinaus, um sie zu finden.',
    tip: 'Am besten etwa von November bis März an den kältesten Morgen. Langsam fahren und nicht anfassen: Seekühe sind geschützt.',
  },
  'paddle-mangroves': {
    name: 'Paddeln durch die Mangroven',
    area: 'Collier-Seminole State Park und Rookery Bay',
    blurb: 'Im Kajak oder Kanu durch Mangroventunnel gleiten, mit Reihern, springenden Meeräschen und vielleicht einem Alligator.',
    tip: 'Früh losfahren, bevor der Wind auffrischt. Im Collier-Seminole State Park steht auch der Bay City Walking Dredge aus dem Geschichtsteil.',
  },
  'artis-naples': {
    area: 'North Naples, bei Pelican Bay',
    blurb: 'Heimat der Naples Philharmonic, der Hayes Hall und des Baker Museum. Konzerte, Broadway-Tourneen, Jazz und internationale Stars die ganze Saison.',
    tip: 'Die Saison läuft etwa von Oktober bis Mai, große Abende sind schnell ausverkauft. Vor der Reise den Spielplan prüfen.',
  },
  'art-district': {
    area: 'Shirley Street, North Naples',
    blurb: 'Über 100 Künstler in Ateliers und Galerien in alten Lagerhallen, abseits der Touristenpfade. Man kann beim Malen, Glasblasen und Bildhauen zusehen.',
    tip: 'Die Open Studios sind donnerstags und samstags von 13 bis 17 Uhr kostenlos. Den Atelierplan gibt es in der 5450 Shirley Street.',
  },
  'gulfshore-playhouse': {
    area: 'Innenstadt, 1st Ave S Ecke Goodlette-Frank Rd',
    blurb: 'Professionelles Theater in einem neuen Haus, dem Baker Theater and Education Center, eröffnet Ende 2024 mit 368 Plätzen und einer Dachterrasse.',
    tip: 'Früh kommen und vor Vorstellungsbeginn etwas auf der Dachterrasse trinken.',
  },
  'naples-players': {
    area: 'Sugden Community Theatre, Fifth Ave S',
    blurb: 'Das beliebte Gemeinschaftstheater von Naples, mit Musicals und Theaterstücken in einem frisch renovierten Haus direkt an der Fifth Avenue.',
    tip: 'Ein ganzer Abend: Essen auf der Fifth, dann die Vorstellung ein paar Schritte weiter.',
  },
  'art-fairs': {
    name: 'Naples Art Institute und die Kunstmessen',
    area: 'Cambier Park, Innenstadt',
    blurb: 'Das Naples Art Institute zeigt Ausstellungen und veranstaltet die großen Kunstmessen unter freiem Himmel im Cambier Park. Die Naples National Art Fair findet vom 19. bis 21. Februar 2027 statt.',
    tip: 'An Messetagen ist die Innenstadt voll. Früh in einem Parkhaus parken und zu Fuß gehen.',
  },
  'design-district': {
    area: 'Direkt nördlich der Fifth Avenue',
    blurb: 'Ein Viertel zum Bummeln mit Galerien, Einrichtungshäusern, Cafés und kleinen Restaurants.',
    tip: 'Mit dem Gulfshore Playhouse verbinden, das am Rand des Viertels liegt.',
  },
  'venetian-village': {
    area: 'Park Shore, am Wasser',
    blurb: 'Boutiquen, Juweliere und Restaurants am Wasser an einer hübschen Bucht, mit mediterranem Flair.',
    tip: 'Ein spätes Mittagessen am Wasser, dann durch die Läden bummeln. Der Strand von Park Shore ist nur ein paar Minuten entfernt.',
  },
  mercato: {
    area: 'North Naples, am US-41',
    blurb: 'Eine der drei großen Einkaufsmeilen von Naples: Markengeschäfte am Tag und das lebhafteste Nachtleben der Stadt am Abend, mit Restaurants, Bars und dem Silverspot Cinema.',
    tip: 'Am besten an einem Wochenendabend, wenn Restaurants und Terrassen voll sind.',
  },
  'snook-inn': {
    blurb: 'Altes Florida-Fischrestaurant am Marco River mit Chickee-Bar im Freien und Livemusik.',
    tip: 'Bootsfahrer können am Steg anlegen. Zum Sonnenuntergang nach einem Tisch am Geländer fragen.',
  },
  'sale-e-pepe': {
    blurb: 'Feine italienische Küche mit Terrasse und Blick auf den Golf.',
    tip: 'Einen Terrassentisch zum Sonnenuntergang reservieren und sich etwas schick machen.',
  },
  'quinns-marco': {
    blurb: 'Lockeres Open-Air-Restaurant direkt im Sand.',
    tip: 'Ideal für ein langes Mittagessen zwischen zwei Strandrunden.',
  },
  'mangos-dockside': {
    blurb: 'Bistro an der Marina der Esplanade. Hunde sind auf der Terrasse willkommen.',
    tip: 'Nach dem Essen durch die Läden der Esplanade bummeln.',
  },
  'leebe-fish': {
    blurb: 'Kleines, lässiges Fischlokal, bekannt für sein Zackenbarsch-Sandwich.',
    tip: 'Dazu ein Spaziergang durch Olde Marco, das historische Dorf der Insel.',
  },
  'cafe-de-marco': {
    blurb: 'Familiengeführtes Fischrestaurant, seit 1983 auf der Insel.',
    tip: 'Fragen, was heute frisch hereinkam.',
  },
  'dolphin-tiki': {
    blurb: 'Entspannte Tiki-Bar an der Factory Bay.',
    tip: 'Selbst geangelt? Vorher anrufen und fragen, ob sie den Fang zubereiten.',
  },
  'stans-idle-hour': {
    blurb: 'Schräge Bar mit Grill am Wasser im alten Fischerdorf Goodland, berühmt für Livemusik am Sonntag in der Saison.',
    tip: 'An Wintersonntagen früh kommen. Es wird schnell voll.',
  },
  'bubble-room': {
    blurb: 'Überbordende Nostalgie-Deko und berühmt riesige Kuchenstücke. Nach den Hurrikans im Juli 2025 wiedereröffnet.',
    tip: 'Platz für Kuchen lassen oder ein Stück mitnehmen.',
  },
  'mucky-duck': {
    blurb: 'Pub im englischen Stil direkt am Strand. Im März 2026 wiedereröffnet.',
    tip: 'Zum Sonnenuntergang kommen. Einheimische bringen einen Stuhl mit und schauen vom Sand aus zu.',
  },
  'green-flash': {
    blurb: 'Fisch und Meeresfrüchte mit weitem Blick über den Pine Island Sound.',
    tip: 'Am Fenster sitzen und nach Delfinen Ausschau halten.',
  },
  'gramma-dots': {
    blurb: 'Lockeres Mittagslokal an der Sanibel Marina. Im Februar 2026 wiedereröffnet.',
    tip: 'Beim Essen die einlaufenden Boote beobachten.',
  },
  'doc-fords': {
    blurb: 'Inselküche mit karibischen Aromen, benannt nach dem Helden der Romane von Randy Wayne White.',
    tip: 'Einen Rum-Drink und den Fisch nach Inselart probieren.',
  },
  'blue-giraffe': {
    blurb: 'Entspanntes Inselrestaurant, beliebt zum Frühstück.',
    tip: 'Am Wochenende früh kommen, um Wartezeit zu sparen.',
  },
  'tutti-pazzi': {
    blurb: 'Pizza aus dem Holzofen und italienische Gerichte.',
    tip: 'Ein unkompliziertes Familienessen nach dem Strandtag.',
  },
  'over-easy': {
    blurb: 'Helles, fröhliches Frühstückslokal.',
    tip: 'Hier frühstücken, dann bei Ebbe Muscheln suchen.',
  },
  'lazy-flamingo': {
    blurb: 'Lockere Insel-Bar mit Meeresfrüchten.',
    tip: 'Gut für ein kaltes Getränk und einen Korb Meeresfrüchte nach dem Strand.',
  },
  'shell-museum': {
    name: 'Bailey-Matthews National Shell Museum & Aquarium',
    blurb: 'Das einzige Museum der USA, das ganz den Muscheln und ihren Tieren gewidmet ist, mit lebenden Aquarien. Montag bis Samstag 10 bis 17 Uhr geöffnet.',
    tip: 'Vor dem Strand hingehen, dann kann man seine Funde benennen.',
  },
  'causeway-beaches': {
    name: 'Strände am Sanibel Causeway',
    blurb: 'Kleine Strandinseln entlang des Damms mit ruhigem Wasser und Blick auf die Brücke. Seit Mai 2025 wieder offen, mit kostenlosem Parken.',
    tip: 'Für die Fahrt nach Sanibel fällt eine Maut von 6 $ an, bezahlt bei der Hinfahrt.',
  },
  'museum-everglades': {
    blurb: 'Kostenloses Museum des Countys in der Everglades-Wäscherei von 1927. Es erzählt die Geschichte der Stadt, die Barron Collier gebaut hat.',
    tip: 'Der Eintritt ist frei. Vor der Fahrt die Öffnungszeiten prüfen, an manchen Tagen ist geschlossen.',
  },
  'smallwood-store': {
    blurb: 'Ted Smallwoods Handelsposten auf Stelzen von 1906, wo Seminolen und Siedler Handel trieben. Heute ein Museum, die alten Waren stehen noch in den Regalen.',
    tip: 'Kleiner Eintritt. Die Fahrt über den Damm nach Chokoloskee gehört zum Erlebnis.',
  },
  'ten-thousand-islands-tour': {
    name: 'Bootstour durch die Ten Thousand Islands',
    blurb: 'Bootstour durch die Mangroveninseln am Rand des Everglades-Nationalparks, mit Delfinen, Seekühen und Vögeln.',
    tip: 'Auf Delfine achten, die in der Bugwelle mitschwimmen. Im Sommer sind Touren am Morgen kühler.',
  },
  'ec-airboats': {
    name: 'Airboat-Touren',
    blurb: 'Mehrere Airboat-Anbieter fahren durch Mangroven und Sägegras rund um den Ort.',
    tip: 'Morgens ist es kühler und die Vögel sind aktiver. Im Februar und März vorab buchen.',
  },
  'rod-gun-club': {
    blurb: 'Historische Jagd- und Angellodge am Barron River mit holzvertäfelten Räumen und alten Fischtrophäen.',
    tip: 'An der Bar etwas trinken, dann darf man sich umsehen.',
  },
  'camellia-street': {
    blurb: 'Entspanntes Fischlokal am Barron River, bekannt für Tacos mit geschwärztem Fisch.',
    tip: 'Nach einem Tisch am Fluss fragen.',
  },
  'city-seafood': {
    blurb: 'Fischhaus am Wasser, bekannt für handpanierte frittierte Garnelen und in der Saison Steinkrabben.',
    tip: 'Die Steinkrabben-Saison läuft vom 15. Oktober bis 1. Mai.',
  },
  'havana-cafe': {
    blurb: 'Kubanische Sandwiches und Frühstück in einem winzigen Café am Ende der Straße.',
    tip: 'Nur Frühstück und Mittagessen, und nur in der Saison (etwa Oktober bis Mai).',
  },
  'island-cafe-ec': {
    blurb: 'Hausmannskost und frühes Frühstück, wo die Angelguides essen.',
    tip: 'Vor einer frühen Bootstour vorbeikommen.',
  },
  'grimms-stone-crab': {
    blurb: 'Fischmarkt mit frischen Steinkrabbenscheren. Nur zum Mitnehmen, kein Gastraum.',
    tip: 'Die Saison läuft vom 15. Oktober bis 1. Mai. Fragen, ob sie die Scheren für Sie knacken.',
  },
  'ochopee-post-office': {
    name: 'Postamt Ochopee',
    area: 'Ochopee, am Tamiami Trail',
    blurb: 'Gilt oft als kleinstes Postamt der USA, ein winziger Schuppen an der Straße.',
    tip: 'Auf dem Weg nach oder von Everglades City eine Postkarte nach Hause schicken.',
  },
  'depot-museum': {
    area: 'Innenstadt, 1051 Fifth Ave S',
    blurb: 'Der Bahnhof von 1927, an dem die Eisenbahn Naples erreichte, heute ein kleines Geschichtsmuseum.',
    tip: 'Vorher den Geschichtsteil lesen. Ein kurzer, einfacher Stopp in der Innenstadt.',
  },
  cmon: {
    blurb: 'Kindermuseum zum Mitmachen für jüngere Kinder.',
    tip: 'Am besten für Kinder unter 10. Es liegt im North Collier Regional Park: Wenn der Regen aufhört, geht es nach draußen.',
  },
  'palm-cottage': {
    blurb: "Das älteste Haus von Naples, 1895 aus Tabby-Mörtel aus Muschelkalk gebaut. Heute betreibt es die Naples Historical Society, daneben liegen die Norris Gardens.",
    tip: "Machen Sie die Führung und gehen Sie dann einen Block zum Strand. Passt perfekt zum Old-Naples-Rundgang.",
    area: "Old Naples, einen Block vom Pier",
  },
  'water-shuttle': {
    blurb: "Ein Boot zum Ein- und Aussteigen auf der Naples Bay zwischen City Dock und Crayton Cove, mit Tagespass für etwa 20 $.",
    tip: "Nehmen Sie es mittags statt des Autos zwischen Crayton Cove und Tin City. Sie sparen sich die Parkplatzsuche und bekommen eine Bootsfahrt dazu.",
    area: "City Dock und Crayton Cove",
    name: "Wassertaxi in der Naples Bay",
  },
  'miss-naples': {
    blurb: "Eine dreistündige Katamaranfahrt mit Erklärungen und etwa einer Stunde Muschelsuchen an einem Inselstrand.",
    tip: "Nehmen Sie einen Netzbeutel und Wasserschuhe mit. Lebende Muscheln müssen am Strand bleiben, nur leere dürfen mit.",
    area: "Naples Bay",
    name: "Muschel-Tour mit der Miss Naples",
  },
  'pure-florida': {
    blurb: "Eine 90-minütige Fahrt von Tin City durch die Naples Bay bis auf den Golf. Vom selben Steg starten auch Angeltouren.",
    tip: "Bei der Abfahrt am späten Nachmittag gibt es auf dem Rückweg oft Delfine zu sehen.",
    area: "Tin City",
    name: "Pure-Florida-Rundfahrt",
  },
  'clear-kayak': {
    blurb: "Geführte Touren in durchsichtigen Kajaks durch die Mangroventunnel bei Wiggins Pass und Barefoot Beach (Get Up and Go Kayaking).",
    tip: "Buchen Sie morgens, wenn das Wasser ruhig und klar ist. Unter dem Boot sieht man Fische, Rochen und manchmal Seekühe.",
    area: "North Naples, nahe Delnor-Wiggins",
    name: "Mangroven-Tour im gläsernen Kajak",
  },
  'wheels-tours': {
    blurb: "Geführte 90-Minuten-Touren am Pier, durch Old Naples und an den Villen von Port Royal vorbei, zum Beispiel mit Bike Ride USA, Naples E-Bike Tours, Fun in the Sun oder Segway of Naples.",
    tip: "Ideal für den ersten Morgen: In 90 Minuten sehen Sie ganz Old Naples und wissen, wohin Sie zurückkommen möchten.",
    area: "Downtown Naples",
    name: "Touren mit Fahrrad, E-Bike, Trike und Segway",
  },
  'food-tour': {
    blurb: "Ein dreistündiger Rundgang mit Kostproben in Restaurants an der Fifth Avenue mit Paradise Food Tours, dazu Stadtgeschichte zwischen den Stationen.",
    tip: "Am besten am ersten ganzen Tag buchen. Dann wissen Sie, in welche Restaurants Sie zum Abendessen zurückwollen.",
    area: "Fifth Avenue South",
    name: "Kulinarische Tour „Feast on 5th“",
  },
  'third-street-market': {
    blurb: "Samstagvormittags-Markt in Old Naples mit Obst und Gemüse, Blumen, Gebäck und Honig aus der Gegend.",
    tip: "Kommen Sie früh, holen Sie sich Kaffee und Gebäck und bummeln Sie dann über die Third Street, bevor es voll wird.",
    area: "Third Street South",
    name: "Bauernmarkt Third Street South",
  },
  'cambier-park': {
    blurb: "Ein schattiger Park mitten in der Stadt mit großem Spielplatz, Tennisplätzen und einer Konzertmuschel mit kostenlosen Konzerten in den kühleren Monaten.",
    tip: "Schauen Sie in den Konzertplan. Decke mitnehmen und Essen zum Mitnehmen an der zwei Blocks entfernten Fifth Avenue holen.",
    area: "Downtown Naples, an der Eighth Street",
  },
  'freedom-park': {
    blurb: "Ein ruhiger Park rund um ein renaturiertes Feuchtgebiet, mit etwa einem Kilometer Holzsteg, auf dem man Watvögel und Schildkröten sieht.",
    tip: "Kostenlos, selten voll und mitten in der Stadt. Gut für einen kurzen Naturspaziergang, wenn es nicht bis Corkscrew reicht.",
    area: "Golden Gate Parkway",
  },
  'sports-complex': {
    blurb: "Eine große Sportanlage mit Open-Air-Bar, Seeweg, riesiger Leinwand für Film- und Spielabende und dem Fußballclub FC Naples.",
    tip: "Im Veranstaltungskalender stehen kostenlose Kinoabende und Public Viewings. Hier verbringen viele Einheimische ihre Wochenendabende.",
    area: "North Naples, an der I-75",
  },
  'flamingo-flea': {
    blurb: "Ein großer Wochenend-Flohmarkt mit Hunderten Ständen, Obst und Gemüse und Essen.",
    tip: "Der Eintritt ist frei. Samstagvormittag hingehen und Bargeld für die kleineren Stände mitnehmen.",
    area: "Bonita Springs",
    name: "Flohmarkt Flamingo Island",
  },
  'promenade-bonita': {
    blurb: "Läden, Galerien und Restaurants unter freiem Himmel entlang schattiger Wege.",
    tip: "Ruhiger als Waterside und Mercato. Am besten mit Abendessen und Sonnenuntergang am Bonita Beach verbinden.",
    area: "Bonita Springs",
  },
  'coastland': {
    blurb: "Das überdachte Einkaufszentrum von Naples mit Kaufhäusern, Food Court und Spielbereich für Kinder.",
    tip: "Das einzige große Einkaufszentrum unter einem Dach, deshalb ist es an Regennachmittagen voll. Lieber vormittags hingehen.",
    area: "Central Naples, an der US-41",
  },
  'great-wolf': {
    blurb: "Ein Resort mit großem Indoor-Wasserpark: Rutschen, ein Strömungskanal und ein Wellenbad, bei jedem Wetter.",
    tip: "Tagespässe gibt es, wenn das Hotel nicht ausgebucht ist. Vorher anrufen, besonders an Regentagen.",
    area: "North Naples, an der I-75",
  },
  'wonder-gardens': {
    blurb: "Ein Garten aus dem alten Florida von 1936, heute eine gemeinnützige Auffangstation für gerettete Vögel und Reptilien, mit Fütterungen.",
    tip: "Buchen Sie die Fütterung der Loris und Schildkröten. Daran erinnern sich Kinder länger als an jede Wasserrutsche.",
    area: "Bonita Springs, Old 41",
  },
  'baker-park': {
    blurb: "Ein städtischer Park am Fluss mit Spielplätzen, Wasserspielplatz, Rundweg und Kajak-Einstieg.",
    tip: "Kostenlos, mit Schatten und Toiletten. Gut zu verbinden mit einem Spaziergang hinüber zum Gordon River Greenway.",
    area: "Downtown Naples, am Gordon River",
  },
  'coral-cay': {
    blurb: "Eine Minigolfanlage im Piratenstil mit Wasserfällen und Höhlen.",
    tip: "Gut für den Abend nach dem Strand, wenn es kühler wird.",
    area: "East Naples, an der US-41",
  },
  'theatrezone': {
    blurb: "Professionelles Musiktheater mit Broadway-Darstellern in einem kleinen Saal, in der Saison von Winter bis Frühling.",
    tip: "Die Plätze sind nah an der Bühne und die Vorstellungen oft ausverkauft. Buchen Sie, sobald Ihre Reisedaten feststehen.",
    area: "Naples",
  },
  'arte-viva': {
    blurb: "Eine Saison lang Kunst und Kultur der Hispanics mit Ausstellungen, Konzerten und Veranstaltungen bei Artis—Naples, im Depot Museum, im Botanischen Garten, im CMON und in Immokalee.",
    tip: "Achten Sie auf die Kunstinstallation im Zentrum von Immokalee, wenn Sie zum Pioneer Museum oder ins Casino fahren.",
    area: "In ganz Naples, die ganze Saison",
  },
  'sails': {
    blurb: "Ein glamouröses mediterranes Fischrestaurant, in dem Sie Ihren ganzen Fisch aus einer Auslage auf Eis aussuchen.",
    tip: "Lassen Sie sich die Fischauslage erklären. Das ist schon die halbe Freude.",
    area: "Fifth Avenue South",
  },
  'ritz-grill': {
    blurb: "Ein klassisches Steakhaus im Clubstil im Strandresort, mit dunklem Holz, Prime-Steaks und klassischer Martinikarte.",
    tip: "Erst bei Sonnenuntergang einen Drink auf der Terrasse, dann zum Essen hinein.",
    area: "Vanderbilt Beach, im Ritz-Carlton",
  },
  'sizzle': {
    blurb: "Vier Wochen, in denen viele Restaurants der Gegend Festpreis-Menüs zum Mittag- und Abendessen anbieten. Ein Teil geht an einen guten Zweck.",
    tip: "Die günstigste Art, die feinen Restaurants auszuprobieren. Früh im Monat reservieren.",
    area: "September",
  },
  'wine-food': {
    blurb: "Ein eintägiges Festival mit Kostproben von Restaurants und Weinen und Kochvorführungen.",
    tip: "Mit dem Frühzugangs-Ticket haben Sie eine Stunde vor dem großen Andrang.",
    area: "November, Paradise Coast Sports Complex",
  },
  'nye-naples': {
    blurb: "Feuerwerk am Naples Pier um Mitternacht, dazu Partys und Dinner in den Strandresorts und Rooftop-Bars.",
    tip: "Seien Sie bis 23 Uhr am Strand und gehen Sie über einen Strandzugang in einer Seitenstraße hin. Die Parkplätze in der Innenstadt sind früh voll.",
    area: "31. Dezember",
    name: "Silvester in Naples",
  },
  'everblades': {
    blurb: "Profi-Eishockey der Minor League von Oktober bis April, etwa 25 Minuten nördlich von Naples.",
    tip: "Ein lauter, lustiger Abend, an den die meisten Besucher nie denken. Prima für einen Regenabend.",
    area: "Hertz Arena, Estero",
    name: "Eishockey der Florida Everblades",
  },
  'collier-seminole': {
    blurb: "Ein State Park in den Mangroven mit Kajakroute auf dem Blackwater River und dem alten „Walking Dredge“, einem Schreitbagger, der beim Bau des Tamiami Trail half.",
    tip: "Schauen Sie sich den Bagger an, nachdem Sie die Geschichte des Tamiami Trail im Geschichtsteil gelesen haben. Dann wird sie lebendig.",
    area: "An der US-41, etwa 25 Min. südöstlich",
  },
  'fakahatchee': {
    blurb: "Ein langer Sumpfwald, die „Orchideen-Hauptstadt Nordamerikas“, Heimat der seltenen Geisterorchidee, mit dem Holzsteg Big Cypress Bend und der Schotterstraße Janes Scenic Drive.",
    tip: "Fahren Sie frühmorgens langsam den Janes Scenic Drive. Sie sehen Alligatoren und Watvögel und mit Glück einen Florida-Panther.",
    area: "Copeland, etwa 45 Min. südöstlich",
  },
  'immokalee-museum': {
    blurb: "Eine 13 Hektar große Pionier-Rinderfarm aus dem frühen 20. Jahrhundert mit den alten Gebäuden, Werkzeugen und Geschichten der Familien, die sich am Big Cypress niederließen.",
    tip: "Kostenlos. Unterwegs mit Corkscrew Swamp verbinden und im Zentrum von Immokalee mexikanisch zu Mittag essen.",
    area: "Immokalee, etwa 50 Min. landeinwärts",
  },
  'lake-trafford': {
    blurb: "Der größte See im Südwesten Floridas, bekannt für Barschangeln, Vögel und viele Alligatoren, mit Airboat-Fahrten ab dem Hafen.",
    tip: "Die Airboat-Fahrt hier ist ruhiger und günstiger als in Everglades City, und Alligatoren sieht man fast sicher.",
    area: "Immokalee",
  },
  'ave-maria': {
    blurb: "Eine kleine, geplante Stadt rund um die Ave Maria University und ihre auffällige moderne Kirche, mit Festen im Winter.",
    tip: "Fahren Sie zu einem der Winterfeste (Winter Festival im Januar, Blues, Brews & BBQ im Februar, Margaritas & Tacos im März).",
    area: "Etwa 40 Min. östlich",
  },
  'mound-house': {
    blurb: "Ein Museum auf einem 2.000 Jahre alten Muschelhügel der Calusa, mit einer Ausstellung im Hügel und Kajaktouren.",
    tip: "Der beste Ort, um die Calusa-Geschichte aus dem Geschichtsteil mit eigenen Augen zu sehen.",
    area: "Fort Myers Beach",
  },
  'imaginarium': {
    blurb: "Ein Wissenschaftsmuseum zum Anfassen mit Aquarium, Streichelbecken und Hurrikan-Simulator.",
    tip: "An einem Regentag mit Kindern die 40 Minuten Fahrt wert. Mit Mittagessen in Downtown Fort Myers verbinden.",
    area: "Fort Myers",
  },
  'marco-museum': {
    blurb: "Kostenloses Museum über die Calusa-Vergangenheit und die Pionierzeit der Insel, mit der berühmten Key-Marco-Katze, einer Leihgabe des Smithsonian.",
    tip: "Die Key-Marco-Katze ist eines der berühmtesten indianischen Fundstücke Floridas. Nicht verpassen.",
    area: "Marco Island",
  },
  'marco-arts': {
    blurb: "Eine kostenlose Galerie mit Kunst aus der Region und einem Laden mit Werken von Künstlern der Insel.",
    tip: "Ein guter Halt für ein Mitbringsel, das kein T-Shirt ist.",
    area: "Marco Island",
  },
  'captiva-cruises': {
    blurb: "Bootsfahrten von Captiva zu Inseln ohne Straße: Cabbage Key zum Mittagessen, Cayo Costa zum Muschelsuchen, dazu Delfin- und Sonnenuntergangsfahrten.",
    tip: "Der Klassiker ist der Ausflug nach Cabbage Key zum Mittagessen. Die Wände des Restaurants sind mit signierten Dollarscheinen beklebt.",
    area: "Captiva Island",
  },
  "murder-mystery-train": {
    name: "Krimi-Dinner im Zug",
    blurb: "Ein Fünf-Gänge-Menü in einem historischen Zug, während um Sie herum ein komödiantischer Kriminalfall gespielt wird. In jedem Wagen gewinnt der beste Detektiv einen Preis.",
    tip: "Mittwoch bis Sonntag abends, etwa 135 bis 140 Dollar pro Person plus Steuer und Trinkgeld. 45 Minuten vorher einchecken und in der Saison Wochen im Voraus buchen.",
    area: "Fort Myers, Colonial Station",
  },
  "pirate-cruise": {
    name: "Salty Sam's Piratenfahrt",
    blurb: "Eine 90-minütige Piratenshow auf einem Piratenschiff: Geschichten, Schatzkarten, Spiele, Kinderschminken und Tanzparty, oft begleitet von Delfinen.",
    tip: "Reservierung nötig. Kinder dürfen als Piraten verkleidet kommen, für die Erwachsenen gibt es eine Bar.",
    area: "Fort Myers Beach",
  },
  "fasttrax": {
    name: "FastTrax (früher Zoomers)",
    blurb: "Go-Karts drinnen und draußen, Autoscooter-Boote, Duckpin-Bowling und eine große Spielhalle, dazu Essen und Getränke für die Eltern.",
    tip: "Liegt auf dem Weg nach Fort Myers Beach und passt gut zu einem Strandtag. Kinder haben eine eigene Kartbahn.",
    area: "Fort Myers, an der Summerlin Road",
  },
  "captain-bobs": {
    name: "Captain Bob's Excellent Adventure",
    blurb: "Eine halbtägige Öko-Tour für Familien: eine Stunde Propellerboot durch den Sumpf auf der Suche nach Alligatoren und Vögeln, danach eine Reptilienshow zum Anfassen.",
    tip: "Vormittags, etwa 9 bis 13 Uhr, an einigen Tagen pro Woche. Abholung in Naples, Fort Myers oder Sanibel möglich, so muss niemand fahren.",
    area: "Everglades City",
  },
  "escape-rooms": {
    name: "Escape Room Adventures",
    blurb: "Acht Escape Rooms mit verschiedenen Themen, vom ägyptischen Grab bis zum Diamantenraub. Jedes Spiel dauert 60 Minuten.",
    tip: "Für etwa 2 bis 7 Spieler pro Raum. Ein guter Plan für einen Regennachmittag mit Teenagern.",
    area: "Fort Myers, South Cleveland Avenue",
  },
  "naples-trolley": {
    name: "Naples Trolley Tours",
    blurb: "Eine zweistündige Rundfahrt mit Erklärungen in einer nostalgischen Straßenbahn an über 100 Sehenswürdigkeiten vorbei, den ganzen Tag mit Ein- und Aussteigen.",
    tip: "Fahren Sie erst die ganze Runde, um sich zu orientieren, und steigen Sie dann dort aus, wo es Ihnen gefallen hat. Ideal am ersten Tag.",
    area: "Old Naples und Downtown",
  },
  "capt-jp": {
    name: "Capt. JP Raddampfer",
    blurb: "Ein großer, 33 Meter langer Raddampfer auf dem Caloosahatchee River, mit Mittags-, Abend-, Sonnenuntergangs- und Rundfahrten.",
    tip: "Reservierung nötig. Mit den Edison and Ford Winter Estates wird daraus ein ganzer Tag in Fort Myers.",
    area: "Downtown Fort Myers",
  },
  "speedys-airboat": {
    name: "Speedy's Airboat Tours",
    blurb: "Einstündige Propellerbootfahrten durch Mangroventunnel und Sägegras auf einem großen privaten Gelände.",
    tip: "Touren den ganzen Tag, etwa 9 bis 17 Uhr. Fragen Sie nach den Mangroventunneln, sie sind das Highlight.",
    area: "Everglades City",
  },
  "wootens": {
    name: "Wooten's Airboat & Swamp Buggy Tours",
    blurb: "Ein klassischer Everglades-Stopp am Tamiami Trail: Propellerboot über das Grasland, Sumpfbuggy durch den Zypressenwald und ein Tierpark mit über 100 Alligatoren.",
    tip: "Bleiben Sie für die Alligatorshow, man darf einen kleinen Alligator halten. Lässt sich gut mit Everglades City verbinden.",
    area: "Tamiami Trail East, bei Ochopee",
  },
  "bonita-fairways": {
    name: "Bonita Fairways",
    blurb: "Ein öffentlicher 18-Loch-Kurzplatz (Par 61), meist Par 3 und einige Par 4. Cart ist im Greenfee enthalten.",
    tip: "Schnell und entspannt, etwa drei Stunden für 18 Löcher. Gut für Anfänger, Kinder und eine Runde am Ankunftstag nahe dem Flughafen.",
    area: "Bonita Springs",
  },
  "marcus-daniel": {
    name: "Marcus Daniel Tobacconist",
    blurb: "Ein Zigarrengeschäft, in dem Einheimische nach dem Essen auf eine Zigarre und ein Gespräch vorbeikommen. Die Zigarren werden in Little Havana von Hand gerollt.",
    tip: "Freitagabends, etwa 16 bis 20 Uhr, wird live gerollt.",
    area: "Naples",
  },
  "parasail-fmb": {
    name: "Parasailing in Fort Myers Beach",
    blurb: "Am Fallschirm 90 bis 120 Meter über dem Golf schweben, allein oder zu zweit. Paradise Parasail und Ranalli Parasail starten direkt am Strand.",
    tip: "Am besten vormittags, wenn das Wasser am ruhigsten ist. Bei Wind am Nachmittag fallen Flüge oft aus.",
    area: "Fort Myers Beach",
  },
  "pinchers-tin-city": {
    name: "Pinchers in Tin City",
    blurb: "Ein lockeres Fischlokal am Wasser in Tin City: Krebsbeine, Zackenbarsch-Sandwiches, frittierte Garnelen und kalte Getränke auf einer Terrasse über der Bucht.",
    tip: "Ein einfaches Familien-Mittagessen beim Bummel durch Tin City. Draußen sitzen und den Booten zusehen.",
    area: "Tin City, an der Naples Bay",
  },
  'pewter-mug': {
    area: 'North Naples, am US-41',
    blurb: 'Steakhaus in Naples seit 1970, bekannt für Prime Rib und eine Suppen- und Salatbar, die zu jedem Hauptgericht dazugehört.',
    tip: 'Es zieht ein Stück weiter nördlich am US-41 in das ehemalige Fish Crazy. Prüfen Sie vorher die Adresse.',
  },
  spankys: {
    area: 'East Naples, Airport-Pulling Road',
    blurb: 'Familienliebling seit 1984 voller Nostalgie-Deko. Die Salatbar ist ein Ford Modell T von 1924.',
    tip: 'Toll mit Kindern. Einheimische bestellen Burger, Chicken Tenders und Prime Rib.',
  },
  ridgway: {
    area: 'Third Street South',
    blurb: 'Seit 2001 eine feste Größe an der Third Street, vom Naples-Gastronomen Tony Ridgway: amerikanische Küche mit französischer Technik.',
    tip: 'Gut für ein entspanntes Mittagessen nach dem Bummel über die Third Street.',
  },
  'jacks-bait-shack': {
    area: 'North Naples, Imperial Golf Course Blvd',
    blurb: 'Unkomplizierte Fischbar im Viertel mit voller Bar, Terrasse und Fernsehern fürs Spiel, zu Preisen, die Einheimische mögen.',
    tip: 'Gut, um mit den Stammgästen ein Spiel zu schauen.',
  },
  'nn-country-club': {
    area: 'North Naples, am US-41',
    blurb: 'Kein Golfclub, sondern eine günstige, gemütliche Kneipe im Viertel mit Billardtischen, Darts, vielen Fernsehern, Karaoke und an manchen Abenden Livemusik.',
    tip: 'Einheimische kommen freitags zum Fischessen satt. Geöffnet bis etwa 2 Uhr.',
  },
  'midnight-tavern': {
    area: 'East Naples, Davis Blvd',
    blurb: 'Lokale Kneipe und Sportsbar mit Barfood, Getränkeangeboten, hundefreundlicher Terrasse und Livebands von Donnerstag bis Samstag.',
    tip: 'Die Bands fangen meist gegen 20 Uhr an. Am Wochenende bis 2 Uhr geöffnet.',
  },
  dogtooth: {
    area: 'North Naples, Shirley Street',
    blurb: 'Sport- und Musikbar mit echter Bühne und Tanzfläche, Billard und Darts. Fast jeden Abend lokale Bands, von Country und Rock bis Blues.',
    tip: 'Dienstags ist Jam-Abend, dann spielen lokale Musiker mit.',
  },
  'south-street': {
    area: 'Pine Ridge Road, Naples',
    blurb: 'Bar mit Backsteinwänden, 40 Bieren vom Fass, Pizza und Cheesesteaks und jeden Abend Livemusik: lokale Bands, Open Mic und sonntags Reggae.',
    tip: 'Gut für einen lockeren Abend mit einer größeren Gruppe.',
  },
  'cracklin-jacks': {
    area: 'Golden Gate, östlich von Naples',
    blurb: 'Alte Florida-Küche im Cracker-Stil: Alligator, Froschschenkel und Wels. 2025 in der TV-Sendung Diners, Drive-Ins and Dives.',
    tip: 'Noch nie Alligator gegessen? Fangen Sie mit den frittierten Häppchen an. Es schmeckt mild, ein bisschen wie Hähnchen.',
  },
  'triad-seafood': {
    blurb: 'Ein echter Fischereibetrieb am Barron River, mit Steinkrabben satt in der Saison und frittiertem Alligatorschwanz.',
    tip: 'Die Steinkrabben-Saison läuft vom 15. Oktober bis 1. Mai. Essen Sie auf dem Steg und sehen Sie den Booten beim Entladen zu.',
  },
  'fc-naples': {
    name: 'FC Naples (Fußball)',
    area: 'Paradise Coast Sports Complex, North Naples',
    blurb: 'Das Profi-Fußballteam von Naples spielt in der USL League One, mit Heimspielen vom Frühjahr bis in den Herbst in einem Stadion für 5.000 Zuschauer an der I-75.',
    tip: 'Rasenplätze auf dem Wall gibt es ab etwa 8 $, also eine Decke mitbringen. Anstoß ist meist um 19 oder 19:30 Uhr, der Blue Lot nördlich des Stadions ist kostenlos.',
  },
  'red-sox-spring': {
    name: 'Frühjahrstraining der Boston Red Sox',
    area: 'JetBlue Park, Fort Myers (ca. 45 Min.)',
    blurb: 'Die Red Sox trainieren in einer Kopie des Fenway Park, samt Green Monster. 2027 geht es am 19. Februar los, mit 17 Heimspielen bis Ende März.',
    tip: 'Wochenendspiele gegen die Yankees und Twins sind zuerst ausverkauft. Die meisten Spiele sind nachmittags, also Hut und Sonnencreme mitnehmen.',
  },
  'twins-spring': {
    name: 'Frühjahrstraining der Minnesota Twins',
    area: 'Hammond Stadium, Fort Myers (ca. 40 Min.)',
    blurb: 'Die Twins bestreiten 2027 15 Heimspiele, los geht es am 19. Februar gegen die Rays. Am 18. März empfangen sie die Red Sox zum Chairman\u2019s Cup.',
    tip: 'Hammond liegt etwas näher an Naples als der JetBlue Park, und Karten sind oft leichter zu bekommen als für die Red Sox.',
  },
  'rays-spring': {
    name: 'Frühjahrstraining der Tampa Bay Rays',
    area: 'Charlotte Sports Park, Port Charlotte (ca. 1 Std. 15 Min.)',
    blurb: 'Die Rays sind 2026 nach Hurrikan-Reparaturen nach Port Charlotte zurückgekehrt. Ein entspannter Ballpark mit einem Holzsteg rund ums Outfield.',
    tip: 'Verbinden Sie es auf dem Heimweg mit einem Halt in Punta Gorda.',
  },
  'braves-spring': {
    name: 'Frühjahrstraining der Atlanta Braves',
    area: 'CoolToday Park, North Port (ca. 1 Std. 20 Min.)',
    blurb: 'Seit 2019 das Frühjahrsquartier der Braves, mit Rasen und Bar im Outfield.',
    tip: 'Die Rasenplätze sind der günstigste Eintritt, und Kinder lieben sie.',
  },
  'sarasota-spring': {
    name: 'Frühjahrstraining der Orioles und Pirates',
    area: 'Sarasota und Bradenton (ca. 2 Std.)',
    blurb: 'Die Orioles spielen im Ed Smith Stadium in Sarasota, die Pirates im LECOM Park in Bradenton, dem ältesten Stadion der Grapefruit League.',
    tip: 'Lohnt sich, wenn Sie ohnehin Sarasotas Strände oder das Ringling Museum besuchen.',
  },
};

export const DE_TOURS: Record<
  string,
  { title: string; length: string; bestTime: string; intro: string; stops: { what: string; tip?: string; next?: string }[] }
> = {
  'old-naples-stroll': {
    title: 'Spaziergang durch Old Naples',
    length: 'Ca. 2 Stunden, 3 km',
    bestTime: 'Am Nachmittag starten und zum Sonnenuntergang enden',
    intro:
      'Naples begann in den 1880er-Jahren als winziger Badeort am Golf. Dieser Rundgang führt von der Hauptstraße zum Strand und zur Bucht, vorbei an den alten Häuschen, mit denen alles anfing.',
    stops: [
      { what: 'Mit einem Kaffee auf der Hauptstraße von Naples starten und ein paar Blocks Galerien und Boutiquen erkunden.', tip: 'Im städtischen Parkhaus einen Block abseits parken.', next: '5 Min. zu Fuß Richtung Süden auf der 8th St' },
      { what: 'Schattiger Park in der Innenstadt mit Musikpavillon, Konzerten und Kunstmärkten in der Saison.', next: '5 Min. zu Fuß zur Third Street' },
      { what: 'Das historische Einkaufsviertel in alten Strandhäuschen, zwei Blocks vom Golf entfernt.', tip: 'Samstagmorgens ist hier Bauernmarkt.', next: '3 Min. zu Fuß zur Broad Avenue' },
      { what: 'Dieses 1921 erbaute Haus war das erste Rathaus und Gericht von Naples und im Lauf der Jahre auch Postamt, Apotheke, Bibliothek, Kino und Theater.', tip: 'Heute ein Privatgebäude, also vom Gehweg aus bewundern.', next: '8 Min. zu Fuß Richtung Golf über die 12th Ave S' },
      { what: 'Erbaut 1895, eines der ältesten Häuser in Naples, heute betrieben von der Naples Historical Society. Verpassen Sie nicht die Norris Gardens hinter dem Haus mit ihren tropischen Pflanzen.', tip: 'Öffnungszeiten vorher prüfen, wenn Sie es von innen sehen möchten.', next: '2 Min. zu Fuß zum Strand' },
      { what: 'Der historische Pier wird nach Hurrikan Ian neu gebaut und soll etwa Mitte 2027 zurück sein. Der Strand daneben ist weiterhin der klassische Ort für den Sonnenuntergang. In der Nähe stand das Naples Hotel, das Resort von 1889, mit dem die Stadt begann; die Gäste kamen mit dem Dampfschiff am Pier an.', tip: 'Achten Sie an klaren Abenden auf den grünen Blitz in der Sekunde, in der die Sonne verschwindet.', next: '2 Min. zu Fuß zum Gulf Shore Blvd' },
      { what: 'Spazieren Sie durch die ruhigen Straßen des historischen Viertels, wo alte Holz-Strandhäuschen mit breiten Veranden noch zwischen den großen neuen Villen stehen. Früher führte ein Kanal mitten durch dieses Viertel.', tip: 'Das sind Privathäuser, bleiben Sie also auf Straße und Gehweg.', next: '15 Min. zu Fuß nach Osten über die 12th Ave S zur Bucht' },
      { what: 'Enden Sie an der Buchtseite der Stadt, wo die Angelboote anlegen. Ein Abendessen im The Dock at Crayton Cove ist in Naples Tradition.', tip: 'The Dock nimmt keine Reservierungen an, zum Sonnenuntergang in der Saison mit Wartezeit rechnen.' },
    ],
  },
  'real-naples-drive': {
    title: 'Das echte Naples',
    length: 'Fast ein ganzer Tag, ca. 160 km hin und zurück',
    bestTime: 'Um 9 Uhr losfahren, am Nachmittag zurück',
    intro:
      'Die meisten Besucher verlassen den Strand nie. Diese Fahrt zeigt das Naples, das langjährige Einheimische kennen: den alten Hafen, die weiten Estates und den Rand der Everglades.',
    stops: [
      { what: 'Ein lange vergessener Teil von East Naples, heute voller Wandbilder, kleiner Galerien und lokaler Treffpunkte.', tip: 'In der Nähe frühstücken und ein paar Blocks an den Wandbildern entlanggehen.', next: '5 Min. Fahrt' },
      { what: 'Alte Fischverarbeitungshallen aus der Zeit, als Naples noch ein Fischerort war, heute Läden an der Bucht.', next: '3 Min. Fahrt' },
      { what: 'Der Bahnhof von 1927, der die ersten Züge nach Naples brachte, heute ein kostenloses Geschichtsmuseum.', next: '5 Min. Fahrt nach Osten auf dem US-41' },
      { what: 'Rund zwei Hektar Kreisgeschichte: eine Holzfäller-Lokomotive, ein Sherman-Panzer, Swamp Buggys, ein Seminolendorf, restaurierte alte Häuschen aus Naples und ein Garten mit heimischen Pflanzen.', tip: 'Eintritt frei, dienstags bis samstags von 9 bis 16 Uhr.', next: '25 Min. Fahrt nach Nordosten über Airport-Pulling Rd und Golden Gate Pkwy' },
      { what: 'Große bewaldete Grundstücke, Pferde und Schotterstraßen. Hier wohnen viele Mitglieder unserer Neighbors-Gruppen, und es ist ganz anders als die Strandseite der Stadt.', tip: 'Auf den Nebenstraßen langsam fahren. Rehe, Truthähne und Panther-Warnschilder gehören zur Landschaft.', next: '40 Min. Fahrt nach Süden über den Collier Blvd zum US-41, dann nach Osten' },
      { what: 'Diese Maschine von 1924 „lief“ auf riesigen Füßen durch den Sumpf, grub den Kanal und schüttete den Damm auf, aus dem der Tamiami Trail wurde. Sie ist ein nationales Technikdenkmal.', tip: 'Sie steht im Collier-Seminole State Park, der eine kleine Eintrittsgebühr pro Auto verlangt.', next: '25 Min. Fahrt nach Osten auf dem US-41' },
      { what: 'Der US-41 führt schnurgerade durch Zypressensumpf und Sägegras. In den Kanälen neben der Straße nach Alligatoren und Watvögeln Ausschau halten.', tip: 'Nur an markierten Stellen anhalten. Die Seitenstreifen sind schmal.', next: '5 Min. Fahrt nach Osten, über die SR-29 hinaus' },
      { what: 'Das kleinste Postamt der Vereinigten Staaten, ein winziger weißer Schuppen an der Straße, der immer noch Briefmarken verkauft und Post annimmt.', tip: 'Schicken Sie von hier eine Postkarte ab. Ein tolles Andenken.', next: '5 Min. zurück nach Westen, dann 15 Min. nach Süden auf der SR-29' },
      { what: 'Ein winziger Fischerort am Rand der Ten Thousand Islands. Bis 1962 war er Kreisstadt: Sehen Sie das Gericht von 1928 und das Museum of the Everglades in der alten Wäscherei von 1927, dann den historischen Handelsposten Smallwood Store auf Chokoloskee.', tip: 'Die Steinkrabben-Saison läuft von Mitte Oktober bis Mai, und hier gibt es sie frisch.' },
    ],
  },
};


export const DE_HISTORY_INTRO =
  'Naples entwickelte sich in rund hundert Jahren von einer Mangrovenwildnis, die nur per Boot erreichbar war, zu einer der wohlhabendsten Städte Amerikas. So ist es passiert, mit den Geschichten, die alteingesessene Einwohner bis heute erzählen.';

/** Keyed by the ids in src/data/history.ts */
export const DE_HISTORY: Record<string, { when: string; title: string; text: string }> = {
  calusa: {
    when: 'Vor 1700',
    title: 'Die Calusa, das „Muschelvolk“',
    text: 'An dieser Küste leben seit Jahrtausenden Menschen. Als die Spanier kamen, beherrschten die Calusa Südwestflorida. Sie betrieben keinen Ackerbau, sondern lebten von Fisch und Muscheln der Flussmündungen und bauten ihre Siedlungen auf riesigen Muschelhügeln. Juan Ponce de León gilt als der Europäer, der diese Küste 1513 erreichte, und die Calusa wehrten die Spanier über Generationen ab. Ihre Muschelhügel ragen noch heute aus den Ten Thousand Islands.',
  },
  seminole: {
    when: '18. und 19. Jh.',
    title: 'Seminolen und Miccosukee',
    text: 'Als die Calusa verschwanden, zogen Seminolen nach Florida. In den Seminolenkriegen des 19. Jahrhunderts zogen sich viele tief in den Big Cypress und die Everglades zurück, wohin die US-Armee ihnen nicht folgen konnte. Ihre Nachfahren, der Stamm der Seminolen und der Stamm der Miccosukee, leben bis heute hier. Auf dem Tamiami Trail fahren Sie an Land der Miccosukee vorbei.',
  },
  founding: {
    when: '1885 bis 1890',
    title: 'Ein Kurort, benannt nach Italien',
    text: '1885 erkundeten der Senator aus Kentucky und ehemalige Südstaatengeneral John Stuart Williams und der Zeitungsverleger Walter Haldeman aus Louisville diese Küste auf der Suche nach einem Winterkurort. Werber schrieben, die Bucht übertreffe sogar den Golf von Neapel, und der Name blieb. Die Naples Town Improvement Company kaufte 1886 rund 1.500 Hektar für etwa 3 Dollar pro Acre. Straßen gab es nicht, also kamen die Gäste per Dampfschiff an einen 1888 gebauten Pier. 1889 eröffnete das Naples Hotel mit 16 Zimmern, erster Gast war Rose Cleveland, die Schwester des Präsidenten. 1890 kaufte Haldeman die gesamte Gesellschaft samt Hotel, Pier und Dampfschiff bei einer Versteigerung für 50.000 Dollar.',
  },
  watson: {
    when: '1906 bis 1910',
    title: 'Der Smallwood Store und Mr. Watson',
    text: '1906 eröffnete Ted Smallwood auf Chokoloskee Island einen Handelsposten, an dem Seminolenfamilien, Jäger und Fischer Häute, Felle und Gemüse gegen Vorräte tauschten. Der Laden steht noch heute und ist ein Museum. Seine berühmteste Geschichte ist der Tod von Edgar „Ed“ Watson, einem Zuckerrohrfarmer am Chatham River, dem man mehrere Morde nachsagte. Im Oktober 1910 erschoss ihn eine Gruppe von Männern aus Chokoloskee an der Anlegestelle beim Laden. Der Schriftsteller Peter Matthiessen machte aus der Legende den Roman „Killing Mister Watson“.',
  },
  collier: {
    when: '1911 bis 1920er',
    title: 'Barron Collier kauft eine Wildnis',
    text: 'Barron Gift Collier wurde 1873 in Memphis geboren, verließ die Schule mit 16 und wurde mit Werbung in Straßenbahnen in New York und anderen Städten reich. 1911 besuchte er diese Küste zum ersten Mal im Urlaub und kaufte Useppa Island für 100.000 Dollar. Im folgenden Jahrzehnt kaufte er mehr als 1,3 Millionen Acres (über 5.000 km²) in Südwestflorida und wurde damit der größte private Landbesitzer des Bundesstaats. 1907 hatte er Juliet Carnes geheiratet, sie hatten drei Söhne: Barron Jr., Samuel und Miles. Das Familienunternehmen Barron Collier Companies gehört bis heute zu den größten Landbesitzern und Bauträgern im County.',
  },
  county: {
    when: '1923',
    title: 'Wie Collier County entstand',
    text: 'Collier bot einen Handel an: Er würde die Fertigstellung des ins Stocken geratenen Tamiami Trail durch den Sumpf bezahlen, wenn der Staat ein neues County bildet und es nach ihm benennt. Am 8. Mai 1923 schuf das Parlament von Florida Collier County aus dem südlichen Teil von Lee County. Kreisstadt wurde Everglades, das heutige Everglades City, das Collier fast wie eine Firmenstadt führte. Sein altes Wäschereigebäude ist heute das Museum of the Everglades. Naples selbst wurde am 1. Dezember 1923 zur Gemeinde.',
  },
  trail: {
    when: '1915 bis 1928',
    title: 'Der Bau des Tamiami Trail',
    text: 'Der Name verbindet TAMpa und MIAMI. Die Arbeiten begannen 1915, doch 1922 ging dem Staat das Geld aus. Um zu beweisen, dass die Route machbar war, brachen im April 1923 29 „Trail Blazers“ in Ford Model T und anderen Fahrzeugen von Fort Myers auf. Man hielt sie im Sumpf für verschollen, die ersten erreichten Miami nach 19 Tagen. Danach trieb Colliers Geld die Straße voran. Die Arbeiter lebten auf schwimmenden Kähnen und in Lagern im Sumpf und kämpften mit Mücken, Schlangen und Hitze. Sie sprengten den Kalkstein mit geschätzt 2,6 Millionen Stangen Dynamit, und Maschinen wie der Bay City Walking Dredge schaufelten das Gestein zu einem Straßendamm auf. Der Trail wurde am 26. April 1928 eröffnet, nach 13 Jahren und rund 8 Millionen Dollar. Die Eisenbahn hatte Naples schon ein Jahr früher, 1927, erreicht.',
  },
  dredge: {
    when: 'Heute',
    title: 'Den „laufenden Bagger“ ansehen',
    text: 'Der Bay City Walking Dredge „lief“ auf vier großen Füßen über den nassen Boden, während seine Schaufel den Kanal aushob und die Straße aufschüttete. Zwei Maschinisten bedienten ihn in 10-Stunden-Schichten an sechs Tagen pro Woche. Er ist der letzte seiner Art, ein nationales Technikdenkmal, und steht im Collier-Seminole State Park am US-41, etwa 20 Minuten südlich von Naples.',
  },
  park: {
    when: '1940er',
    title: 'Krieg, ein Nationalpark und eine Stadt',
    text: '1943 eröffnete in Naples ein Flugplatz der Armee, aus dem später der Naples Airport wurde. 1947 weihte Präsident Truman den Everglades-Nationalpark ein, der die Wildnis südlich und östlich von Everglades City schützt. 1949 wurde Naples zur Stadt, noch so klein, dass jeder jeden kannte.',
  },
  donna: {
    when: '1960 bis 1962',
    title: 'Hurrikan Donna verlegt die Kreisstadt',
    text: 'Im September 1960 traf Hurrikan Donna Naples direkt und überflutete Everglades City. Nach dem Sturm verließ die Kreisverwaltung Everglades City und zog 1962 in ein neues Verwaltungszentrum in East Naples. Everglades City wurde wieder ein ruhiges Fischerdorf. In den 1960er-Jahren begann die Deltona Corporation, Marco Island zu dem Ferienort zu machen, der es heute ist.',
  },
  'square-grouper': {
    when: '1970er bis 1980er',
    title: 'Die Jahre des „Square Grouper“',
    text: 'Die Fischerei in Everglades City und Chokoloskee wurde immer schwieriger, und der National Park Service hatte ein Verbot der Berufsfischerei im Nationalpark angekündigt. Männer, die jeden Kanal der Ten Thousand Islands kannten, fanden einen lukrativeren Fang. Nachts fuhren sie mit ihren Fischerbooten zu „Mutterschiffen“ vor der Küste und brachten Ballen mit Marihuana zurück, bis zu 10.000 Dollar pro Nacht. Ballen, die über Bord geworfen und später im Golf treibend gefunden wurden, nannte man scherzhaft „Square Grouper“, also „eckiger Zackenbarsch“. Am 7. Juli 1983 sperrten Bundes- und Ortspolizei die State Road 29, die einzige Straße in den Ort, und nahmen in der „Operation Everglades“ Dutzende Männer fest. Am Ende waren über 250 Menschen festgenommen oder angeklagt, ein großer Teil der erwachsenen Männer des Ortes. Der Dokumentarfilm „Square Grouper“ von 2011 erzählt die Geschichte, und manche Einheimische erzählen sie Ihnen noch heute bei Steinkrabben.',
  },
  mangroves: {
    when: 'Schon immer',
    title: 'Die Mangroven, die diese Küste formten',
    text: 'Die Ten Thousand Islands sind zum größten Teil Mangroveninseln. Hier wachsen drei Arten: Rote Mangroven auf gebogenen Stelzwurzeln direkt am Wasser, Schwarze Mangroven mit fingerartigen Atemwurzeln, die aus dem Schlamm ragen, und Weiße Mangroven auf höherem Grund. Ihre Wurzeln schützen junge Snooks, Redfish, Tarpone, Garnelen und Krabben, sodass die Mangroven den Großteil der berühmten Fischerei hier ernähren. Außerdem bremsen sie Sturmfluten und halten die Küste zusammen. Florida stellt sie unter gesetzlichen Schutz, und das Rookery Bay National Estuarine Research Reserve zwischen Naples und Marco Island schützt rund 45.000 Hektar davon. Am schönsten erlebt man sie im Kajak oder auf dem Holzsteg am Clam Pass.',
  },
  today: {
    when: 'Heute',
    title: 'Paradise Coast',
    text: 'Hurrikan Ian beschädigte 2022 den Pier und große Teile der Uferzone, und Naples baute wieder auf, wie immer. Heute ist die Stadt für Strände, Golf, feine Küche und Kultur bekannt, während Golden Gate Estates, Immokalee und Everglades City das ältere, arbeitende Florida lebendig halten. Viele Mitglieder unserer Neighbors-Gruppen haben diesen Wandel über 30 Jahre und mehr miterlebt, und sie kennen die Geschichten, die nie in einem Geschichtsbuch standen.',
  },
};

/** Keyed by the ids in src/data/fishing.ts */
export const DE_FISH: Record<string, { name: string; season: string; text: string }> = {
  snook: {
    name: 'Snook (Gemeiner Snook)',
    season: 'Am besten März bis Oktober',
    text: 'Der Fisch, mit dem Angler in Naples prahlen. Kampfstark, mit einem schwarzen Streifen an der Seite, zu finden an Mangroven, Stegen, Durchlässen und im Sommer direkt in der Brandung am Strand.',
  },
  redfish: {
    name: 'Redfish (Roter Trommler)',
    season: 'Frühling und Herbst',
    text: 'Kupferfarben mit einem schwarzen Fleck nahe der Schwanzflosse. Zeigt im flachen Wasser über Austernbänken oft die Schwanzspitze.',
  },
  tarpon: {
    name: 'Tarpon',
    season: 'April bis Juli',
    text: 'Der „Silberkönig“. Kann über 45 kg wiegen und springt am Haken komplett aus dem Wasser. Wird fast immer wieder freigelassen.',
  },
  trout: {
    name: 'Gefleckte Meerforelle',
    season: 'Ganzjährig, am besten in den kühleren Monaten',
    text: 'Ein guter Speisefisch über den Seegraswiesen in den Buchten. Ideal für Familien und Anfänger.',
  },
  sheepshead: {
    name: 'Schafskopfbrasse (Sheepshead)',
    season: 'Winter und Vorfrühling',
    text: 'Schwarz-weiß gestreift, mit menschenähnlichen Zähnen zum Knacken von Seepocken. Lebt an Stegen, Brücken und Molen.',
  },
  pompano: {
    name: 'Pompano',
    season: 'Winter und Frühling',
    text: 'Ein kleiner, silbriger Brandungsfisch und einer der schmackhaftesten Fische Floridas. Wird vom Strand aus mit Sandflöhen gefangen.',
  },
  snapper: {
    name: 'Mangroven-Snapper',
    season: 'Am besten im Sommer',
    text: 'Schlau, schnell und köstlich. Zu finden von den Mangroven bis zu den Wracks vor der Küste.',
  },
  grouper: {
    name: 'Zackenbarsch (Grouper)',
    season: 'Kühlere Monate, auf offener See',
    text: 'Gag- und Roter Zackenbarsch leben an den Riffen und Felskanten vor der Küste. Das Grouper-Sandwich ist ein Klassiker der Golfküste.',
  },
  mackerel: {
    name: 'Spanische Makrele und Königsmakrele',
    season: 'Züge im Frühling und Herbst',
    text: 'Schnelle Fische mit scharfen Zähnen, die den Köderfischschwärmen entlang der Küste folgen. Achten Sie auf tauchende Vögel.',
  },
  goliath: {
    name: 'Goliath-Zackenbarsch',
    season: 'Ganzjährig',
    text: 'Ein Riese, der über 180 kg wiegen kann und an Wracks und Pfählen lebt. Geschützt: Wenn einer anbeißt, lassen Sie ihn frei.',
  },
};

export const DE_FISHING_RULES = {
  title: 'Vor dem Angeln',
  points: [
    'Snook dürfen an der Golfküste vom 1. Dezember bis Ende Februar nur gefangen und wieder freigelassen werden.',
    'Tarpone werden freigelassen, außer man kauft eine spezielle Marke. Goliath-Zackenbarsche müssen freigelassen werden.',
    'Mindestmaße, Fangmengen und Schonzeiten ändern sich oft. Vor dem Mitnehmen in der kostenlosen App „Fish Rules“ oder auf myfwc.com nachsehen.',
  ],
};

export const DE_HISTORY_SOURCES_NOTE = 'Die Quellen sind auf Englisch.';

/** Keyed by the ids in src/data/tips.ts */
export const DE_TIPS: Record<string, { title: string; text: string }> = {
  'no-car': {
    title: 'In der Stadt ohne Auto',
    text: 'Old Naples ist flach und kompakt. Leihen Sie Fahrräder oder E-Bikes (einige Läden liefern) oder ein straßenzugelassenes Golfcart, das auf Straßen mit bis zu 35 mph (56 km/h) fahren darf. Slidr fährt Sie kostenlos in kleinen Elektroautos durch Downtown und Old Naples (Trinkgeld für den Fahrer). Das Wassertaxi in der Naples Bay fährt mit Tagespass zwischen City Dock und Crayton Cove, und der Naples Trolley mit Erklärungen ist ein einfacher Weg zu den Sehenswürdigkeiten. Busse von Collier Area Transit fahren auf den Hauptstraßen, und Uber und Lyft gibt es überall.',
  },
  'longer-drives': {
    title: 'Längere Fahrten und Maut',
    text: 'Der Flughafen Naples (APF) ist vor allem für Privatjets und Charter. Miami und Fort Lauderdale liegen etwa zwei Stunden östlich über die I-75, genannt Alligator Alley, eine Mautstraße, oder über den langsameren, schöneren Tamiami Trail (US-41). Die Maut in Florida wird oft nur per Kamera erhoben: Mietwagenfirmen rechnen über ihr eigenes Mautprogramm ab, meist mit Tagesgebühr, also vorher nachfragen. Die I-75 ist der schnellste Weg nach Norden und Süden, an der US-41 liegen die Geschäfte und die Ampeln.',
  },
  seasons: {
    title: 'Die beste Reisezeit',
    text: 'Januar bis April ist Hochsaison: sonnig, mild und voll, mit den höchsten Preisen. Restaurants und Startzeiten vorher buchen. Mai bis Oktober ist es heiß und schwül, im Sommer gibt es fast jeden Nachmittag kurze Gewitter, dafür ist es ruhiger und günstiger. Viele Restaurants haben Sommerangebote.',
  },
  hurricanes: {
    title: 'Hurrikansaison',
    text: 'Die Hurrikansaison dauert vom 1. Juni bis 30. November, am aktivsten ist sie von August bis Oktober. Stürme kündigen sich Tage vorher an. Das National Hurricane Center und die Warnungen von Collier County verfolgen, und für Reisen im Spätsommer eine Reiseversicherung erwägen.',
  },
  parking: {
    title: 'Parken am Strand',
    text: 'Besucher zahlen fürs Parken am Strand. An den Stränden der Stadt Naples kosten Parkuhren etwa 5 Dollar pro Stunde. County-Strände wie Vanderbilt, Clam Pass und Barefoot Beach kosten 10 Dollar pro Tag. Der Delnor-Wiggins State Park kostet 6 Dollar pro Auto. Einige Strandzugänge sind nur für Autos mit Genehmigung, das Bußgeld beträgt etwa 100 Dollar, also auf die Schilder achten. Zum Bezahlen Karte und Handy mitnehmen. In der Saison vor 10 Uhr kommen.',
  },
  'getting-around': {
    title: 'Anreise und Unterwegs',
    text: 'Die meisten Besucher fliegen zum Southwest Florida International Airport (RSW) in Fort Myers, etwa 40 Minuten nördlich der Innenstadt von Naples. Ein Mietwagen ist sinnvoll, denn alles liegt weit auseinander und Busse fahren selten. Uber und Lyft funktionieren gut, und die Innenstadt mit Fifth Avenue und Third Street erkundet man leicht zu Fuß oder mit dem Rad.',
  },
  'beach-safety': {
    title: 'Sicherheit am Strand',
    text: 'Beim Hineingehen die Füße über den Boden schieben, damit Stachelrochen Sie bemerken und wegschwimmen. Auf die Strandflaggen für Strömungen und Quallen achten. Manchmal erreicht eine Rote Flut (Red Tide) die Küste und reizt zum Husten: den Red-Tide-Bericht der FWC prüfen. Winzige stechende Mücken (No-See-Ums) kommen in der Dämmerung, also Mückenspray mitnehmen. Die Sonne ist das ganze Jahr über stark.',
  },
  turtles: {
    title: 'Meeresschildkröten und Muscheln',
    text: 'Vom 1. Mai bis 31. Oktober legen Meeresschildkröten an diesen Stränden ihre Eier ab. In diesen Monaten nachts kein Licht am Strand, gegrabene Löcher wieder zuschütten und Sandburgen vor dem Gehen einebnen. Nester und Jungtiere niemals berühren. Muscheln mit lebenden Tieren darin liegen lassen.',
  },
  wildlife: {
    title: 'Alligatoren und Wildtiere',
    text: 'In jedem Süßwasserteich oder Kanal kann ein Alligator leben. Abstand halten, Haustiere und kleine Kinder vom Ufer fernhalten und niemals füttern: Das ist in Florida verboten. Seekühe und Delfine sind geschützt, also schauen, aber nicht anfassen.',
  },
  dogs: {
    title: 'Mit Hund unterwegs',
    text: 'Hunde sind an den Stränden von Collier County verboten. Stattdessen in den Dog Beach Park in Bonita Springs fahren, etwa 25 Minuten nördlich, mit kostenlosem Parkplatz. Viele Restaurantterrassen sind hundefreundlich: einfach fragen.',
  },
  money: {
    title: 'Geld und Trinkgeld',
    text: 'Preise in Geschäften und auf Speisekarten enthalten keine Umsatzsteuer, sie wird an der Kasse aufgeschlagen. Im Restaurant gibt man etwa 18 bis 20 Prozent Trinkgeld, an der Bar 1 bis 2 Dollar pro Getränk. Vorher die Rechnung prüfen, denn bei großen Gruppen ist manchmal eine Servicepauschale enthalten. Karten werden fast überall akzeptiert, manche Strandlokale nehmen nur Karte.',
  },
  driving: {
    title: 'Autofahren',
    text: 'Geschwindigkeiten werden in Meilen pro Stunde angegeben. Nach vollständigem Halt darf man bei Rot rechts abbiegen, außer ein Schild verbietet es. Bei Schulbussen mit rotem Blinklicht anhalten. Besucher aus dem Ausland sollten ihren Führerschein dabeihaben, ein Internationaler Führerschein ist empfehlenswert. Alkohol gibt es erst ab 21, also für Bars einen Ausweis mitnehmen.',
  },
  power: {
    title: 'Steckdosen und Strom',
    text: 'In den USA gibt es 120 Volt und flache Stecker mit zwei oder drei Stiften (Typ A und B). Besucher aus Europa brauchen einen Reiseadapter. Die meisten Ladegeräte für Handy und Laptop vertragen die Spannung, Föhne und andere Geräte aber vorher prüfen.',
  },
  emergencies: {
    title: 'Notfälle',
    text: 'Für Polizei, Feuerwehr und Rettungsdienst die 911 wählen. Das NCH Baker Hospital liegt in der Innenstadt von Naples, und für kleinere Beschwerden gibt es Urgent-Care-Praxen ohne Termin. Apotheken wie CVS und Walgreens gibt es überall, manche haben lange geöffnet.',
  },
};

export const DE_ITINERARIES: Record<
  string,
  { title: string; length: string; intro: string; steps: { time: string; text: string }[] }
> = {
  'first-day': {
    title: 'Der perfekte erste Tag',
    length: 'Ein Tag in Old Naples',
    intro: 'Orientieren, gut essen und zum Schluss der Sonnenuntergang, für den alle kommen.',
    steps: [
      { time: '8:00', text: 'Kaffee und Gebäck auf dem Bauernmarkt am Samstag, an anderen Tagen Frühstück an der Third Street.' },
      { time: '9:00', text: 'Eine 90-minütige Tour mit Fahrrad, E-Bike oder Trike am Pier, durch Old Naples und an den Villen von Port Royal vorbei.' },
      { time: '11:00', text: 'Das älteste Haus von Naples ansehen, dann einen Block zum Strand gehen.' },
      { time: '12:30', text: 'Mittagessen mit Blick auf die Boote in der Naples Bay.' },
      { time: '14:00', text: 'Strandzeit im Lowdermilk Park, oder Mittagsschlaf und später wiederkommen.' },
      { time: '17:00', text: 'Über die Fifth Avenue South bummeln, solange die Läden offen sind.' },
      { time: 'Sonnenuntergang', text: 'Eine Avenue westlich des Gulf Shore Blvd wählen und zum Sonnenuntergang an den Strand gehen.' },
      { time: '19:30', text: 'Abendessen an der Fifth oder Third. In der Saison reservieren.' },
    ],
  },
  romantic: {
    title: 'Ein romantisches Wochenende',
    length: 'Zwei Tage',
    intro: 'Segeln in den Sonnenuntergang, ein Vormittag im Spa und zwei Abendessen, für die man sich schick macht.',
    steps: [
      { time: 'Tag 1, Nachmittag', text: 'Einchecken, dann ein langsamer Strandspaziergang am Pier.' },
      { time: 'Tag 1, Abend', text: 'Mit dem Katamaran vom City Dock in den Sonnenuntergang segeln.' },
      { time: 'Tag 1, Abendessen', text: 'Ein Tisch in einem der vom Michelin Guide ausgezeichneten Restaurants.' },
      { time: 'Tag 2, Vormittag', text: 'Eine Paarbehandlung im Spa eines Resorts.' },
      { time: 'Tag 2, Mittag', text: 'Mittagessen mit den Zehen fast im Sand.' },
      { time: 'Tag 2, Nachmittag', text: 'Der Botanische Garten, am schönsten am späten Tag.' },
      { time: 'Tag 2, Abend', text: 'Drinks auf einer Dachterrasse, dann ein spätes Abendessen.' },
    ],
  },
  family: {
    title: 'Ein Familientag',
    length: 'Ein Tag',
    intro: 'Vormittags Tiere, nach dem Mittagessen der Strand, zum Schluss Eis.',
    steps: [
      { time: '9:00', text: 'Zur Öffnung in den Naples Zoo, vor der Hitze. Machen Sie die Bootsfahrt an den Affeninseln vorbei.' },
      { time: '12:00', text: 'Mittagessen und Toben auf dem Wasserspielplatz im Baker Park.' },
      { time: '14:00', text: 'Strandzeit mit Spielplatz direkt am Sand.' },
      { time: '17:00', text: 'Eis an der Fifth Avenue.' },
      { time: '18:30', text: 'Minigolf, wenn es kühler wird.' },
    ],
  },
  rainy: {
    title: 'Ein Regentag',
    length: 'Ein Tag',
    intro: 'In Florida regnet es selten den ganzen Tag, aber so füllen Sie ihn, wenn doch.',
    steps: [
      { time: '10:00', text: 'Das Revs Institute für die Autos, an einem Dienstag, Donnerstag oder Samstag (Tickets mit Zeitfenster).' },
      { time: '10:00', text: 'Mit Kindern stattdessen: das Golisano Children\u2019s Museum.' },
      { time: '12:30', text: 'Ein langes Mittagessen in der Stadt.' },
      { time: '14:00', text: 'Das Baker Museum bei Artis\u2014Naples.' },
      { time: '16:00', text: 'Einkaufen unter Dach in den Waterside Shops.' },
      { time: 'Abend', text: 'Eine Vorstellung im Gulfshore Playhouse oder bei TheatreZone.' },
    ],
  },
  'three-days': {
    title: '3 Tage in Naples',
    length: 'Drei Tage',
    intro: 'Stadt, Wasser und die wilden Everglades, je ein Tag.',
    steps: [
      { time: 'Tag 1', text: 'Folgen Sie dem „perfekten ersten Tag“ in Old Naples.' },
      { time: 'Tag 2, Vormittag', text: 'Mit dem Boot nach Keewaydin Island zum Muschelsuchen und für Delfine.' },
      { time: 'Tag 2, Nachmittag', text: 'Mittagessen und Bummel in Tin City.' },
      { time: 'Tag 2, Abend', text: 'Abendessen am Wasser bei Sonnenuntergang.' },
      { time: 'Tag 3, Vormittag', text: 'Über den Tamiami Trail nach Everglades City zur Airboat-Fahrt.' },
      { time: 'Tag 3, Mittag', text: 'Steinkrabben oder Zackenbarsch am Fluss.' },
      { time: 'Tag 3, Nachmittag', text: 'Der Smallwood Store auf Chokoloskee, auf dem Rückweg der Holzsteg im Big Cypress.' },
    ],
  },
  nature: {
    title: 'Ein Naturtag',
    length: 'Ein Tag, mit Auto',
    intro: 'Uralte Zypressen, Mangroventunnel und Alligatoren, alles innerhalb einer Stunde.',
    steps: [
      { time: '7:30', text: 'Früh auf den Holzsteg im Corkscrew Swamp, wenn die Vögel am aktivsten sind.' },
      { time: '11:00', text: 'Im gläsernen Kajak durch die Mangroven bei Wiggins Pass paddeln.' },
      { time: '13:00', text: 'Mittagessen im Strandpark.' },
      { time: '15:00', text: 'Die Wege und die Elektroboot-Fahrt der Conservancy.' },
      { time: 'Sonnenuntergang', text: 'Zum Schluss nach Clam Pass, über den Mangrovensteg zum Strand.' },
    ],
  },
  'fishing-day': {
    title: 'Ein Angeltag',
    length: 'Ein Tag, mit Auto',
    intro: 'Ein Vormittag auf einem Charterboot, Mittagessen am Wasser, nachmittags vom Strand aus angeln und abends Fisch essen.',
    steps: [
      { time: '7:00', text: 'Eine halbtägige Charterfahrt in die Mangroven, etwa vier Stunden. Die Lizenz des Boots gilt für alle an Bord, die Ausrüstung bringt der Kapitän mit.' },
      { time: '12:00', text: 'Mittagessen auf der Terrasse über der Naples Bay, mit Blick auf die Boote.' },
      { time: '13:30', text: 'Wer selbst angelt, braucht ab 16 Jahren eine Lizenz. Die 3-Tage-Lizenz für Besucher kostet 17 Dollar und wird persönlich verkauft, beim County Tax Collector oder in Geschäften wie Walmart.' },
      { time: '15:00', text: 'Bei laufender Tide vom Strand Richtung Wiggins Pass werfen. Snook werden von Dezember bis Februar wieder freigelassen.' },
      { time: '19:00', text: 'Abendessen im ältesten Fischrestaurant von Naples, am Fluss.' },
    ],
  },
};

export const DE_PARKING: Record<string, { name: string; price: string; text: string }> = {
  'garage-4th': {
    name: 'Parkhaus 8th Street / 4th Avenue South',
    price: 'Kostenlos',
    text: 'Das nächste Parkhaus zur Mitte der Fifth Avenue South. Einfahrt von der 8th Street South oder der 4th Avenue South.',
  },
  'garage-6th': {
    name: 'Parkhaus 8th Street / 6th Avenue South',
    price: 'Kostenlos',
    text: 'Einen Block südlich der Fifth Avenue South, nahe Cambier Park. Eine gute Alternative, wenn das Parkhaus an der 4th Avenue voll ist.',
  },
  'garage-1st': {
    name: 'Parkhaus 1st Avenue South',
    price: 'Kostenlos',
    text: 'Das neueste Parkhaus der Stadt, 2025 gegenüber vom Gulfshore Playhouse eröffnet. Ideal für den Design District. Einfahrt von der 1st Avenue South oder der 12th Street South.',
  },
  'city-dock': {
    name: 'City Dock und Crayton Cove',
    price: 'Kostenlos',
    text: 'Kostenlos, sofern kein Schild etwas anderes sagt. Der Ausweichparkplatz liegt an der Ecke 8th Street South und Broad Avenue South.',
  },
  lowdermilk: {
    name: 'Lowdermilk Park',
    price: '6 $ pro Stunde',
    text: 'Ein Strandpark mit Duschen und Imbiss. Geöffnet von 5 bis 23 Uhr.',
  },
  pier: {
    name: 'Naples Pier, 12th Avenue South',
    price: '5 $ pro Stunde',
    text: 'Der Pier ist wegen des Neubaus geschlossen, und am Parkplatz gibt es nur wenige Plätze. Besser an der 13th oder 14th Avenue South versuchen.',
  },
  'beach-ends-south': {
    name: 'Strandzugänge in Old Naples',
    price: '5 $ pro Stunde',
    text: 'Besucher können die Plätze mit Parkuhr an der 5th, 8th, 13th und 14th Avenue South und an der Broad Avenue South nutzen. Die meisten anderen Avenues sind nur mit Genehmigung erlaubt.',
  },
  'beach-ends-north': {
    name: 'Strandzugänge nördlich der Innenstadt',
    price: '5 $ pro Stunde',
    text: 'Besucher können die Plätze mit Parkuhr an der 8th Avenue North, Via Miramar, am Vedado Way, Horizon Way und Seagate Drive nutzen.',
  },
  vanderbilt: {
    name: 'Parkhaus Vanderbilt Beach',
    price: '10 $ pro Tag',
    text: 'Das Parkhaus ist nur einen kurzen Fußweg vom Strand entfernt und in der Saison schnell voll.',
  },
  'clam-pass': {
    name: 'Clam Pass Park',
    price: '10 $ pro Tag',
    text: 'Zum Strand geht es über einen gut einen Kilometer langen Holzsteg oder mit der kostenlosen Bahn.',
  },
  conner: {
    name: 'Conner Park',
    price: '10 $ pro Tag',
    text: 'Etwa 158 Plätze, zu Fuß vom Strand bei Delnor-Wiggins. Eine gute Alternative, wenn Vanderbilt voll ist.',
  },
  'delnor-wiggins': {
    name: 'Delnor-Wiggins Pass State Park',
    price: '6 $ pro Auto',
    text: 'Ein State Park mit eigener Gebühr: Die Zahlung für County-Strände gilt hier nicht. Geöffnet von 8 Uhr bis Sonnenuntergang. Die Toiletten sind provisorisch, Trinkwasser gibt es nicht.',
  },
  barefoot: {
    name: 'Barefoot Beach Preserve',
    price: '10 $ pro Tag',
    text: 'Der nördlichste Strand, mit einem rund 1,6 km langen Naturpfad. Die Toiletten sind mobil.',
  },
  tigertail: {
    name: 'Tigertail Beach, Marco Island',
    price: '10 $ pro Tag',
    text: 'Etwa 200 Plätze, einer der größeren Strandparkplätze.',
  },
  'south-marco': {
    name: 'South Marco Beach',
    price: '10 $ pro Tag',
    text: 'Etwa 70 Plätze an der Swallow Avenue, geöffnet von Sonnenaufgang bis Sonnenuntergang.',
  },
};

export const DE_FISHING_LICENSE = {
  title: 'So bekommen Sie eine Angellizenz',
  points: [
    'Auf einem lizenzierten Angelcharter sind Sie über das Boot abgedeckt und brauchen keine eigene Lizenz.',
    'Wer selbst angelt, braucht ab 16 Jahren eine Lizenz, auch vom Strand aus und auch, wenn jeder Fisch wieder freigelassen wird. Kinder unter 16 angeln ohne Lizenz.',
    'Preise für Besucher: 17 Dollar für 3 Tage, 30 Dollar für 7 Tage oder 47 Dollar für ein Jahr. Salz- und Süßwasser sind getrennte Lizenzen zum gleichen Preis. Für den Lake Trafford braucht man die Süßwasserlizenz.',
    'Die Lizenzen für 3 und 7 Tage gibt es nur persönlich: in einem Büro des County Tax Collector (Hauptbüro: 3291 Tamiami Trail East, Naples) oder in Geschäften, die Lizenzen verkaufen, zum Beispiel Walmart.',
    'Die Jahreslizenz gibt es auch online auf GoOutdoorsFlorida.com, in der App „Fish|Hunt FL“ oder telefonisch unter 888-347-4356. Dazu kommt eine kleine Bearbeitungsgebühr.',
    'Manche öffentlichen Piers haben eine Lizenz, die alle Angler dort abdeckt. Der Naples Pier ist wegen des Neubaus geschlossen.',
    'Wer einen Snook behalten möchte, braucht zusätzlich eine Snook-Genehmigung für 10 Dollar. Für Rifffische von einem privaten oder gemieteten Boot kommt die kostenlose Anmeldung als „State Reef Fish Angler“ dazu.',
  ],
};

export const DE_BOATING = {
  title: 'Boot mieten: So funktioniert es',
  points: [
    'Laut Gesetz muss man 18 sein, um ein Motorboot zu mieten. Die meisten Verleiher hier verlangen aber ein Mindestalter von 25 oder 26 Jahren. Lichtbildausweis und Kreditkarte mitbringen.',
    'Am oder nach dem 1. Januar 1988 geboren? Dann brauchen Sie für Boote ab 10 PS einen Bootssicherheitsausweis. Ein Ausweis aus einem anderen US-Bundesstaat gilt, wenn er von NASBLA anerkannt ist.',
    'Kein Ausweis? Vorher online den Test für das befristete Florida-Zertifikat machen. Er kostet etwa 8 bis 13 Dollar, hat 25 Fragen (auf Englisch) und gilt 90 Tage. Zusammen mit dem Lichtbildausweis mitbringen.',
    'Der Verleih muss Ihnen das Boot vor der Abfahrt erklären. Fragen Sie nach einer Karte, den Langsamfahrzonen und den flachen Stellen.',
    'Benzin und Steuer kommen meist dazu. Ein Pontonboot kostet etwa 275 Dollar für 2 Stunden und 375 Dollar für 4 Stunden.',
    'Viele Mietboote müssen in den Buchten bleiben und dürfen nicht hinaus auf den Golf. Vor der Routenplanung nachfragen.',
    'Kinder unter 6 Jahren müssen auf fahrenden Booten unter 26 Fuß (8 m) eine Schwimmweste tragen. Jetskis darf man ab 14 fahren und ab 18 mieten.',
    'Alkohol am Steuer ist auch auf dem Boot verboten.',
    'Für Kajaks und Paddleboards braucht man keinen Ausweis.',
  ],
};

/** Keyed by the ids in src/data/placeParking.ts */
export const DE_PARKING_NOTES: Record<string, string> = {
  fifth: 'Kostenlose städtische Parkhäuser an der 8th Street South, Ecke 4th und Ecke 6th Avenue South.',
  third: 'Am Straßenrand und auf den öffentlichen Parkplätzen rund um die Third Street South. In der Saison und an Markt-Samstagen früh voll.',
  design: 'Kostenloses städtisches Parkhaus an der 1st Avenue South, gegenüber vom Gulfshore Playhouse.',
  dock: 'Am City Dock kostenlos, sofern kein Schild etwas anderes sagt. Ausweichparkplatz an der Ecke 8th Street South und Broad Avenue South.',
  waterside: 'Viele Parkplätze und kostenloser Parkservice am Haupteingang.',
  artis: 'Auf dem Gelände oder auf den Ebenen 3 bis 5 im Parkhaus der Waterside Shops. An Vorstellungsabenden fährt von dort ein kostenloser Shuttle.',
  garden: 'Kostenlos, bei Festen und Abendveranstaltungen aber knapp. Früh kommen.',
  zoo: 'Kostenlose Parkplätze am Zoo.',
  'state-park': 'Parken ist im Eintritt zum State Park enthalten, 5 $ pro Auto.',
  sanibel: 'Städtische Strandparkplätze kosten 5 $ pro Stunde, bezahlt wird mit dem Handy.',
  'dog-beach': 'Kostenlose Parkplätze.',
};

/** Keyed by the ids in src/data/lingo.ts. The English word itself stays. */
export const DE_LINGO: Record<string, string> = {
  snowbird: 'Menschen, die den Winter hier verbringen und im Frühjahr zurück in den Norden ziehen. Am Strand ist wohl jeder zweite Nachbar einer.',
  swfl: 'Southwest Florida: Naples, Marco Island, Bonita Springs, Fort Myers und die Inseln. Nicht zu verwechseln mit „SoFlo“.',
  '239': 'Die örtliche Telefonvorwahl, auch ein Spitzname für die Region.',
  lanai: 'Eine überdachte Terrasse, meist mit Fliegengitter. Hat Ihre Unterkunft eine, gehört das Frühstück dorthin.',
  'old-florida': 'Das Florida vor den Hochhäusern: Fischlokale, Blechdächer, Schotterwege. Für ein Restaurant ein großes Lob.',
  'swamp-buggy': 'Ein selbst gebautes Fahrzeug mit riesigen Rädern für die Fahrt durch den Sumpf. In Naples wurde es berühmt, und Rennen gibt es bis heute.',
  'soflo': 'Südflorida, also die Seite von Miami, Fort Lauderdale und Palm Beach. Naples liegt nah dran, aber hier sagt man Southwest Florida.',
  'cuban-spanish': 'Kubanisches Spanisch, das man vor allem Richtung Miami hört. „Oye“ heißt „hey“, „acere“ heißt „Kumpel“ und „dale“ heißt „los“ oder „beeil dich“.',
  'florida-bath': 'Ein Sprung in den Pool statt einer Dusche. Meist ein Scherz. Vor einem Gemeinschaftspool bitte trotzdem duschen.',
  'hurricane-party': 'Ein Treffen, während ein Sturm aufzieht. Meist ein Scherz. Wenn die Behörden zur Evakuierung aufrufen, bitte sofort fahren.',
  'season': 'Die vollen Monate, etwa Januar bis April. „In season“ heißt: Tisch früh reservieren und für jede Fahrt mehr Zeit einplanen.',
  'season-manners': 'Geduld haben. Straßen, Strandparkplätze und Restaurants sind voll, und das Personal hat viel zu tun. Früh an den Strand, früh oder spät essen und einen Tisch absagen, den man nicht braucht.',
  'off-season': 'Sommer und Frühherbst. Weniger Verkehr, ruhigere Strände und leichter freie Tische. Dafür ist es heiß und gewittrig, und manche Lokale verkürzen die Öffnungszeiten oder schließen eine Weile. Vorher anrufen.',
  'sun-shower': 'Regen bei Sonnenschein. Wenn jemand mit den Schultern zuckt und „It’ll pass“ sagt, einfach ein paar Minuten warten. Bei Donner aber raus aus dem Wasser und ins Haus.',
  'old-naples': 'Die ursprüngliche Innenstadt am Strand, rund um den Pier, die Fifth Avenue South und die Third Street South. Eine offizielle Grenze gibt es nicht, jeder zieht sie etwas anders.',
  'collier-951': 'Eine Straße, zwei Namen. Sie führt von Marco Island nach Norden, an der I-75 vorbei bis zur Immokalee Road. In Wegbeschreibungen taucht oft nur die Nummer auf.',
  'immokalee-road': 'Die große Ost-West-Straße in North Naples. In Strandnähe heißt dieselbe Straße 111th Avenue North. Morgens und am späten Nachmittag mehr Zeit einplanen.',
  'the-estates': 'Golden Gate Estates, die waldige Gegend mit großen Grundstücken östlich der Stadt. Nicht zu verwechseln mit Golden Gate City gleich daneben.',
  'turnpike': 'Florida’s Turnpike, die Mautstraße zwischen der Region Miami und Zentralflorida. Nach Naples führt sie nicht. Von hier nimmt man die I-75.',
  'palmetto-bug': 'Der höfliche Name für eine sehr große Kakerlake. Sie leben im warmen Klima draußen und verirren sich manchmal ins Haus, auch in guten Hotels.',
  'skunk-ape': 'Der Bigfoot der Everglades, benannt nach seinem üblen Geruch. Bewiesen hat ihn niemand, aber sein „Forschungszentrum“ samt Souvenirladen steht in Ochopee am Tamiami Trail.',
  'backcountry': 'Die geschützten Buchten, Wasserläufe und Mangroveninseln hinter der Küste, etwa die Ten Thousand Islands. Ruhiges Wasser, gutes Angeln, aber man verirrt sich leicht. Beim ersten Mal mit Guide fahren.',
  'flats': 'Weite, sehr flache Bereiche über Sand, Schlamm oder Seegras. Gut für Redfish und Trout, schlecht für Propeller. Bei Niedrigwasser sitzt man dort schnell fest.',
  'oyster-bar': 'An Land ein Lokal. Auf dem Wasser eine Bank aus messerscharfen Muscheln, die Füße und Boote beschädigt. Fische lieben sie, Angler deshalb auch.',
  'pass': 'Eine Durchfahrt zwischen Inseln, die Bucht und Golf verbindet, zum Beispiel Gordon Pass oder Wiggins Pass. Die Strömung kann stark sein, dort nicht schwimmen.',
  'slot': 'Der Größenbereich, in dem man einen Fisch behalten darf. Ist er zu klein oder zu groß, kommt er zurück ins Wasser.',
  'slam': 'Mehrere bestimmte Fischarten an einem Tag, meist Snook, Redfish und Trout. Kommt ein Tarpon dazu, ist es ein „Grand Slam“.',
  'the-trail': 'Die US-41, der Tamiami Trail. Der Name verbindet Tampa und Miami, die beiden Städte an seinen Enden. Viele sagen auch einfach „41“.',
  'alligator-alley': 'Der mautpflichtige Teil der I-75, der quer durch die Everglades Richtung Fort Lauderdale führt. Vorher volltanken.',
  'fifth-third': 'Fifth Avenue South und Third Street South, die beiden wichtigsten Straßen zum Einkaufen und Essen in der Innenstadt.',
  rsw: 'Der Flughafen Southwest Florida International in Fort Myers. RSW ist das Flughafenkürzel, den vollen Namen benutzt niemand.',
  immokalee: 'Ein Ort im Landesinneren, der von der Landwirtschaft lebt, und der Name der langen Straße in North Naples, die dorthin führt.',
  keewaydin: 'Die lange Insel südlich von Naples, die man nur mit dem Boot erreicht.',
  'river-of-grass': 'Die Everglades. Sie sehen aus wie eine Wiese, sind aber ein breiter, flacher Fluss, der sehr langsam fließt.',
  'no-see-ums': 'Beißende Insekten, so klein, dass man sie kaum sieht. Am schlimmsten bei Windstille rund um Sonnenauf- und -untergang. Mückenspray mitnehmen.',
  'love-bugs': 'Kleine schwarze Fliegen mit rotem Fleck hinter dem Kopf, die paarweise umherschweben, vor allem im April und Mai und wieder im August und September. Sie beißen nicht. Am selben Tag vom Auto waschen, sonst können sie dem Lack schaden.',
  'red-tide': 'Eine natürliche Algenblüte im Golf, die Fische töten und Menschen zum Husten bringen kann. Vor der Fahrt zum Strand die aktuelle Lage prüfen.',
  gator: 'Ein Alligator. In jedem Teich, Kanal oder Golfplatzsee kann einer sein. Viel Abstand halten, Hunde fernhalten und niemals füttern.',
  chickee: 'Eine offene Hütte mit Palmblattdach, eine Bauweise der Seminolen und Miccosukee. Viele Strand- und Hafenbars sitzen unter einer.',
  'beach-end': 'Die Stelle, an der eine Avenue in Naples am Sand endet. So beschreiben Einheimische den Weg: „Wir treffen uns am Beach End der 8th Avenue South.“',
  'stingray-shuffle': 'Beim Hineingehen ins Wasser die Füße über den Sand schieben. Stechrochen spüren das und schwimmen weg, bevor man auf sie tritt.',
  'sanibel-stoop': 'Die gebückte Haltung beim Muschelsuchen. Auf Captiva heißt sie „Captiva crouch“.',
  'green-flash': 'Ein kurzer grüner Lichtblitz, wenn die Sonne an einem sehr klaren Abend im Golf versinkt. Manche warten Jahre darauf.',
  'no-wake': 'So langsam fahren, dass das Boot keine Wellen macht. Schilder zeigen diese Zonen an, oft zum Schutz der Seekühe.',
  'stone-crab-season': '15. Oktober bis 1. Mai, dann gibt es frische Scheren der Steinkrabbe. Die Fischer nehmen eine Schere und setzen die Krabbe zurück, und die Schere wächst nach.',
  'pub-sub': 'Ein frisch belegtes Sandwich von der Theke bei Publix, dem Supermarkt vor Ort. Der Klassiker für ein günstiges Mittagessen am Strand.',
  'square-grouper': 'Kein Fisch, sondern der alte Scherzname für Marihuana-Ballen, die Schmuggler in den Golf warfen. Die ganze Geschichte steht bei uns unter Geschichte.',
};
