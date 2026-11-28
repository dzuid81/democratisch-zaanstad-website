import type {
  FaqItem,
  Lid,
  Nieuwsbericht,
  SiteInstellingen,
  Standpunt,
  WijkStandpunt,
} from "@/types/content";

export const mockSiteInstellingen: SiteInstellingen = {
  partijnaam: "Democratisch Zaanstad",
  slogan: "Gewoon Gezond Verstand",
  email: "info@democratischzaanstad.nl",
  opzegEmail: "ledenadministratie@democratischzaanstad.nl",
  adres: "Stadhuisplein 100, 1506 MZ Zaandam",
  postbus: "Postbus 1420, 1500 AK Zaandam",
  verkiezingsprogrammaPdfUrl:
    "/downloads/verkiezingsprogramma-democratisch-zaanstad.pdf",
  verkiezingsprogrammaTitel: "Verkiezingsprogramma Democratisch Zaanstad",
  socials: {
    facebook: "https://www.facebook.com/DemZaanstad/",
    instagram: "https://www.instagram.com/democratischzaanstad/",
    x: "https://x.com/DZaanstad",
    linkedin: "https://nl.linkedin.com/company/democratisch-zaanstad",
    youtube: "https://www.youtube.com/@democratischzaanstad6564",
    whatsappKanaal: "https://whatsapp.com/channel/democratischzaanstad",
    whatsappNummer: "https://wa.me/31612345678",
  },
  linkerBanner: {
    titel: "Gewoon Gezond Verstand",
    tekst:
      "Geen politieke spelletjes, maar nuchtere, lokale keuzes voor alle zeven dorpen en Zaandam. Wij luisteren eerst naar inwoners en ondernemers.",
    linkTekst: "Bekijk onze Standpunten",
    linkUrl: "/standpunten",
  },
  rechterBanner: {
    titel: "Samen voor Zaanstad",
    tekst:
      "Bedankt voor je vertrouwen! Samen met een betrokken fractie en bestuur werken wij elke dag aan een veilig, betaalbaar en leefbaar Zaanstad.",
    linkTekst: "Bekijk leden van het team",
    linkUrl: "/onze-mensen",
  },
};

export const mockStandpunten: Standpunt[] = [
  {
    _id: "standpunt-1",
    thema: "Wonen & erfpacht",
    slug: "wonen-en-erfpacht",
    korteSamenvatting:
      "Een betaalbare woning in jouw eigen dorp of wijk en eerlijke, duidelijke regels voor erfpacht.",
    uitgebreideTekst: [
      "Starters, jonge gezinnen en senioren vinden steeds moeilijker een passende woning in de dorpen en wijken in Zaanstad. Democratisch Zaanstad wil daarom bouwen waar het nodig is én bestaande panden slimmer benutten. Als ouderen doorstromen naar gelijkvloerse woningen, komen er weer gezinswoningen vrij. Zo blijf je wonen dichtbij jouw familie en buurt.",
      "Daarnaast staat Democratisch Zaanstad al jaren naast erfpachters. Door beleid uit 2007 ontstonden grote, oneerlijke verschillen en onzekere kosten. Erfpacht mag nooit een verdienmodel van de gemeente zijn, maar moet jou langdurige zekerheid bieden.",
    ],
    kernpunten: [
      "Bouwen met een gezonde mix van sociale huur, middenhuur en betaalbare koop",
      "Leegstaande woningen, kantoren en winkels sneller aanpakken en ombouwen tot fijne woonruimte",
      "Onderzoeken van nieuwe woonzorg- en seniorenconcepten en streng handhaven op het kraakverbod",
      "Herzien van het erfpachtbeleid met een eerlijke overgangs- of afkoopregeling voor benadeelde bewoners",
    ],
    quote:
      "Wonen gaat niet alleen over stenen, maar over een zeker en betaalbaar thuis in jouw eigen buurt.",
    volgorde: 1,
  },
  {
    _id: "standpunt-2",
    thema: "Veiligheid & handhaving",
    slug: "veiligheid-en-handhaving",
    korteSamenvatting:
      "Zichtbare handhaving op straat, dag en nacht, zodat jij je in elke buurt veilig voelt.",
    uitgebreideTekst: [
      "Veiligheid stopt niet na vijf uur. Overlast en criminaliteit gebeuren juist vaak in de avond, nacht en weekenden. Democratisch Zaanstad kiest daarom voor structurele handhaving die 24 uur per dag en 7 dagen per week inzetbaar is, ook op de Dam.",
      "Politie, gemeente en handhavers moeten veel beter samenwerken en duidelijke afspraken maken. Handhavers horen in de dorpen en wijken in Zaanstad, zodat zij jou kennen en direct kunnen ingrijpen. Tegen drugshandel en ondermijning pakken we stevig en zorgvuldig door.",
    ],
    kernpunten: [
      "Invoeren van structurele 24/7 handhaving in alle wijken en het uitgaansgebied op de Dam",
      "Organiseren van wijkgerichte handhaving met duidelijke bevoegdheden en betere samenwerking met de politie",
      "Inzetten van gericht cameratoezicht en tijdelijk preventief fouilleren op plekken waar veiligheid onder druk staat",
      "Uitbreiden van de succesvolle aanpak van Pact-Oost tegen ondermijning naar andere delen van Zaanstad",
    ],
    quote:
      "Veiligheid is de basis van jouw vrijheid en vraagt om zichtbare handhavers die daadkrachtig en eerlijk optreden.",
    volgorde: 2,
  },
  {
    _id: "standpunt-3",
    thema: "Zorg & jeugd",
    slug: "zorg-en-jeugd",
    korteSamenvatting:
      "Toegankelijke zorg dichtbij huis, met snelle hulp voor jongeren en betrouwbare thuiszorg voor wie dat nodig heeft.",
    uitgebreideTekst: [
      "Als jij of jouw gezin hulp nodig hebt, mag je nooit tussen wal en schip vallen. Democratisch Zaanstad wil sterke wijkteams met korte wachttijden en een vast aanspreekpunt. Zo lossen we kleine problemen op voordat ze groot en duur worden.",
      "Ook voor jongeren telt snelle steun, met extra aandacht voor mentale gezondheid. Door specialistische jeugdhulp direct op school aan te bieden, helpen we kinderen eerder en voorkomen we zware trajecten. Daarnaast blijven we investeren in veilige scholen, mantelzorgers en voldoende huisartsen in de dorpen en wijken in Zaanstad.",
    ],
    kernpunten: [
      "Garanderen dat jouw thuiszorg altijd doorgaat als een zorgcontract onverwacht wordt opgezegd",
      "Starten van een onderzoek naar een pilot met specialistische jeugdhulp direct op scholen",
      "Verkorten van wachttijden bij wijkteams door betere triage en vroegtijdige signalering van problemen",
      "Voortzetten van actief gemeentelijk beleid voor voldoende praktijkruimtes en praktijkondersteuners voor huisartsen",
    ],
    quote:
      "Zorg hoort dichtbij en mensgericht te zijn, zodat ieder kind en elke inwoner op tijd hulp krijgt.",
    volgorde: 3,
  },
  {
    _id: "standpunt-4",
    thema: "Verkeer & parkeren",
    slug: "verkeer-en-parkeren",
    korteSamenvatting:
      "Veilig en vlot onderweg met realistische verkeersplannen en een eerlijk parkeerbeleid voor elke wijk.",
    uitgebreideTekst: [
      "Of je nu loopt, fietst, de bus pakt of autorijdt: je moet veilig kunnen reizen door alle dorpen en wijken in Zaanstad. Democratisch Zaanstad is eerlijk over de A8/A9. Deze verbinding komt er niet, dus we kiezen voor haalbare oplossingen die nu echt helpen.",
      "Woonwijken zijn geen sluiproutes en verkeersveiligheid staat altijd voorop. Bij nieuwe woningen moet parkeren direct goed geregeld zijn, zonder dat de druk bij jou in de straat belandt. Betaald parkeren mag nooit een melkkoe voor de gemeente worden.",
    ],
    kernpunten: [
      "Inzetten op haalbare alternatieven zoals de variantenstudie rond de N203 bij Krommenie",
      "Realiseren van een derde ontsluiting voor Westerwatering om sluipverkeer uit Westerkoog weg te houden",
      "Verbeteren van de Zaanpont en Zaanferry en stoppen met het afkopen van parkeernormen",
      "Makkelijker maken van parkeren op eigen terrein en betaald parkeren alleen invoeren met draagvlak",
    ],
    quote:
      "We kiezen voor haalbare stappen en veilige straten in plaats van grote beloftes die nooit uitkomen.",
    volgorde: 4,
  },
  {
    _id: "standpunt-5",
    thema: "Economie & ondernemen",
    slug: "economie-en-ondernemen",
    korteSamenvatting:
      "Ruimte, duidelijke regels en eerlijke kansen voor lokale ondernemers en jongeren in Zaanstad.",
    uitgebreideTekst: [
      "Zelfstandige ondernemers, winkeliers en familiebedrijven vormen het hart van onze lokale economie. Democratisch Zaanstad wil een gemeente die jou helpt in plaats van belemmert. Nu lopen ondernemers vaak vast door dure parkeerregels, onwerkbare zero-emissiezones en te weinig ruimte om te groeien.",
      "Wij kiezen voor sterke winkelgebieden en bedrijventerreinen in alle dorpen en wijken in Zaanstad. Woningbouw is nodig, maar mag bestaande bedrijven niet verdringen. Door onderwijs en bedrijfsleven beter te verbinden, geven we jongeren bovendien uitzicht op goed werk in de regio.",
    ],
    kernpunten: [
      "Openen van één duidelijk ondernemersloket met persoonlijke begeleiding en een vaste antwoordtermijn",
      "Verhogen van gemeentelijke opdrachten aan lokale Zaanse leveranciers van ruim 40% naar minimaal 60%",
      "Herzien van het beleid voor zero-emissiezones en laden en lossen ook na 12.00 uur toestaan",
      "Bieden van vaste standplaatsvergunningen en voldoende bedrijfsruimte voor groeiende lokale bedrijven uit Zaanstad",
    ],
    quote:
      "Lokale ondernemers verdienen een betrouwbare gemeente die meedenkt en zorgt voor ruimte, bereikbaarheid en minder regels.",
    volgorde: 5,
  },
  {
    _id: "standpunt-6",
    thema: "Afval & openbare ruimte",
    slug: "afval-en-openbare-ruimte",
    korteSamenvatting:
      "Schone straten, goed onderhouden stoepen en een slim, betaalbaar afvalbeleid dat werkt voor jou.",
    uitgebreideTekst: [
      "Een prettige buurt begint bij goed onderhoud van wegen, groen en speelplekken. Democratisch Zaanstad wil problemen aanpakken voordat ze groot worden en betrekt jou vanaf het begin bij plannen voor jouw straat.",
      "Ook het afvalbeleid moet slimmer en eenvoudiger. Met na-scheiding van plastic, metaal en drinkpakken voorkomen we vervuilde containers en houden we de afvalstoffenheffing laag of stabiel. Daarnaast pakken we overlast serieus aan, zoals het nachtelijke bromgeluid uit de Amsterdamse haven, en zorgen we voor basisvoorzieningen zoals openbare toiletten.",
    ],
    kernpunten: [
      "Invoeren van na-scheiding voor plastic, metaal en drinkpakken naast bronscheiding van glas, papier en GFT",
      "Starten van kleinschalige pilots tegen zwerfafval met bijvoorbeeld blikvangers en Droppie recyclewinkels",
      "Realiseren van meer openbare toiletten bij winkelgebieden, parken en knooppunten van openbaar vervoer",
      "Zorgen voor planmatig straatonderhoud en een structurele aanpak van nachtelijk bromgeluid uit de haven",
    ],
    quote:
      "Een schone, hele en toegankelijke buurt is geen luxe, maar de basis om fijn te wonen.",
    volgorde: 6,
  },
  {
    _id: "standpunt-7",
    thema: "Natuur, landbouw & energie",
    slug: "natuur-landbouw-en-energie",
    korteSamenvatting:
      "Beschermen van ons groen en onze boeren, met een betaalbare energietransitie zonder groene dwang.",
    uitgebreideTekst: [
      "Bomen, parken en onze weidse polders maken de dorpen en wijken in Zaanstad gezond en leefbaar. Democratisch Zaanstad wil dat natuur en landbouw elkaar versterken. Onze boeren beheren het landschap en verdienen een eerlijk toekomstperspectief, zonder dat landbouwgrond verdwijnt onder stenen of zout water.",
      "Ook bij verduurzaming kiezen we voor gezond verstand. Elke woning en portemonnee is anders. De gemeente moet jou helpen met heldere uitleg en eenvoudige regelingen, maar nooit dwingen van het gas af te gaan zonder betaalbaar alternatief.",
    ],
    kernpunten: [
      "Beschermen van natuurgebieden zoals het Guisveld, de Kalverpolder en het Westzijderveld en extra groen planten",
      "Stoppen van plannen voor verbrakking van Polder Westzaan en beschermen van waardevolle landbouwgrond",
      "Aansluiten bij landelijk klimaatbeleid zonder extra lokale verplichtingen die jouw energierekening onnodig verhogen",
      "Bieden van maatwerk per wijk en aardgas behouden zolang betaalbare, betrouwbare alternatieven ontbreken",
    ],
    quote:
      "We houden Zaanstad groen en leefbaar door boeren te steunen en verduurzaming altijd betaalbaar te houden.",
    volgorde: 7,
  },
  {
    _id: "standpunt-8",
    thema: "Cultuur, erfgoed & toerisme",
    slug: "cultuur-erfgoed-en-toerisme",
    korteSamenvatting:
      "Trots op ons Zaanse erfgoed, bruisende evenementen en eerlijk toerisme dat werkt voor inwoners.",
    uitgebreideTekst: [
      "Cultuur en erfgoed verbinden ons en geven alle dorpen en wijken in Zaanstad een eigen gezicht. Democratisch Zaanstad wil dat cultuur betaalbaar en bereikbaar blijft voor iedereen, met minder papierwerk voor lokale makers en organisatoren van evenementen.",
      "Toerisme mag nooit ten koste gaan van jouw leefbaarheid. Opbrengsten van de Zaanse Schans moeten transparant terugvloeien naar onderhoud, veiligheid en lokale ondernemers. Op het Hembrugterrein zien wij grote kansen voor een levendig museumkwartier waar kunst, cultuur en uitgaan samenkomen.",
    ],
    kernpunten: [
      "Onderzoeken van een verhuizing van het Zaans Museum naar een nieuw museumkwartier op het Hembrugterrein",
      "Terug laten vloeien van opbrengsten van de Zaanse Schans naar voorzieningen voor bewoners en ondernemers",
      "Herzien van het evenementenbeleid met minder regels zodat tradities zoals Zingen op de Zaan terugkeren",
      "Beschermen en actief benutten van Zaanse monumenten en industrieel erfgoed in alle dorpen en wijken",
    ],
    quote:
      "Cultuur en toerisme zijn er in de eerste plaats om Zaanstad levendig en sterk te houden.",
    volgorde: 8,
  },
  {
    _id: "standpunt-9",
    thema: "Sport, verenigingen & recreatie",
    slug: "sport-verenigingen-en-recreatie",
    korteSamenvatting:
      "Sterke verenigingen zonder onnodige regels en betaalbare ruimte om te sporten, varen en ontspannen.",
    uitgebreideTekst: [
      "Sportclubs, verenigingen en vrijwilligers brengen mensen samen in alle dorpen en wijken in Zaanstad. Democratisch Zaanstad wil dat vrijwilligers hun tijd aan de club besteden en niet aan ingewikkelde formulieren. Verenigingen houden hun eigen karakter en beslissen zelf over samenwerking.",
      "Daarnaast moet je dichtbij huis kunnen genieten van groen en water. Recreatiegebieden zoals Het Twiske en het Alkmaarder- en Uitgeestermeer zijn parels die we goed onderhouden. Varen en sportvissen moeten voor iedereen leuk, eenvoudig en betaalbaar blijven.",
    ],
    kernpunten: [
      "Beperken van kosten en papierwerk voor verenigingen met eenvoudige procedures voor subsidies en vergunningen",
      "Afwijzen van gedwongen fusies bij sportverenigingen zodat elke club haar eigen cultuur behoudt",
      "Zorgen voor veilige, betaalbare sportaccommodaties zonder dat verduurzaming leidt tot onbetaalbare lasten voor clubs",
      "Investeren in Het Twiske, het Alkmaarder- en Uitgeestermeer en betaalbare voorzieningen voor varen en sportvissen",
    ],
    quote:
      "Vrijwilligers en verenigingen zijn het kloppend hart van onze buurten en verdienen steun in plaats van papierwerk.",
    volgorde: 9,
  },
  {
    _id: "standpunt-10",
    thema: "Asiel & opvang",
    slug: "asiel-en-opvang",
    korteSamenvatting:
      "Menselijke opvang die past bij de draagkracht van Zaanstad, met eerlijke inspraak voor omwonenden.",
    uitgebreideTekst: [
      "Mensen die vluchten voor oorlog en geweld verdienen een veilige plek. Tegelijkertijd heeft jouw buurt en onze gemeente grenzen. Democratisch Zaanstad kiest daarom voor eerlijk en verantwoord beleid, waarin zorgen van inwoners serieus worden genomen.",
      "Grootschalige opvang legt een te grote druk op voorzieningen, hulpdiensten en de leefbaarheid in de dorpen en wijken in Zaanstad. Bovendien biedt het vluchtelingen te weinig privacy. Wij kiezen voor kleinschalige opvang met duidelijke afspraken over veiligheid, waarbij je vooraf echt mee kunt praten.",
    ],
    kernpunten: [
      "Niet verlengen van het contract voor de grootschalige opvanglocatie aan de Gerrit Bolkade na 2028",
      "Kiezen voor kleinschalige opvanglocaties die passen bij de schaal en draagkracht van de wijk",
      "Maken van duidelijke, controleerbare afspraken over schaal, beheer en veiligheid bij elke opvanglocatie",
      "Vooraf transparant informeren en betrekken van omwonenden zonder voldongen feiten bij nieuwe opvangplannen",
    ],
    quote:
      "Solidariteit werkt alleen als opvang menswaardig is én past bij wat Zaanstad en haar buurten aankunnen.",
    volgorde: 10,
  },
  {
    _id: "standpunt-11",
    thema: "Bestuur, financiën & inspraak",
    slug: "bestuur-financien-en-inspraak",
    korteSamenvatting:
      "Een eerlijke, financieel gezonde gemeente die open bestuurt en jouw stem echt laat meewegen.",
    uitgebreideTekst: [
      "Met het lastige financiële jaar 2028 in zicht moet Zaanstad eerlijke keuzes maken. Democratisch Zaanstad wil eerst besparen op dure externe inhuur en kansloze rechtszaken voordat we ooit aan hogere belastingen denken. Openbaarheid is de regel en geheimhouding de uitzondering.",
      "Besturen doe je niet over mensen, maar samen met jou. Inspraak mag geen vinkje achteraf zijn. Daarom geven we inwoners in alle dorpen en wijken in Zaanstad echte zeggenschap over hun buurt, en blijven we ook persoonlijk bereikbaar voor wie digitaal hulp nodig heeft.",
    ],
    kernpunten: [
      "Scherp sturen op financiële risico's richting 2028 en geen automatische belastingverhogingen als sluitpost",
      "Terugdringen van kostbare externe inhuur, onnodige juridische procedures en overbodige geheimhouding door het bestuur",
      "Invoeren van een stevige participatieverordening met wijkbudgetten, coproductie, verantwoording achteraf en ruimte voor referenda",
      "Openen en behouden van laagdrempelige inlooppunten in dorpen en wijken voor hulp bij digitale zaken",
    ],
    quote:
      "Vertrouwen groeit als de gemeente zuinig omgaat met jouw geld en jouw ideeën zichtbaar serieus neemt.",
    volgorde: 11,
  },
];

export const mockWijkStandpunten: WijkStandpunt[] = [
  {
    id: "assendelft",
    wijk: "Assendelft",
    samenvatting:
      "Balans tussen woningbouw, voorzieningen in Saendelft en het behoud van het unieke open polderlandschap langs de Dorpsstraat.",
    speerpunten: [
      "Uitbreiding van maatschappelijke voorzieningen en veilige fietsroutes in heel Assendelft",
      "Behoud van het groene karakter langs de Dorpsstraat en in het buitengebied",
      "Betere OV-verbindingen en aanpak van parkeerdruk en verkeersknelpunten",
    ],
  },
  {
    id: "koog-aan-de-zaan",
    wijk: "Koog aan de Zaan",
    samenvatting:
      "Rust in de woonstraten, goed onderhoud aan bruggen en kades en een leefbare dorpskern voor jong en oud.",
    speerpunten: [
      "Vlotte doorstroming en veilige fiets- en voetgangersroutes rond het station en de Provincialeweg",
      "Snel onderhoud aan bruggen, kades, groen en openbare speelplekken",
      "Behoud van lokale buurthuizen, sportclubs en karakteristieke Zaanse bebouwing",
    ],
  },
  {
    id: "krommenie",
    wijk: "Krommenie",
    samenvatting:
      "Een levendige Zuider- en Noorderhoofdstraat, goede bereikbaarheid en behoud van het dorpse karakter.",
    speerpunten: [
      "Snelle oplossingen voor sluipverkeer en knelpunten richting de N203",
      "Ruimte voor lokale ondernemers en gratis kort parkeren bij winkels",
      "Groene speelplekken en sterke sportverenigingen op eigen bodem",
    ],
  },
  {
    id: "westzaan",
    wijk: "Westzaan",
    samenvatting:
      "Koesteren van het landelijke dorp, veilige dijken en kleinschalige bouw voor eigen dorpsbewoners.",
    speerpunten: [
      "Geen grootschalige bebouwing of windturbines in de Westzanerpolder",
      "Verkeersveiligheid op de Kerkbuurt en J.J. Allanstraat",
      "Kleinschalige nieuwbouw met voorrang voor Westzaners",
    ],
  },
  {
    id: "wormerveer",
    wijk: "Wormerveer",
    samenvatting:
      "Trots op de Zaanbocht en een vlotte, veilige afwikkeling van verkeer rond de Zaanbrug en Wandelweg.",
    speerpunten: [
      "Bescherming van het karakteristieke winkelgebied aan de Zaanbocht",
      "Betere verkeersdoorstroming en veilige oversteekplaatsen op de Wandelweg",
      "Betaalbare woningen voor Wormerveerse starters en ouderen",
    ],
  },
  {
    id: "zaandam",
    wijk: "Zaandam",
    samenvatting:
      "Een veilige, leefbare en bereikbare stad met sterke lokale winkels, goed onderhouden buurten en betaalbare woningen voor eigen inwoners.",
    speerpunten: [
      "Extra aandacht voor schone straten, zichtbare handhaving en veilige verlichting in alle wijken",
      "Behoud van parkeerruimte, eerlijke vergunningen en steun voor ondernemers in het centrum en de wijken",
      "Gerichte investeringen in woningonderhoud, groen en sterke sport- en buurtvoorzieningen",
    ],
  },
  {
    id: "zaandijk",
    wijk: "Zaandijk",
    samenvatting:
      "Leefbaarheid voor bewoners op één, slimme spreiding van bezoekers bij de Zaanse Schans en behoud van ons erfgoed.",
    speerpunten: [
      "Minder verkeers- en parkeeroverlast van toeristen in Oud-Zaandijk en Haaldersbroek",
      "Bescherming van monumentale Zaanse houtbouw, molens en rustige woonstraten",
      "Goede lokale voorzieningen, bereikbaarheid en onderhoud van kades en fietspaden",
    ],
  },
];

export const mockNieuwsberichten: Nieuwsbericht[] = [
  {
    _id: "nieuws-1",
    titel: "Democratisch Zaanstad pleit voor meer voorrang voor eigen inwoners bij nieuwbouw",
    slug: "voorrang-eigen-inwoners-nieuwbouw",
    datum: "2026-03-18",
    categorie: "Wonen",
    afbeelding: "/images/zaanstad-wonen.jpg",
    afbeeldingAlt: "Duurzame Zaanse woonwijk met groene gevels en fietspad",
    samenvatting:
      "Onze fractie dient een concreet voorstel in om de wettelijke mogelijkheden voor lokale woningtoewijzing in Zaanstad maximaal te benutten.",
    auteur: "Fractie Democratisch Zaanstad",
    inhoud: [
      "Veel jonge Zaankanters en doorstromende gezinnen trekken noodgedwongen weg uit onze gemeente omdat zij geen betaalbare woning kunnen vinden. Voor Democratisch Zaanstad is dat onacceptabel.",
      "Tijdens de komende raadsvergadering dient onze fractie een initiatiefvoorstel in om bij alle nieuwe bouwprojecten en vrijkomende sociale huurwoningen maximaal gebruik te maken van de lokale voorrangsregeling.",
      "\"Wie hier is opgegroeid, werkt of mantelzorg verleent, moet ook in Zaanstad kunnen blijven wonen,\" aldus fractievoorzitter Juliette Rot. \"Dat is geen luxe, maar gewoon gezond verstand.\"",
      "Daarnaast pleiten wij voor snellere vergunningprocedures voor woningsplitsing en levensloopbestendige hofjes, zodat de doorstroming in zowel Zaandam als de noordelijke dorpen weer op gang komt.",
    ],
  },
  {
    _id: "nieuws-2",
    titel: "Veiliger fietsen rond basisscholen in Krommenie en Assendelft",
    slug: "veiliger-fietsen-basisscholen-krommenie-assendelft",
    datum: "2026-03-12",
    categorie: "Verkeer",
    afbeelding: "/images/zaanstad-groen.jpg",
    afbeeldingAlt: "Gezinnen op de fiets langs een groen pad aan het water in Zaanstad",
    samenvatting:
      "Na gesprekken met ouders en schooldirecties vraagt Democratisch Zaanstad het college om directe aanpassingen bij vijf drukke oversteekplaatsen.",
    auteur: "Jos Kerkhoven",
    inhoud: [
      "Tijdens onze wijkrondes in Krommenie en Assendelft kregen wij veel signalen van ouders over onoverzichtelijke oversteekplaatsen rond basisscholen. Vooral tijdens de ochtendspits ontstaan gevaarlijke situaties.",
      "Democratisch Zaanstad heeft schriftelijke vragen gesteld aan het college en concrete maatregelen voorgesteld: betere markering, lagere snelheidslimieten rond schooltijden en veilige kiss-and-ride-zones op gepaste afstand van de schoolpleinen.",
      "Kinderen moeten veilig en zelfstandig op de fiets naar school kunnen. Wij blijven dit dossier op de voet volgen totdat de verbeteringen zichtbaar zijn uitgevoerd.",
    ],
  },
  {
    _id: "nieuws-3",
    titel: "Behoud van levendige winkelstraten: steun voor Zaanse ondernemers",
    slug: "behoud-levendige-winkelstraten-steun-ondernemers",
    datum: "2026-03-04",
    categorie: "Economie",
    afbeelding: "/images/zaanstad-buurt.jpg",
    afbeeldingAlt: "Lokale weekmarkt met inwoners en ondernemers op een Zaans plein",
    samenvatting:
      "Minder regeldruk, duidelijke bewegwijzering en eerlijke parkeertarieven houden de Zaanbocht, Krommenie en het centrum van Zaandam aantrekkelijk.",
    auteur: "Karin Lassooy",
    inhoud: [
      "Zelfstandige winkeliers en marktondernemers geven kleur aan onze dorpskernen en wijken. Toch merken steeds meer ondernemers dat stijgende kosten en ingewikkelde vergunningen hen in de weg zitten.",
      "Democratisch Zaanstad bezocht afgelopen week tientallen ondernemers aan de Zaanbocht in Wormerveer en de Zuiderhoofdstraat in Krommenie. De boodschap was helder: zorg voor één vast aanspreekpunt bij de gemeente en houd winkelgebieden goed bereikbaar.",
      "In de gemeenteraad pleiten wij daarom voor het bevriezen van lokale ondernemerslasten en een eenvoudig vergunningenloket dat binnen vaste termijnen uitsluitsel geeft.",
    ],
  },
  {
    _id: "nieuws-4",
    titel: "Groen behouden langs de Zaan: nee tegen verstening van open polders",
    slug: "groen-behouden-langs-de-zaan",
    datum: "2026-02-25",
    categorie: "Groen & Erfgoed",
    afbeelding: "/images/zaanstad-luchtfoto.jpg",
    afbeeldingAlt: "Luchtfoto van de Zaan met groene houten huizen, molens en polders",
    samenvatting:
      "Onze polders en groene longen zijn onmisbaar voor recreatie, waterberging en de unieke identiteit van de Zaanstreek.",
    auteur: "Martin Kreekel",
    inhoud: [
      "Zaanstad groeit, maar die groei mag nooit ten koste gaan van het open polderlandschap dat onze streek zo bijzonder maakt. Bewoners uit Westzaan, Assendelft en Zaandijk maken zich terecht zorgen over plannen aan de randen van de polder.",
      "Democratisch Zaanstad kiest nadrukkelijk voor bouwen binnen bestaand stedelijk gebied, op verouderde bedrijventerreinen en boven bestaande voorzieningen. Onze weilanden en wijkparken beschermen we voor toekomstige generaties.",
      "Daarnaast investeren we in extra schaduwrijke bomen en beter onderhoud van bestaand groen in alle woonwijken.",
    ],
  },
  {
    _id: "nieuws-5",
    titel: "Open avond in de raadzaal: inwoners praten mee over nieuwe begroting",
    slug: "open-avond-raadzaal-inwoners-begroting",
    datum: "2026-02-18",
    categorie: "Bestuur",
    afbeelding: "/images/zaanstad-raadzaal.jpg",
    afbeeldingAlt: "Constructief gesprek met inwoners aan een houten tafel in een lichte ruimte",
    samenvatting:
      "Ruim tachtig betrokken Zaankanters deelden hun prioriteiten voor de gemeentebegroting tijdens onze jaarlijkse luisteravond.",
    auteur: "Fractie Democratisch Zaanstad",
    inhoud: [
      "Politiek bedrijf je niet alleen vanuit het stadhuis, maar vooral in gesprek met de stad. Afgelopen dinsdagavond organiseerde Democratisch Zaanstad een drukbezochte thema-avond over de financiële keuzes voor de komende jaren.",
      "De aanwezigen gaven duidelijke signalen af: houd de OZB en afvalstoffenheffing beheersbaar, geef prioriteit aan onderhoud van stoepen en groen, en schrap overbodige dure adviesbureaus.",
      "Alle opgehaalde ideeën nemen wij rechtstreeks mee in onze begrotingsvoorstellen in de gemeenteraad.",
    ],
  },
  {
    _id: "nieuws-6",
    titel: "Extra aandacht voor schone straten en snellere afhandeling van meldingen",
    slug: "extra-aandacht-schone-straten-meldingen",
    datum: "2026-02-10",
    categorie: "Veiligheid",
    afbeelding: "/images/zaandam-centrum.jpg",
    afbeeldingAlt: "Zonnig Zaandam centrum met gracht, groene gevels en fietsers",
    samenvatting:
      "Een kapotte lantaarnpaal of bijgeplaatst grofvuil moet binnen twee dagen worden opgepakt. Onze fractie wil heldere servicenormen.",
    auteur: "Dennis Zuidam",
    inhoud: [
      "Niets is zo frustrerend voor bewoners als het doen van een melding over zwerfafval of scheve tegels, om vervolgens wekenlang niets te horen. Een schone en hele woonomgeving voorkomt bovendien verloedering.",
      "Democratisch Zaanstad stelt voor om duidelijke, meetbare servicenormen in te voeren voor meldingen in de openbare ruimte, inclusief een terugkoppeling aan de melder zodra het probleem is opgelost.",
      "Door efficiëntere wijkploegen in te zetten verbeteren we zichtbaar de kwaliteit van elke buurt zonder de belastingen te verhogen.",
    ],
  },
  {
    _id: "nieuws-7",
    titel: "Zorg voor ouderen en mantelzorgers verdient blijvende waardering",
    slug: "zorg-ouderen-mantelzorgers-waardering",
    datum: "2026-02-01",
    categorie: "Zorg",
    afbeelding: "/images/zaanstad-buurt.jpg",
    afbeeldingAlt: "Inwoners in gesprek op een gezellig Zaans buurtplein",
    samenvatting:
      "Duizenden Zaankanters zorgen dagelijks voor een naaste. Wij pleiten voor betere respijtzorg en minder papierwerk bij de Wmo.",
    auteur: "Martin Kreekel",
    inhoud: [
      "Mantelzorgers zijn het stille fundament onder onze Zaanse samenleving. Zonder hun inzet zou de zorg vastlopen. Toch ervaren veel mantelzorgers nog te veel drempels wanneer zij zelf even ondersteuning nodig hebben.",
      "Democratisch Zaanstad wil dat het aanvragen van vervangende zorg (respijtzorg) en Wmo-hulpmiddelen veel eenvoudiger wordt, met één vast contactpersoon in de wijk.",
      "Ook blijven wij investeren in laagdrempelige buurthuizen waar ouderen elkaar kunnen ontmoeten en samen activiteiten kunnen ondernemen.",
    ],
  },
  {
    _id: "nieuws-8",
    titel: "Geen mega-windturbines vlak bij Zaanse woonwijken",
    slug: "geen-mega-windturbines-bij-woonwijken",
    datum: "2026-01-23",
    categorie: "Duurzaamheid",
    afbeelding: "/images/zaanstad-groen.jpg",
    afbeeldingAlt: "Open polderlandschap met traditionele molens langs de Zaan",
    samenvatting:
      "Verduurzamen doen we met draagvlak: eerst isoleren en zonnepanelen op bedrijfsdaken, niet met enorme turbines naast woningen.",
    auteur: "Juliette Rot",
    inhoud: [
      "De energietransitie vraagt om verstandige keuzes die rekening houden met de gezondheid en leefomgeving van onze inwoners. Geluidsoverlast en slagschaduw van hoge windturbines horen niet thuis nabij woonwijken.",
      "Democratisch Zaanstad kiest voor nuchtere alternatieven: grote daken van loodsen en bedrijventerreinen liggen nog grotendeels leeg en bieden enorm potentieel voor zonne-energie zonder overlast.",
      "Tegelijkertijd willen we dat isolatiesubsidies eenvoudiger bereikbaar worden voor gezinnen met een midden- of lager inkomen.",
    ],
  },
  {
    _id: "nieuws-9",
    titel: "Sportverenigingen verdienen lagere lasten en goede velden",
    slug: "sportverenigingen-lagere-lasten-goede-velden",
    datum: "2026-01-14",
    categorie: "Jeugd & Sport",
    afbeelding: "/images/zaanstad-wonen.jpg",
    afbeeldingAlt: "Groene woonomgeving met actieve bewoners in Zaanstad",
    samenvatting:
      "Vrijwilligers houden onze clubs draaiende. De gemeente moet hen ontzorgen bij onderhoud, verduurzaming en veldhuur.",
    auteur: "Stella Schoen",
    inhoud: [
      "Van voetbal en korfbal tot roeien op de Zaan: sportverenigingen verbinden jong en oud in heel Zaanstad. Stijgende energiekosten en administratieve eisen zetten veel besturen echter onder druk.",
      "Democratisch Zaanstad zet zich in voor eerlijke tarieven voor sportaccommodaties en praktische ondersteuning bij het verduurzamen van kantines en kleedkamers.",
      "Bovendien mag geen enkel kind aan de zijlijn staan vanwege geldgebrek; het Jeugdfonds Sport & Cultuur moet voor elk gezin bekend en makkelijk vindbaar zijn.",
    ],
  },
  {
    _id: "nieuws-10",
    titel: "Slimmere bezoekersstromen rond de Zaanse Schans voor rust in Zaandijk",
    slug: "slimmere-bezoekersstromen-zaanse-schans-zaandijk",
    datum: "2026-01-05",
    categorie: "Groen & Erfgoed",
    afbeelding: "/images/zaanstad-luchtfoto.jpg",
    afbeeldingAlt: "Uitzicht over de Zaanse Schans en omliggende woonwijken",
    samenvatting:
      "Trots op ons werelderfgoed, maar de leefbaarheid van bewoners in Oud-Zaandijk en Haaldersbroek staat altijd op één.",
    auteur: "Jos Kerkhoven",
    inhoud: [
      "De Zaanse Schans trekt elk jaar miljoenen bezoekers uit de hele wereld. Dat brengt trots en werkgelegenheid, maar ook verkeersdrukte en volle straten voor direct omwonenden.",
      "Democratisch Zaanstad wil dat opbrengsten uit toerisme direct worden ingezet voor betere verkeersregulering, schone wandelroutes en directe ondersteuning van de omliggende wijken.",
      "Samen met bewoners uit Zaandijk blijven wij aandringen op duidelijke parkeerhandhaving en spreiding van touringcars.",
    ],
  },
  {
    _id: "nieuws-11",
    titel: "Democratisch Zaanstad presenteert vernieuwd wijkspreekuur",
    slug: "vernieuwd-wijkspreekuur-democratisch-zaanstad",
    datum: "2025-12-19",
    categorie: "Bestuur",
    afbeelding: "/images/zaanstad-raadzaal.jpg",
    afbeeldingAlt: "Leden van Democratisch Zaanstad in gesprek met Zaankanters",
    samenvatting:
      "Elke eerste zaterdag van de maand trekken onze raads- en bestuursleden een andere wijk in om onder het genot van een kop koffie te luisteren.",
    auteur: "Bestuur Democratisch Zaanstad",
    inhoud: [
      "Goede lokale politiek begint met aanwezig zijn in de buurt. Daarom starten wij komend kwartaal met een maandelijks wijkspreekuur op wisselende locaties — van Poelenburg tot Westzaan en Krommenie.",
      "Heb je een idee voor je straat, loop je vast bij een gemeentelijke aanvraag of wil je gewoon eens kennismaken met onze fractie? Je bent van harte welkom zonder afspraak.",
      "De exacte data en locaties delen wij elke maand via onze nieuwsbrief, Facebook en ons WhatsApp-kanaal.",
    ],
  },
  {
    _id: "nieuws-12",
    titel: "Investeren in gezonde en moderne schoolgebouwen in heel Zaanstad",
    slug: "investeren-gezonde-moderne-schoolgebouwen",
    datum: "2025-12-08",
    categorie: "Jeugd & Sport",
    afbeelding: "/images/zaandam-centrum.jpg",
    afbeeldingAlt: "Zonnig straatbeeld in Zaanstad met fietsers",
    samenvatting:
      "Goed geventileerde, energiezuinige klaslokalen zijn essentieel voor leerprestaties en het werkplezier van leerkrachten.",
    auteur: "Martin Kreekel",
    inhoud: [
      "Een goed binnenklimaat op school is geen luxe maar een basisvoorwaarde. Nog te veel scholen in Zaanstad kampen met verouderde ventilatie of ruimtegebrek door groeiende wijken.",
      "Democratisch Zaanstad maakt zich sterk voor een versneld en realistisch huisvestingsplan samen met de schoolbesturen, zodat elk kind in Zaanstad les krijgt in een frisse, veilige omgeving.",
      "Daarbij kijken we ook direct naar veilige fietsenstallingen en groene schoolpleinen die na schooltijd gebruikt kunnen worden door de buurt.",
    ],
  },
];

export const mockLeden: Lid[] = [
  {
    _id: "lid-1",
    naam: "Juliette Rot",
    slug: "juliette-rot",
    portretfoto: "/images/j-rot.webp",
    functielabels: ["Lijsttrekker", "Fractievoorzitter"],
    portefeuille: "Algemeen Bestuur, Financiën & Veiligheid",
    email: "j.rot@democratischzaanstad.nl",
    woonplaats: "Zaandam",
    quote:
      "Luisteren naar de straat en doen wat je belooft: dat is voor mij gewoon gezond verstand.",
    socials: {
      linkedin: "https://linkedin.com",
      x: "https://x.com",
      facebook: "https://facebook.com",
    },
    biografie: [
      "Als Raadslid en Fractievoorzitter van Democratisch Zaanstad zet ik mij in voor een breed scala aan belangrijke onderwerpen, waaronder Bestuurlijke Organisatie, Strategische Ontwikkeling en Beleidscoördinatie, Onderzoek en Statistiek, Zorg en Veiligheid, Communicatie, Wonen, Gebiedsontwikkeling Maak.Midden en Zuid, Ruimtelijke Ontwikkeling, Grondzaken en Vastgoed, Jeugd Gezondheidszorg, Financiën, Juridische Zaken, ICT, en Personeel en Organisatie.",
      "Geboren en getogen in het altijd eigenzinnige Zaanstad, zit het rebelse karakter in mijn bloed. Mijn betrokkenheid bij Democratisch Zaanstad begon in 2003, waar ik eerst 11 jaar als duo-raadslid diende, en sinds 2014 als gemeenteraadslid. Rechtvaardigheid is een kernwaarde die mij drijft, waardoor ik bij Democratisch Zaanstad perfect op mijn plek ben. Democratie betekent immers ook de bescherming van minderheden, een principe dat ik met hart en ziel ondersteun.",
      "Naast mijn politieke carrière heb ik mij altijd ingezet voor de Zaanse gemeenschap, met een sterke focus op eerlijkheid en rechtvaardigheid. Mijn ervaring en toewijding maken mij tot een betrouwbare vertegenwoordiger die vastbesloten is om Zaanstad naar een rechtvaardige en welvarende toekomst te leiden. Laten we samenwerken voor een beter Zaanstad.",
    ],
    volgorde: 1,
  },
  {
    _id: "lid-2",
    naam: "Jos Kerkhoven",
    slug: "jos-kerkhoven",
    portretfoto: "/images/kerkhoven.webp",
    functielabels: ["Raadslid"],
    portefeuille: "Wonen, Ruimtelijke Ordening & Bereikbaarheid",
    email: "j.kerkhoven@democratischzaanstad.nl",
    woonplaats: "Krommenie",
    quote:
      "Onze dorpen en wijken moeten leefbaar en betaalbaar blijven voor zowel starters als senioren.",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
    biografie: [
      "Jos, is sinds september 2016 een toegewijd lid van de gemeenteraad, na eerst van april 2014 tot september 2016 als duo-raadslid te hebben gediend. Zijn uitgebreide portefeuille omvat Actief Burgerschap, Dienstverlening, Havens en Vaarwegen, Sport, Monumenten en Erfgoed, Openbare Ruimte, Kunst en Cultuur, Economische Zaken en Arbeidsmarkt, Toerisme en Streekmarketing, Externe Betrekkingen en Internationaal Beleid.",
      "Met een indrukwekkende achtergrond in het bedrijfsleven, waar hij tot 2010 als directeur logistiek bij Bausch & Lomb werkzaam was, brengt Jos een schat aan kennis en ervaring naar zijn huidige rol. Naast zijn professionele loopbaan heeft hij zich altijd ingezet voor vrijwilligerswerk, wat zijn toewijding aan de gemeenschap benadrukt.",
      "Als voormalig topsporter en ervaren trainer/coach heeft Jos de wereld rondgereisd en deelgenomen aan Olympische Spelen, Wereld- en Europese kampioenschappen. Deze internationale ervaringen hebben zijn leiderschapskwaliteiten versterkt en zijn inzicht in samenwerking en prestaties verdiept.",
      "Momenteel werkt Jos als zelfstandig consultant, waarbij hij zijn expertise inzet om anderen te helpen. Zijn passie voor rechtvaardigheid en transparantie drijft hem om bij te dragen aan een betere toekomst voor iedereen in de gemeenschap. Zijn veelzijdige ervaring en toewijding maken hem een onmisbare kracht binnen de gemeenteraad.",
    ],
    volgorde: 2,
  },
  {
    _id: "lid-3",
    naam: "Karin Lassooy",
    slug: "karin-lassooy",
    portretfoto: "/images/k-lassooy.webp",
    functielabels: ["Duoraadslid"],
    portefeuille: "Lokale Economie, MKB & Werkgelegenheid",
    email: "k.lassooy@democratischzaanstad.nl",
    woonplaats: "Zaandam",
    quote:
      "Geef lokale ondernemers de ruimte om te ondernemen, dan bloeit heel Zaanstad op.",
    socials: {
      linkedin: "https://linkedin.com",
      x: "https://x.com",
      instagram: "https://instagram.com",
    },
    biografie: [
      "Sinds december 2025 ben ik fractielid van Democratisch Zaanstad. Ik heb heel bewust gekozen voor deze lokale partij, die oprecht geïnteresseerd en betrokken is bij het welzijn van de inwoners van de gemeente Zaanstad. Het gevoel voor rechtvaardigheid en het doorvechten tot het gewenste resultaat is kenmerkend voor DZ.",
      "DZ is niet gebonden aan een landelijke partij of landelijke partijprogramma’s. Dit heeft als groot voordeel dat wij de belangen van de Zaankanters optimaal kunnen behartigen en geeft daarnaast de vrijheid om zaken naar eigen inzicht te kunnen beoordelen en door te vertalen naar de Zaanse situatie.",
      "Ik ben geboren en getogen in Zaanstad. 26 jaar heb ik gewerkt voor Eurometaal op het Hembrugterrein. Daarna ben ik voor de gemeente Zaanstad gaan werken en heb in de 16 jaar daar, veel ervaring op mogen doen als secretaresse voor de burgemeester. In die rol heb ik een goed inzicht gekregen in de processen en vraagstukken die binnen Zaanstad leven, maar ben daarnaast ook geconfronteerd met de vele vragen van inwoners die zich vaak niet gehoord of begrepen voelen. Juist dat heeft mijn interesse in de lokale politiek verder aangewakkerd. De gemeente Zaanstad is een fijne plek om te wonen en te werken en het College B&W heeft ambitieuze plannen voor de korte en lange termijn. Ik vind het belangrijk dat dit op een verantwoorde en transparante wijze gebeurt en dat de belangen van de inwoners, ondernemingen en andere partijen hierbij worden geborgd en gerespecteerd.",
    ],
    volgorde: 3,
  },
  {
    _id: "lid-4",
    naam: "Martin Kreekel",
    slug: "martin-kreekel",
    portretfoto: "/images/m-kreekel.webp",
    functielabels: ["Duoraadslid", "Bestuur"],
    portefeuille: "Zorg, Welzijn, Ouderen & Groen",
    email: "m.kreekel@democratischzaanstad.nl",
    woonplaats: "Krommenie",
    quote:
      "De menselijke maat mag nooit verdwijnen achter stapels formulieren.",
    socials: {
      linkedin: "https://linkedin.com",
      facebook: "https://facebook.com",
    },
    biografie: [
      "Martin Kreekel, 60 jaar, en ik woon inmiddels 23 jaar samen met mijn vrouw in Krommenie. Samen hebben we twee dochters en een kleinzoon. Sommigen kennen mij misschien nog van de kiosk op station Krommenie-Assendelft, waar ik mij jarenlang inzette voor een veilige en nette plek voor reizigers.",
      "Als steunfractielid van Democratisch Zaanstad zet ik mij in vanuit dezelfde betrokkenheid bij ons dorp en onze gemeente. Democratisch Zaanstad staat voor eerlijkheid, verantwoordelijkheid en nuchter beleid dat aansluit bij de werkelijkheid van alledag. Geen politieke spelletjes, maar luisteren naar inwoners, duidelijke keuzes maken en doen wat je belooft.",
      "Met gewoon gezond verstand werken aan een Zaanstad waar inwoners zich gehoord voelen en waar de menselijke maat altijd voorop staat.",
    ],
    volgorde: 4,
  },
  {
    _id: "lid-5",
    naam: "Dennis Zuidam",
    slug: "dennis-zuidam",
    portretfoto: "/images/zuidam.webp",
    functielabels: ["Bestuur", "Fractiemedewerker"],
    portefeuille: "Voorzitter Bestuur, Organisatie & Erfgoed",
    email: "d.zuidam@democratischzaanstad.nl",
    woonplaats: "Westzaan",
    quote:
      "Een sterke lokale partij bouw je samen met betrokken leden uit alle dorpen.",
    socials: {
      linkedin: "https://linkedin.com",
    },
    biografie: [
      "Dennis Zuidam (1981), woonachtig in Westzaan samen met mijn vrouw en dochter. Hoewel ik geboren en getogen ben in Amsterdam, woon ik inmiddels al ruim twintig jaar in de Zaanstreek. Sinds juni 2025 ben ik actief als bestuursvoorzitter voor Democratisch Zaanstad.",
      "Democratisch Zaanstad vervult een belangrijke rol binnen de Zaanse gemeenteraad als echte lokale partij. De belangen van inwoners staan daarbij altijd centraal. Met kernwaarden als rechtvaardigheid, transparantie en verantwoordelijkheid zet de partij zich in voor duidelijke keuzes en open bestuur.",
      "Vanuit die overtuiging werk ik mee aan een politiek die dichtbij inwoners staat, eerlijk is over besluiten en zich richt op wat er werkelijk speelt in onze gemeente. Met betrokkenheid, openheid en gewoon gezond verstand.",
    ],
    volgorde: 5,
  },
  {
    _id: "lid-6",
    naam: "Stella Schoen",
    slug: "stella-schoen",
    portretfoto: "/images/stella-schoen.webp",
    functielabels: ["Bestuur", "Fractiemedewerker"],
    portefeuille: "Secretaris, Ledenbetrokkenheid & Onderwijs",
    email: "s.schoen@democratischzaanstad.nl",
    woonplaats: "Zaandam",
    quote:
      "Iedere buurt in Zaanstad verdient een stem die echt gehoord wordt.",
    socials: {
      linkedin: "https://linkedin.com",
      instagram: "https://instagram.com",
    },
    biografie: [
      "Stella, 55 jaar en een trotse 100% Zaanse, brengt een schat aan kennis en ervaring mee naar Democratisch Zaanstad. Met een achtergrond in wet- en regelgeving aangaande voeding en arbeidsomstandigheden (Arbo), beschikt ze over een solide basis om de dagelijkse kwesties binnen de partij effectief aan te pakken.",
      "Na waardevolle tijd achter de schermen te hebben doorgebracht en kennis te hebben opgedaan, zet Stella nu haar vaardigheden en passie in als fractieassistent. Wat haar bijzonder aanspreekt in haar partijgenoten is de energie en bereidheid om mensen daadwerkelijk te helpen. Deze gedeelde waarden en toewijding aan de gemeenschap maken haar inzet des te waardevoller.",
      "Stella’s nauwkeurige en resultaatgerichte aanpak, gecombineerd met haar diepgaande kennis van wet- en regelgeving, zorgt ervoor dat ze een betrouwbare en effectieve kracht is binnen Democratisch Zaanstad. Haar betrokkenheid en authentieke zorg voor de mensen van Zaanstad maken haar een onmisbare schakel in het team.",
    ],
    volgorde: 6,
  },
];

export const mockFaqItems: FaqItem[] = [
  {
    _id: "faq-1",
    vraag: "Wat maakt Democratisch Zaanstad anders dan landelijke partijen?",
    antwoord:
      "Democratisch Zaanstad is een 100% onafhankelijke lokale politieke partij. Wij hoeven niet te luisteren naar een partijkantoor in Den Haag, maar nemen elke beslissing puur op basis van wat goed is voor de inwoners, wijken en ondernemers van Zaanstad. Gewoon gezond verstand staat bij ons altijd voorop.",
    volgorde: 1,
  },
  {
    _id: "faq-2",
    vraag: "Hoe kan ik een probleem of idee uit mijn wijk onder de aandacht brengen?",
    antwoord:
      "Je kunt ons altijd bereiken via het contactformulier op deze pagina, per e-mail (info@democratischzaanstad.nl) of direct via WhatsApp. Daarnaast organiseren wij elke maand een laagdrempelig wijkspreekuur en komen onze raadsleden graag even langs om de situatie ter plekke te bekijken.",
    volgorde: 2,
  },
  {
    _id: "faq-3",
    vraag: "Wat kost een lidmaatschap van Democratisch Zaanstad?",
    antwoord:
      "De jaarlijkse contributie bedraagt € 30,00 per kalenderjaar, eenvoudig te voldoen via iDEAL of automatische incasso via ClubCollect. Als lid heb je stemrecht op de Algemene Ledenvergadering en denk je direct mee over onze koers.",
    volgorde: 3,
  },
  {
    _id: "faq-4",
    vraag: "Moet ik politieke ervaring hebben om actief te worden?",
    antwoord:
      "Zeker niet! Juist de dagelijkse ervaring van inwoners, ouders, ondernemers, zorgverleners en vrijwilligers maakt onze partij sterk. Of je nu af en toe wilt meedenken op een ledenavond, wilt helpen tijdens acties in de wijk of ambitie hebt voor de fractie: iedereen is welkom.",
    volgorde: 4,
  },
  {
    _id: "faq-5",
    vraag: "Waar vind ik het volledige verkiezingsprogramma?",
    antwoord:
      "Op onze pagina Standpunten kun je zowel al onze thema's overzichtelijk nalezen als het volledige verkiezingsprogramma gratis als PDF downloaden.",
    volgorde: 5,
  },
  {
    _id: "faq-6",
    vraag: "Kan ik een fractievergadering of raadsvergadering bijwonen?",
    antwoord:
      "Ja, van harte! Raadsvergaderingen in het stadhuis van Zaandam zijn openbaar en ook digitaal te volgen. Wil je eens kennismaken tijdens een open fractiebijeenkomst of een kop koffie drinken met een van onze raadsleden? Stuur ons een kort bericht en we plannen graag iets in.",
    volgorde: 6,
  },
];

export const mockNieuwsWaarden = [
  "Zaankanters centraal bij iedere keuze",
  "Zichtbare handhaving en veilige wijken",
  "Lage lokale lasten en gezonde financiën",
  "Betaalbare woningbouw, vóór Zaankanters",
  "Goede bereikbaarheid en eerlijk parkeren",
  "Zorgzaam en sociaal hart voor ouderen",
  "Schone straten en goed onderhouden groen",
  "Sterke steun voor lokale ondernemers en MKB",
  "Sport, onderwijs en verenigingen verdienen steun",
  "Aandacht voor alle dorpen en wijken in Zaanstad",
];
