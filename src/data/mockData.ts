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
    toonWhatsApp: false,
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
    titel:
      "Raad van State: college moet bezwaar Juliëtte Rot alsnog inhoudelijk behandelen",
    slug: "raad-van-state-college-moet-bezwaar-juliette-rot-alsnog-inhoudelijk-behandelen",
    datum: "2026-10-21",
    categorie: "Bestuur",
    afbeelding: "/images/nieuws-raad-van-state-bezwaar-juliette-rot.webp",
    afbeeldingAlt:
      "Portret van fractievoorzitter Juliëtte Rot van Democratisch Zaanstad",
    samenvatting:
      "De Raad van State stelt Juliëtte Rot (Democratisch Zaanstad) in het gelijk: het college moet haar bezwaar over verstrekte e-mails alsnog inhoudelijk behandelen.",
    auteur: "Jos Kerkhoven",
    inhoud: [
      "Na ruim vijf jaar procederen heeft de Raad van State onze fractievoorzitter Juliëtte Rot in het gelijk gesteld. Het college van Zaanstad kan haar bezwaar niet langer van tafel schuiven en moet zich inhoudelijk verantwoorden.",
      "## Wat er gebeurde",
      "In 2021 vroeg het bedrijf North Sea Venue (NSV) om openbaarmaking van e-mails tussen Juliëtte, als raadslid, en het college. Het college besloot die e-mails openbaar te maken. Juliëtte maakte daartegen bezwaar. Nog tijdens die bezwaarprocedure gaf het college de tien e-mails toch aan NSV. Daarna trok het college zijn besluit in en verklaarde het haar bezwaar niet-ontvankelijk: er zou geen belang meer zijn.",
      "## Wat de Raad van State zegt",
      "Dat klopt niet. Juist omdat het college de mails al had verstrekt, had Juliëtte wel degelijk belang bij een oordeel. Het college moet het bezwaar opnieuw beoordelen en daarbij uitleggen waarom de e-mails werden verstrekt. Het argument van het college dat de zaak te complex was voor een snellere afhandeling, wees de rechter af. De gemeente moet schadevergoeding betalen voor de veel te lange duur van de procedure, en daarnaast de proceskosten en het griffierecht.",
      "## Waarom dit ertoe doet",
      "Dit gaat verder dan één raadslid. Iedereen die de gemeente mailt, moet erop kunnen vertrouwen dat het college zorgvuldig met die informatie omgaat. Volgens haar advocaat geldt de uitspraak ook breder: een bestuursorgaan kan een bezwaar niet meer laten verdampen door een besluit in te trekken nadat de stukken al zijn verstrekt.",
      "“Vijf jaar heeft het college mij laten procederen om één simpele vraag te ontlopen: mocht u mijn mails aan NSV geven terwijl mijn bezwaar nog liep?” zegt Juliëtte. “Dit is geen zorgvuldig bestuur. Dit is een bestuur dat procedures gebruikt als schild.”",
      "## Wat wij nu doen",
      "Democratisch Zaanstad stelt schriftelijke vragen aan het college. We willen weten wie besloot de e-mails te verstrekken, en waarom. We willen ook weten wat het college aan advocaatkosten heeft uitgegeven. En we willen de garantie dat stukken nooit meer worden verstrekt zolang een bezwaar loopt.",
      "Bekijk de volledige uitspraak van de Raad van State: https://www.raadvanstate.nl/@161454/202600919-1-a3",
    ],
  },
  {
    _id: "nieuws-2",
    titel: "Villa Westerweide: Onmisbare Dagopvang",
    slug: "villa-westerweide-onmisbare-dagopvang",
    datum: "2026-09-30",
    categorie: "Zorg",
    afbeelding: "/images/nieuws-villa-westerweide-dagopvang.webp",
    afbeeldingAlt:
      "Leden van Democratisch Zaanstad en medewerkers van de Regenbooggroep voor de ingang van Villa Westerweide",
    samenvatting:
      "Fractiebezoek van Democratisch Zaanstad aan Villa Westerweide: de inloopvoorziening sluit op 31 december zonder opvolger. Waarom deze dagopvang voor Zaankanters onmisbaar is.",
    auteur: "Jos Kerkhoven",
    inhoud: [
      "Fractiebezoek Democratisch Zaanstad, 29 september 2026.",
      "Dinsdagmiddag bracht de fractie van Democratisch Zaanstad een bezoek aan Villa Westerweide, de inloopvoorziening aan de Provincialeweg die door Zaankanters ook wel de Verkadevilla wordt genoemd. We werden bijzonder hartelijk ontvangen door het team van de Regenbooggroep.",
      "## Wat we zagen",
      "Anderhalf uur lang spraken we over de problematiek van dak- en thuislozen, mensen met een verslaving en mensen met gedragsproblemen. We troffen gepassioneerde medewerkers en vrijwilligers die zich vijf dagen per week inzetten voor mensen die hulp hard nodig hebben. In de villa heerste een gemoedelijke, rustige sfeer. Bezoekers vinden er overdag rust, een maaltijd, een douche, begeleiding en contact met hulpverleners.",
      "Vrijwilliger en arts Kirsten van Ham maakte het ons helder: deze preventieve zorg moet doorgaan. Ja, dat kost geld. Maar dat geld verdien je later terug, omdat je veel duurdere inzet van politie, spoedeisende hulp en GGD voorkomt.",
      "## Het probleem: op 31 december gaat de deur dicht",
      "Het huidige contract loopt eind dit jaar af. Een opvolger is niet geregeld. Dat de einddatum eraan kwam, was al sinds 2022 bekend. Toch heeft het vorige college nooit een structurele oplossing gevonden.",
      "In juni stemden LZ, POV, VVD, FvD, PVV en CDA tegen een amendement om € 600.000 vrij te houden voor een overbrugging. Het amendement sneuvelde met 17 tegen 20 stemmen. De motie van Democratisch Zaanstad, waarin het college wordt gevraagd naar alternatieve locaties en de financiële gevolgen, werd wél aangenomen. Het coalitieakkoord belooft slechts te “onderzoeken of en hoe” de inloopfunctie kan worden georganiseerd. Niet bepaald concreet.",
      "## Zaanstad spreekt zich uit",
      "Op 17 september bood Corina Hulsman de raad een petitie aan met 1.665 handtekeningen voor behoud van de voorziening. Bezoekers van de villa gaven briefjes voor raadsleden mee, in een koekblik als knipoog naar het Verkadeverleden, onder de titel: “Is de koek echt op?”",
      "Samen met PRO, SP, ROSA en de Partij voor de Dieren heeft Democratisch Zaanstad het college schriftelijke vragen gesteld. Welke veiligheidsrisico’s verwacht het college als de villa sluit zonder opvolger? Zijn politie, handhaving en GGD geraadpleegd? En waarom is een gat tussen sluiting en een nieuwe voorziening nog steeds een reëel scenario? De antwoorden wachten we af.",
      "## Onze inzet",
      "Eerder werd al onderzoek gedaan waar vervolgens niets mee gebeurde. Dat mag niet opnieuw gebeuren. Democratisch Zaanstad blijft zich inzetten voor continuering van deze zorg, op deze of een andere locatie, zonder dat kwetsbare Zaankanters deze winter op straat belanden. Wie bezuinigt op preventie, betaalt later dubbel.",
      "Wij danken de Regenbooggroep, de vrijwilligers en de bezoekers voor hun gastvrijheid en openheid. We hebben veel geleerd.",
    ],
  },
  {
    _id: "nieuws-3",
    titel: "Westzanerwerf: Dreigende verkeerschaos Zuideinde",
    slug: "westzanerwerf-dreigende-verkeerschaos-zuideinde",
    datum: "2026-09-16",
    categorie: "Verkeer",
    afbeelding: "/images/nieuws-westzanerwerf-zuideinde.webp",
    afbeeldingAlt:
      "Het smalle Zuideinde in Westzaan nabij de geplande uitrit van nieuwbouwlocatie Westzanerwerf",
    samenvatting:
      "Al 25 jaar wacht Westzanerwerf op duidelijkheid. Parteon bouwt 200 woningen, maar Zaanstad negeert 156 zienswijzen en blijft afwezig. Democratisch Zaanstad was er wel.",
    auteur: "Dennis Zuidam",
    inhoud: [
      "## De trage geschiedenis van Westzanerwerf",
      "Al een kwarteeuw sleept het dossier Westzanerwerf zich voort. Waar woningcorporatie Parteon al in 2001 het voormalige PontMeyer-terrein aankocht en er nu plannen liggen voor de bouw van circa 200 woningen (met beoogde oplevering tussen 2028 en 2030), blijft de gemeente Zaanstad in gebreke. Begin 2024 dienden verontruste buurtbewoners maar liefst 156 zienswijzen in bij het stadhuis. Bijna twee jaar later zijn deze bezwaren nog steeds niet beantwoord door de gemeente.",
      "Om bewoners toch te woord te staan, belegde Parteon op 15 september een informatiebijeenkomst op de beoogde bouwlocatie. Democratisch Zaanstad was ter plaatse om de situatie met eigen ogen op te nemen en te spreken met de aanwezige buurtbewoners en vertegenwoordigers van Parteon.",
      "## Parteon pakt uit, gemeente blinkt uit in afwezigheid",
      "De bijeenkomst op locatie was door Parteon netjes en verzorgd opgezet. Met meerdere informatieborden en een afvaardiging van de woningcorporatie stonden zij de zo’n 40 tot 50 bezoekers te woord. Maar zoals we onderhand helaas gewend zijn bij gevoelige dossiers in onze gemeente: een vertegenwoordiging vanuit de gemeente Zaanstad ontbrak volledig.",
      "Onder de aanwezige buurtbewoners heerst de nodige ontevredenheid. Die richt zich over het algemeen niet eens zozeer tegen de komst van de woningen zelf, maar wel tegen de geplande verkeersontsluiting. Het is overduidelijk dat er op het stadhuis gerekend wordt met theoretische modellen die in de verste verte niet aansluiten bij de dagelijkse werkelijkheid in Westzaan.",
      "## Een aangekondigd verkeersinfarct op het Zuideinde",
      "Wie bekend is met de situatie ter plaatse, ziet meteen waar het misgaat. Volgens de huidige plannen moet de gehele wijk van circa 200 woningen via één enkele weg worden ontsloten op het Zuideinde.",
      "De uitrit van deze nieuwe wijk komt direct uit bij een bestaande wegversmalling waar verkeer voorrang moet verlenen aan tegemoetkomend verkeer. Honderden extra autobewegingen per dag door deze specifieke flessenhals jagen is vragen om een groot drama en gevaarlijke situaties. Op drukke momenten leidt de huidige situatie al geregeld tot vervelende knelpunten, die met de geplande ontsluiting alleen maar verder zullen toenemen.",
      "Democratisch Zaanstad is fel tegenstander van de voorgenomen verkeersontsluiting uitsluitend via het Zuideinde. Het kan niet zo zijn dat de leefbaarheid en de verkeersveiligheid in Westzaan worden opgeofferd omdat men vasthoudt aan onrealistische modellen.",
    ],
  },
  {
    _id: "nieuws-4",
    titel: "A8-A9: tijd om te stoppen met valse hoop",
    slug: "a8-a9-tijd-om-te-stoppen-met-valse-hoop",
    datum: "2026-09-12",
    categorie: "Verkeer",
    afbeelding: "/images/nieuws-a8-a9-valse-hoop.webp",
    afbeeldingAlt:
      "Kaart van de Provincialeweg (N203) tussen Krommenie en Assendelft met het traject voor de voorkeursvariant",
    samenvatting:
      "De A8-A9 is bestuurlijk kansloos. Democratisch Zaanstad legt uit waarom de petitie valse hoop voedt en waarom de N203-variant het enige realistische alternatief is.",
    auteur: "Jos Kerkhoven",
    inhoud: [
      "Al bijna 65 jaar wordt er gesproken over een verbindingsweg tussen de A8 en de A9. Al bijna 65 jaar loopt dat gesprek stuk op dezelfde vraag: wie betaalt de rekening? Inmiddels weten we het antwoord. Niemand.",
      "Laat helder zijn: ook Democratisch Zaanstad was en is voorstander van de A8-A9-aansluiting, specifiek de golfvariant. Dat standpunt is nooit veranderd. Wij betreuren het net zo goed als iedereen dat Rijk en provincie de financiering hebben stopgezet — maar wensen veranderen de bestuurlijke realiteit niet.",
      "## De feiten zijn niet voor discussie vatbaar",
      "In mei 2025 stopte de provincie Noord-Holland met de zoektocht naar geld voor een nieuwe snelwegverbinding. In november 2025 verdween de A8-A9 formeel uit het Integraal Meerjarenprogramma Infrastructuur van de provincie. En het Rijk heeft bij de laatste MIRT-plannen nog eens bevestigd geen cent bij te dragen — met verwijzing naar een afspraak uit het verleden dat deze verbinding een regionale, geen rijksverantwoordelijkheid is.",
      "Democratisch Zaanstad waarschuwde hier al in maart 2026 voor in het bericht A8/A9: tijd voor realisme (https://democratischzaanstad.nl/a8-a9-tijd-voor-realisme/). Zes maanden later zijn de feiten alleen maar duidelijker geworden.",
      "## Toch een petitie die iets anders belooft",
      "Ondanks dit alles loopt er op dit moment een petitie die inwoners van Krommenie en Assendelft oproept vast te houden aan de A8-A9, en het enige concrete alternatief dat er wél ligt — een aangepaste inrichting van de N203 — categorisch af te wijzen.",
      "Dat is problematisch, om twee redenen.",
      "Ten eerste: het klopt niet met de tijdlijn. De petitie wekt de indruk dat de Provinciale Statenverkiezingen van maart 2027 nog een “politieke ommekeer” kunnen brengen in dit dossier. Maar het definitieve besluit over de N203-variant valt al op 1 februari 2027 — ruim zes weken vóór de verkiezingen. Die belofte is dus al achterhaald voordat er ook maar gestemd wordt.",
      "Ten tweede: wie beide opties afwijst, houdt niets over. De A8-A9 is bestuurlijk niet meer haalbaar. De N203-variant is het enige alternatief dat concreet op tafel ligt. Wie dat ook afwijst, kiest niet voor “meer”, maar voor “niets” — geen nieuwe verbinding, én geen verbetering van de bestaande situatie.",
      "## Wat er wél op tafel ligt",
      "De provincie heeft op 9 september een voorkeursvariant gepresenteerd voor de N203: de weg wordt deels verlegd richting het spoor, krijgt een lagere maximumsnelheid (50 km/u), en dat levert direct een geluidsreductie van circa 25 procent op voor de bewoners die nu vlak langs de weg wonen. De variantenstudie moet volgens de eigen planning van de provincie medio 2027 zijn afgerond. Provinciale Staten bespreken de voorkeursvariant op 19 oktober, waarna Gedeputeerde Staten een definitieve keuze maken die op 1 februari 2027 aan Provinciale Staten wordt voorgelegd.",
      "Deze aanpak sluit bovendien aan op werkzaamheden die al lopen: de vervanging van de bruggen bij Krommenie is voorzien tot 2030, en voorbereidende werkzaamheden lopen al tot eind 2026. Een gekozen N203-variant kan hierop aansluiten, in plaats van dat er een compleet nieuw, afzonderlijk traject moet worden opgestart dat weer jaren vertraging oplevert.",
      "## Eieren voor je geld",
      "Een suboptimale oplossing die wél wordt uitgevoerd, doet meer voor de gezondheid, veiligheid en doorstroming in Krommenie en Assendelft dan een perfecte snelweg die alleen op papier bestaat. Dat is geen kwestie van gebrek aan ambitie — het is een kwestie van realisme na 65 jaar stilstand.",
      "Inwoners van Krommenie en Assendelft verdienen eerlijkheid over wat wél en niet meer op tafel ligt. Geen petitie die valse hoop voedt op iets dat bestuurlijk al is gepasseerd, maar een realistische aanpak die daadwerkelijk iets oplevert — vóórdat de kans op 19 oktober en 1 februari 2027 definitief voorbij is.",
    ],
  },
  {
    _id: "nieuws-5",
    titel: "Hoger beroep Rot vs. College van B&W bij Raad van State",
    slug: "hoger-beroep-rot-vs-college-van-bw-bij-raad-van-state",
    datum: "2026-09-09",
    categorie: "Bestuur",
    afbeelding: "/images/nieuws-hoger-beroep-raad-van-state.webp",
    afbeeldingAlt:
      "Het gebouw van de Raad van State aan de Kneuterdijk in Den Haag",
    samenvatting:
      "Op 14 september dient het hoger beroep van raadslid Juliëtte Rot tegen het College van Burgemeester en Wethouders over de bescherming van vertrouwelijke communicatie van raadsleden.",
    auteur: "Jos Kerkhoven",
    inhoud: [
      "Maandag 14 september om 10.00 uur behandelt de Afdeling bestuursrechtspraak van de Raad van State (Kneuterdijk 22, Den Haag) het hoger beroep in de zaak Rot vs. College van Burgemeester en Wethouders.",
      "Raadslid Juliëtte Rot (Democratisch Zaanstad) gaat in beroep tegen de uitspraak van de rechtbank Noord-Holland, die begin 2026 een punt zette achter de vijf jaar durende juridische strijd over de openbaarmaking van haar e-mails aan burgemeester Hamming.",
      "## Wat vooraf ging",
      "De zaak draait om een Wob-verzoek (nu Woo) om correspondentie tussen Rot en Hamming openbaar te maken. Het college trok het besluit tot openbaarmaking al in januari 2022 in. Rot bleef echter procederen, omdat zij geen genoegen nam met een stille aftocht: zij wilde een principiële rechterlijke uitspraak over de gang van zaken.",
      "De rechtbank oordeelde uiteindelijk dat er door de intrekking geen concreet procesbelang meer bestond voor een inhoudelijke beoordeling. Voor Rot was dat geen antwoord op de vraag waar het haar om ging, en zij ging in hoger beroep.",
      "## Waarom deze zaak iedereen aangaat",
      "Democratisch Zaanstad vindt dat deze zaak veel groter is dan een individueel geschil tussen één raadslid en de burgemeester. De kernvraag is principieel: blijft vertrouwelijke communicatie van raadsleden en inwoners beschermd, ook nadat er een Woo-verzoek is ingediend?",
      "Zolang daar geen duidelijkheid over bestaat, hangt er een schaduw over elk vertrouwelijk gesprek tussen volksvertegenwoordigers, inwoners en het bestuur. Raadsleden en inwoners moeten erop kunnen vertrouwen dat vertrouwelijke correspondentie ook vertrouwelijk blijft — anders houdt niemand meer iets achter, en dat ondermijnt een functionerende lokale democratie.",
      "Het is veelzeggend dat het college er vijf jaar lang de voorkeur aan gaf de zaak procedureel te laten doodbloeden, in plaats van hier gewoon inhoudelijk duidelijkheid over te geven.",
      "## Praktische informatie",
      "- Wat: Zitting hoger beroep Rot vs. College van B&W Zaanstad",
      "- Datum: maandag 14 september 2026",
      "- Tijd: 10.00 uur",
      "- Locatie: Raad van State, Kneuterdijk 22, Den Haag",
      "## Standpunt Democratisch Zaanstad",
      "Democratisch Zaanstad steunt Juliëtte Rot in haar streven naar een principiële uitspraak en volgt de zitting op 14 september met belangstelling. Wij houden je op de hoogte van de uitkomst.",
    ],
  },
  {
    _id: "nieuws-6",
    titel:
      "Raad van State bevestigt kritiek Democratisch Zaanstad op Lint Krommenie",
    slug: "raad-van-state-bevestigt-kritiek-dz-lint-krommenie",
    datum: "2026-08-20",
    categorie: "Wonen",
    afbeelding: "/images/nieuws-lint-krommenie.webp",
    afbeeldingAlt:
      "De historische Noorderhoofdstraat in het lint van Krommenie",
    samenvatting:
      "De Raad van State bevestigt de kritiek van Democratisch Zaanstad op het bestemmingsplan Lint Krommenie: de aanvullende motivering voor Noorderhoofdstraat 149 blijkt opnieuw onvoldoende.",
    auteur: "Jos Kerkhoven",
    inhoud: [
      "Democratisch Zaanstad waarschuwde in maart al dat alleen een aanvullende motivering niet genoeg zou zijn. De Raad van State bevestigt nu dat de gekozen oplossing onvoldoende is.",
      "De Raad van State heeft opnieuw uitspraak gedaan over het bestemmingsplan Lint Krommenie. De conclusie is duidelijk: de gemeenteraad heeft het eerder geconstateerde gebrek onvoldoende hersteld.",
      "Bij het herstelbesluit van 12 maart 2026 koos de meerderheid van de gemeenteraad, samen met het college, ervoor om het bestaande bouwvlak voor de ontwikkeling aan de Noorderhoofdstraat te handhaven en vooral de motivering van het bestemmingsplan aan te vullen. Democratisch Zaanstad vond dat onvoldoende.",
      "## Waarom noemt Democratisch Zaanstad 143AC en de Raad van State 149?",
      "Dit kan verwarrend zijn. Het gaat om dezelfde locatie en ontwikkeling, maar in het amendement van Democratisch Zaanstad wordt het bouwvlak aangeduid met het adres 143AC, terwijl de Raad van State in de procedure spreekt over Noorderhoofdstraat 149. In amendement 26A8 heeft Democratisch Zaanstad daarom voorgesteld het bouwvlak Noorderhoofdstraat 143AC uit de verbeelding van het bestemmingsplan te verwijderen. De adressering in het amendement werd daarbij aangepast naar 143AC-149-149A t/m H-149K-149M.",
      "Het amendement richtte zich dus niet op een andere ontwikkeling dan de ontwikkeling waarover de Raad van State uitspraak heeft gedaan.",
      "## Democratisch Zaanstad: niet alleen een betere motivering",
      "Samen met Groep De Boer diende Democratisch Zaanstad amendement 26A8 in. Daarin werd voorgesteld het betreffende bouwvlak uit het bestemmingsplan te verwijderen.",
      "Democratisch Zaanstad stelde dat dit bouwvlak niet voldeed aan de voorwaarden die de gemeenteraad zelf had gesteld en dat opnieuw serieus moest worden beoordeeld of de ontwikkeling past binnen het historische lint en een goede ruimtelijke ordening.",
      "Het amendement werd verworpen. De meerderheid van de gemeenteraad koos ervoor het bouwvlak te behouden en het eerder geconstateerde gebrek vooral met een aanvullende motivering te herstellen.",
      "## Raad van State: de reparatie is opnieuw onvoldoende",
      "De Raad van State oordeelt nu dat ook de aanvullende motivering onvoldoende is. De raad heeft volgens de Afdeling onvoldoende inzichtelijk gemaakt hoe de ontwikkeling zich verhoudt tot de cultuurhistorische uitgangspunten van het lint en wat de gevolgen zijn voor het woon- en leefklimaat van omwonenden.",
      "Het herstelbesluit is daarom vernietigd. De Raad van State heeft daarmee niet geoordeeld dat het amendement van Democratisch Zaanstad had moeten worden aangenomen of dat het bouwvlak per definitie moet verdwijnen. Maar de uitspraak laat wel zien dat de door de meerderheid gekozen herstelroute niet heeft volstaan.",
      "Democratisch Zaanstad waarschuwde hier al voor. Het verschil was wezenlijk:",
      "- De meerderheid: het bouwvlak behouden en de motivering aanvullen.",
      "- Democratisch Zaanstad: opnieuw naar de planologische basis kijken en beoordelen of het bouwvlak en de ontwikkeling daadwerkelijk passen binnen de uitgangspunten voor het historische lint.",
      "Democratisch Zaanstad heeft in maart gewaarschuwd dat alleen een betere motivering niet genoeg was. De Raad van State stelt nu vast dat de aanvullende motivering inderdaad onvoldoende is. Voor Democratisch Zaanstad staat daarmee opnieuw vast: regels en uitgangspunten voor de bescherming van het historische lint moeten niet alleen op papier bestaan, maar ook daadwerkelijk worden toegepast.",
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
    _id: "lid-maikel-kat",
    naam: "Maikel Kat",
    slug: "maikel-kat",
    portretfoto: "/images/m-kat.webp",
    functielabels: ["Fractiemedewerker"],
    portefeuille: "Veiligheid, Handhaving, Wonen, Financiën & ICT",
    email: "m.kat@democratischzaanstad.nl",
    woonplaats: "Zaandam",
    quote:
      "Politiek in volledige openheid zonder achterkamertjes — luisteren naar inwoners en zaken snel oplossen.",
    biografie: [
      "Maikel woont in Zaandam met zijn zoon Louis en is een trotse geboren en getogen Zaankanter. Hij heeft elektrotechniek gestudeerd aan de Hogeschool van Amsterdam en werkt als programma- en projectmanager aan verbeter- en verandertrajecten bij grote bedrijven. Maikel is al lange tijd politiek actief en heeft een rijke ervaring opgebouwd. Hij was eerder actief bij de SP-Zaanstreek als actief lid, campagneleider en voorzitter, en diende als raadslid in Zaanstad van 2014 tot 2018. Daarnaast is hij de oprichter van een lokale partij en nu een toegewijd lid van Democratisch Zaanstad.",
      "Democratisch Zaanstad biedt precies wat de inwoners van Zaanstad nodig hebben: politiek in volledige openheid zonder achterkamertjes. Maikel gelooft sterk in echte invloed voor inwoners en zet zich in om hen actief te betrekken door middel van video’s en livestreams. Hij vindt dat een volksvertegenwoordiger moet luisteren naar de mensen en hen helpen. Met een sterke afkeer van onrecht zet Maikel zich in om zaken duidelijk uit te leggen en snel op te lossen.",
    ],
    volgorde: 5,
  },
  {
    _id: "lid-5",
    naam: "Dennis Zuidam",
    slug: "dennis-zuidam",
    portretfoto: "/images/zuidam.webp",
    functielabels: ["Fractiemedewerker", "Bestuur"],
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
    volgorde: 6,
  },
  {
    _id: "lid-6",
    naam: "Stella Schoen",
    slug: "stella-schoen",
    portretfoto: "/images/stella-schoen.webp",
    functielabels: ["Fractiemedewerker", "Bestuur"],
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
    volgorde: 7,
  },
  {
    _id: "lid-ayla-kreekel",
    naam: "Ayla Kreekel",
    slug: "ayla-kreekel",
    portretfoto: "/images/a-kreekel.webp",
    functielabels: ["Fractiemedewerker"],
    portefeuille: "Onderwijs, Jeugd & Jeugdzorg",
    email: "a.kreekel@democratischzaanstad.nl",
    woonplaats: "Krommenie",
    quote:
      "Een gemeente waar jongeren kansen krijgen en waar besluiten worden genomen met gewoon gezond verstand.",
    biografie: [
      "Ayla Kreekel, 35 jaar, docent Nederlands en woonachtig in Krommenie. In mijn werk sta ik dagelijks in contact met jongeren en zie ik van dichtbij wat er speelt binnen het onderwijs en in het leven van jonge mensen.",
      "Vanuit die betrokkenheid zet ik mij in bij Democratisch Zaanstad. Als docent heb ik een sterke affiniteit met jeugdgerelateerde onderwerpen en jeugdzorg in het bijzonder. Democratisch Zaanstad staat voor een eerlijke, transparante en betrokken lokale politiek waarin de belangen van inwoners centraal staan.",
      "Met diezelfde waarden wil ik bijdragen aan een gemeente waar jongeren kansen krijgen, waar er oog is voor wat er speelt in gezinnen en waar besluiten worden genomen met verantwoordelijkheid en gewoon gezond verstand.",
    ],
    volgorde: 8,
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
      "Je kunt ons altijd bereiken via het contactformulier op deze pagina of per e-mail (info@democratischzaanstad.nl). Daarnaast organiseren wij elke maand een laagdrempelig wijkspreekuur en komen onze raadsleden graag even langs om de situatie ter plekke te bekijken.",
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
