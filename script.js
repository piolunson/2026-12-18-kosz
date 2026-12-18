"use strict";

const DESTINATIONS = [
  { id: "kaucja", label: "Kaucja", where: "Oddaj w sklepie", detail: "Butelkomat albo kasa. Nie zgniataj." },
  { id: "papier", label: "Papier", where: "Niebieski pojemnik", detail: "Czysty i suchy papier." },
  { id: "szklo", label: "Szkło", where: "Zielony pojemnik", detail: "Tylko szklane opakowania." },
  { id: "tworzywa", label: "Metale i tworzywa", where: "Żółty pojemnik", detail: "Opróżnione opakowanie." },
  { id: "bio", label: "Bio", where: "Brązowy pojemnik", detail: "Resztki kuchenne i drobna zieleń." },
  { id: "zmieszane", label: "Zmieszane", where: "Czarny pojemnik", detail: "To, czego nie da się posegregować." },
  { id: "baterie", label: "Baterie", where: "Pojemnik w sklepie", detail: "Nie wrzucaj do odpadów z domu." },
  { id: "apteka", label: "Apteka", where: "Pojemnik na leki", detail: "Przeterminowane leki i ostre odpady." },
  { id: "elektro", label: "Elektroodpady", where: "Sklep RTV albo PSZOK", detail: "Sprzęt, kable, LED i świetlówki." },
  { id: "pszok", label: "PSZOK", where: "Punkt selektywnej zbiórki", detail: "Chemia, gabaryty, gruz, opony, olej." },
  { id: "tekstylia", label: "Tekstylia", where: "Kontener na odzież", detail: "Czyste i nadal do noszenia." },
  { id: "zalezy", label: "Zależy", where: "Nie jeden pojemnik", detail: "Decyduje stan albo regulamin gminy." }
];

const DEST_BY_ID = Object.fromEntries(DESTINATIONS.map((dest) => [dest.id, dest]));
const POINT = new Set(["baterie", "apteka", "elektro", "pszok", "tekstylia"]);
const HAZARD = new Set(["baterie", "apteka", "elektro", "pszok"]);
const DEST_ALIASES = {
  szklo: "szklo",
  szkla: "szklo",
  szklane: "szklo",
  szklany: "szklo",
  papier: "papier",
  papieru: "papier",
  bio: "bio",
  plastik: "tworzywa",
  plastiku: "tworzywa",
  tworzywa: "tworzywa",
  tworzywo: "tworzywa",
  metal: "tworzywa",
  metale: "tworzywa",
  zmieszane: "zmieszane",
  kaucja: "kaucja",
  kaucji: "kaucja",
  butelkomat: "kaucja",
  elektro: "elektro",
  elektroodpady: "elektro",
  pszok: "pszok",
  bateria: "baterie",
  baterie: "baterie",
  lek: "apteka",
  leki: "apteka",
  apteka: "apteka",
  odziez: "tekstylia",
  tekstylia: "tekstylia"
};

const TAGS = {
  "pet-napoj": "woda cola sok butelka plastikowa plastik",
  "puszka-napoj": "piwo energetyk cola aluminium napoj",
  "butelka-zwrotna": "piwo zwrotna kaucja",
  sloik: "ogorki dzem sloiczek",
  "butelka-wino": "wino wina wodka oliwa alkohol",
  perfumy: "perfum atomizer",
  gazeta: "zeszyt ulotka kartka katalog makulatura",
  karton: "pudelko tektura pudlo",
  tuba: "rolka",
  wytlaczanka: "jajka",
  torba: "papierowa",
  "karton-mleko": "tetrapak sok mleko kartonik",
  "puszka-konserwa": "konserwa kukurydza pomidory pasztet",
  "kubek-jogurt": "jogurt smietana serek",
  "butelka-chemia": "szampon plyn mydlo detergent",
  "butelka-mleko": "mleko kefir",
  folia: "aluminium alufolia sreberko",
  reklamowka: "foliowka siatka woreczek torebka",
  "folia-spozywcza": "stretch",
  nakretka: "zakretka kapsel",
  tacka: "styropian",
  chipsy: "chips krakersy slodycze",
  "wytlaczanka-plastik": "jajka",
  "folia-babel": "babelkowa",
  "aerozol-pusty": "oproziona",
  slomka: "rurka",
  obierki: "banan ziemniak skorka ogryzek",
  resztki: "chleb obiad mieso kosci jedzenie pieczywo",
  skorupki: "jajko jajka",
  fusy: "kawa filtr",
  herbata: "ekspresowa",
  kwiaty: "bukiet kwiat",
  trawa: "liscie",
  korek: "naturalny",
  drewno: "patyk deska",
  paragon: "fiskalny termiczny",
  recznik: "chusteczka toaletowy",
  pieczenie: "sniadaniowy",
  zdjecie: "fotografia odbitka",
  pielucha: "pampers pamper podpaska tampon",
  chusteczki: "nawilzane",
  patyczki: "uszu",
  maseczka: "rekawiczki lateks",
  porcelana: "talerz kubek ceramika doniczka",
  szklanka: "kieliszek wazon",
  lustro: "lusterko",
  zaroodporne: "pyrex",
  gabka: "zmywak",
  odkurzacz: "kurz",
  popiol: "kominek grill",
  odchody: "kuweta pies",
  zwirek: "kot",
  guma: "gumka zucia",
  niedopalek: "pet papieros",
  dlugopis: "pen",
  plyta: "cd dvd",
  tasma: "scotch klejaca",
  szczoteczka: "maszynka zyletka",
  "ubranie-zle": "szmata lach",
  kapsulka: "nespresso kawa",
  blister: "tabletki",
  sztucce: "widelce plastikowe",
  "herbata-nylon": "piramidka",
  wata: "platki waciki",
  baterie: "bateria paluszek aaa cr2032",
  akumulator: "samochodowy",
  lek: "lekarstwo tabletki syrop",
  igly: "igla strzykawka",
  termometr: "rtec",
  "termometr-elektr": "cyfrowy",
  led: "zarowka",
  swietlowka: "jarzeniowka",
  telefon: "kabel ladowarka sluchawki laptop komputer",
  agd: "czajnik lodowka pralka toster suszarka telewizor monitor",
  farba: "rozpuszczalnik rozcienczalnik",
  lakier: "zmywacz hybryda",
  olej: "frytura tluszcz jadalny",
  "olej-silnik": "samochodowy filtr",
  opona: "opony",
  meble: "materac sofa szafa dywan gabaryty",
  gruz: "ziemia",
  galaz: "choinka konary",
  "styropian-bud": "elewacja",
  toner: "tusz kartridz drukarka",
  aerozol: "pianka montazowa spray dezodorant",
  szyba: "okno",
  "drewno-mal": "meblowa wiorowa",
  ubranie: "ubrania koszula spodnie odziez",
  posciel: "koldra przescieradlo recznik",
  worek: "smieci foliowy"
};
const STORAGE_KEY = "kosz-recent-v1";
const STOP = new Set(["po", "do", "na", "od", "za", "ze", "we", "ku", "lub", "albo", "czy", "nie", "to", "oraz", "jak", "dla", "bez", "przy", "jest", "tej", "ten", "tym"]);
const GUIDE = [
  ["kaucja", "Butelka PET, puszka po piwie, butelka zwrotna"],
  ["papier", "Gazeta, karton, tuba po papierze"],
  ["szklo", "Słoik, butelka po winie, pusta butelka po oliwie"],
  ["tworzywa", "Karton po mleku, konserwa, opakowanie po chemii"],
  ["bio", "Obierki, fusy, skorupki jaj"],
  ["zmieszane", "Paragon, pielucha, szklanka, porcelana"]
];

const RAW_ITEMS = `
pet-napoj | Butelka PET po napoju | kaucja | Jeśli jest znak kaucji, oddaj niezgniecioną w butelkomacie albo przy kasie. Kaucja 50 gr, bez paragonu. Butelka po mleku i po chemii znaku nie ma.
puszka-napoj | Puszka po napoju | kaucja | Puszka do 1 l ze znakiem kaucji: nie zgniataj i oddaj w sklepie. Kaucja 50 gr. Puszka po konserwie to nie to samo.
butelka-zwrotna | Butelka szklana wielorazowa | kaucja | Butelka zwrotna po piwie lub napoju ze znakiem kaucji wraca do sklepu. Kaucja 1 zł. Nie tłucz jej.
sloik | Słoik szklany | szklo | Opróżnij i zdejmij nakrętkę. Etykieta może zostać. Nakrętka idzie do żółtego pojemnika.
butelka-wino | Butelka szklana jednorazowa | szklo | Wino, wódka, oliwa i sos bez znaku kaucji wrzucasz do zielonego. Korek naturalny do bio, plastikowy do żółtego.
perfumy | Pusta butelka po perfumach | szklo | Szklaną buteleczkę do zielonego. Plastikowy atomizer, jeśli go oddzielisz, do żółtego.
gazeta | Gazeta i makulatura | papier | Gazeta, zeszyt, kartka, katalog i ulotka, byle suche i bez folii.
karton | Karton i tektura | papier | Pudełko i tektura falista. Złóż je, wyjmij folię oraz styropian.
tuba | Tuba po papierze | papier | Rolka po papierze toaletowym i po ręcznikach. Sam zużyty papier do zmieszanych.
wytlaczanka | Wytłaczanka papierowa | papier | Papierowe pudełko po jajkach. Plastikowa wytłaczanka idzie do żółtego.
ksiazka | Książka | papier | Kartki do niebieskiego. Twardą okładkę z tworzywa, jeśli nie jest papierem, do zmieszanych.
torba-papier | Torba papierowa | papier | Czysta, bez foliowej wkładki i bez tłustych plam.
koperta | Koperta | papier | Foliowe okienko wyrwij do żółtego, resztę wrzuć do papieru.
pizza | Karton po pizzy | papier | Suchy i bez tłuszczu może iść do papieru. Mokry i przetłuszczony do zmieszanych.
serwetka | Czysta serwetka papierowa | papier | Tylko sucha i czysta. Serwetka po jedzeniu idzie do zmieszanych.
karton-mleko | Karton po mleku lub soku | tworzywa | Opakowanie wielomateriałowe wrzuć do żółtego. Opróżnij je i zgnieć.
puszka-konserwa | Puszka po konserwie | tworzywa | Wypłucz puszkę po kukurydzy, pomidorach albo paście. To nie jest puszka kaucyjna.
kubek-jogurt | Kubek po jogurcie | tworzywa | Opróżnij kubek po jogurcie, śmietanie albo serku. Wieczko też do żółtego.
butelka-chemia | Butelka po chemii gospodarczej | tworzywa | Opróżniona butelka po płynie, szamponie albo mydle. Zakrętka może zostać.
butelka-mleko | Butelka po mleku | tworzywa | Napoje mleczne są poza kaucją. Opróżnij plastik i wrzuć do żółtego.
folia | Folia aluminiowa | tworzywa | Czystą zwiń w kulkę i wrzuć do żółtego. Tłustą, z resztkami jedzenia, do zmieszanych.
reklamowka | Reklamówka i woreczek | tworzywa | Czysta torebka foliowa, siatka na owoce i woreczek śniadaniowy.
folia-spozywcza | Folia spożywcza | tworzywa | Czysta folia stretch do żółtego.
nakretka | Nakrętka i kapsel | tworzywa | Plastikowa nakrętka, metalowa zakrętka od słoika i kapsel od butelki. Nie wrzucaj ich do szkła.
tacka | Tacka styropianowa | tworzywa | Czysty styropian opakowaniowy do żółtego. Tackę po mięsie z sosem do zmieszanych. Styropian z budowy do PSZOK.
chipsy | Opakowanie po chipsach | tworzywa | Pusta torebka po chipsach, słodyczach i kawie rozpuszczalnej do żółtego.
wytlaczanka-plastik | Wytłaczanka plastikowa | tworzywa | Plastik po jajkach, owocach i ciastkach, jeśli jest czysty.
folia-babel | Folia bąbelkowa | tworzywa | Czysta folia opakowaniowa do żółtego.
aerozol-pusty | Pusta puszka aerozolu | tworzywa | Tylko całkowicie opróżniona. Niedopryskany spray, lakier i pianka montażowa idą do PSZOK.
slomka | Słomka plastikowa | tworzywa | Czysta i sucha może iść do żółtego.
obierki | Obierki owoców i warzyw | bio | Skórki, ogryzki i nać, bez torebek i gumek.
resztki | Resztki jedzenia | bio | Pieczywo, obiad i nabiał. Mięso oraz kości przyjmuje większość gmin, ale sprawdź regulamin.
skorupki | Skorupki jaj | bio | Skorupki są odpadem kuchennym.
fusy | Fusy z kawy | bio | Razem z papierowym filtrem. Kapsułka z fusami to już zmieszane.
herbata | Papierowa torebka herbaty | bio | Papierowa torebka tak. Zszywkę i sznurek lepiej wyjąć. Nylonowa piramidka do zmieszanych.
kwiaty | Zwiędłe kwiaty | bio | Bukiet bez wstążki, folii i gąbki florystycznej.
trawa | Trawa, liście i cienkie gałązki | bio | Drobny odpad zielony. Grube konary, ziemia i duża choinka do PSZOK.
korek | Korek naturalny | bio | Naturalny korek od wina do bio. Plastikowy korek do żółtego.
drewno | Czyste drewno | bio | Małe, niemalowane, bez gwoździ i lakieru. Płyta meblowa oraz drewno malowane do PSZOK.
paragon | Paragon | zmieszane | Papier termiczny nie nadaje się do niebieskiego pojemnika.
recznik | Ręcznik papierowy i chusteczka | zmieszane | Zużyty ręcznik, chusteczka i papier toaletowy. Tuba po rolce zostaje przy papierze.
pieczenie | Papier do pieczenia | zmieszane | Papier silikonowany i woskowany nie jest surowcem na papier.
zdjecie | Zdjęcie | zmieszane | Papier fotograficzny idzie do zmieszanych.
tapeta | Tapeta | zmieszane | Tapeta z klejem i tworzywem nie należy do papieru.
pielucha | Pielucha i podpaska | zmieszane | Pieluchy, podpaski, tampony i wkładki zawsze do zmieszanych.
chusteczki | Chusteczki nawilżane | zmieszane | Nie rozkładają się w bio i nie są papierem.
patyczki | Patyczki higieniczne | zmieszane | Patyczki do uszu i wata z kosmetykami.
maseczka | Maseczka i rękawiczki | zmieszane | Jednorazowa maseczka oraz rękawiczki lateksowe i nitrylowe.
porcelana | Porcelana i ceramika | zmieszane | Talerz, kubek i doniczka ceramiczna. To nie jest szkło opakowaniowe.
szklanka | Szklanka i kieliszek | zmieszane | Szkło stołowe ma inny skład niż słoik. Zielony pojemnik jest na opakowania.
lustro | Lustro | zmieszane | Małe lustro do zmieszanych. Dużą taflę oddaj w PSZOK.
zaroodporne | Szkło żaroodporne | zmieszane | Naczynie do piekarnika nie należy do zielonego pojemnika.
zarowka | Żarówka tradycyjna | zmieszane | Zwykła żarówka wolframowa. LED i świetlówki to elektroodpady.
gabka | Gąbka i zmywak | zmieszane | Zużyta gąbka do naczyń.
odkurzacz | Kurz i worek od odkurzacza | zmieszane | Zawartość odkurzacza, także z papierowym workiem.
popiol | Popiół | zmieszane | Tylko zimny, w worku. Nie wrzucaj go do bio.
odchody | Odchody zwierząt | zmieszane | Razem z workiem. Nie do bio.
zwirek | Żwirek bentonitowy | zmieszane | Mineralny żwirek dla kota. Roślinny czasem przyjmuje bio, jeśli pozwala na to gmina.
guma | Guma do żucia | zmieszane | Guma do żucia i guma recepturka.
niedopalek | Niedopałek papierosa | zmieszane | Zgaś. Potoczny „pet” nie jest butelką PET i nie ląduje w papierze.
zabawka | Zepsuta zabawka | zmieszane | Mała zabawka z mieszanych tworzyw. Elektroniczna do elektroodpadów.
dlugopis | Długopis | zmieszane | Mieszane tworzywo i metal, których sortownia nie rozdzieli.
plyta | Płyta CD i DVD | zmieszane | Płyty i kasety nie są opakowaniem z tworzywa.
tasma | Taśma klejąca | zmieszane | Taśma, plastry i rzep.
szczoteczka | Szczoteczka do zębów | zmieszane | Szczoteczka i maszynka do golenia. Ostrza owiń.
ubranie-zle | Ubranie zniszczone | zmieszane | Brudne, mokre albo dziurawe nie nadaje się do kontenera z odzieżą.
buty-zle | Buty zniszczone | zmieszane | Para nienadająca się do noszenia.
kapsulka | Kapsułka od kawy | zmieszane | Mała kapsułka z fusami. Fusy możesz wysypać do bio, jeśli da się je oddzielić.
blister | Blister po lekach | zmieszane | Połączone tworzywo i aluminium. Same przeterminowane tabletki oddaj w aptece.
sztucce | Sztućce jednorazowe | zmieszane | Brudne sztućce i mieszane tworzywa po jedzeniu.
herbata-nylon | Nylonowa piramidka herbaty | zmieszane | Siateczka z tworzywa nie jest bio. Same fusy tak.
wata | Wata i płatki kosmetyczne | zmieszane | Zużyta wata, płatki i waciki.
baterie | Baterie i akumulatorki | baterie | Paluszki, małe pastylki i baterie guzikowe do pojemnika w sklepie. Nigdy do zmieszanych.
akumulator | Akumulator samochodowy | pszok | Oddaj w PSZOK albo w warsztacie. Nie wrzucaj go do pudełka na paluszki.
powerbank | Powerbank | elektro | Sprzęt z ogniwem to elektroodpad, nie zwykła bateria.
lek | Lek przeterminowany | apteka | Tabletki, syropy i maści. Kartonik możesz dać do papieru, pusty blister do zmieszanych.
igly | Igły i strzykawki | apteka | W sztywnym, zamkniętym pojemniku. Nie wrzucaj luzem do worka.
termometr | Termometr rtęciowy | pszok | Odpad niebezpieczny. Nie tłucz go i nie oddawaj razem z bateriami.
termometr-elektr | Termometr elektroniczny | elektro | Wyjmij baterię do pojemnika w sklepie, resztę oddaj jako elektroodpad.
led | Żarówka LED | elektro | Punkt elektroodpadów w sklepie albo PSZOK.
swietlowka | Świetlówka | elektro | Zawiera rtęć. Nie tłucz. Przyjmuje sklep RTV albo PSZOK.
telefon | Telefon, kabel i ładowarka | elektro | Telefon, słuchawki, kabel, ładowarka i drobna elektronika.
agd | Sprzęt AGD | elektro | Czajnik, toster, suszarka i drobne AGD. Lodówkę oraz pralkę odbiera PSZOK albo sklep przy zakupie nowej.
farba | Farba, lakier i rozpuszczalnik | pszok | Chemia oraz opakowania z resztką. Nie wylewaj do zlewu ani do zmieszanych.
lakier | Lakier do paznokci | pszok | Lakier, zmywacz i inne kosmetyki z rozpuszczalnikiem.
olej | Olej spożywczy | pszok | Zużyty olej z patelni albo frytury wlej do zakręconej butelki i oddaj w PSZOK. Nie wylewaj go do zlewu i nie mieszaj z bio.
olej-silnik | Olej silnikowy | pszok | Odpad niebezpieczny, także filtr oleju. Warsztat albo PSZOK.
opona | Opona | pszok | Zużyte opony przyjmuje PSZOK, często także warsztat.
meble | Meble i materac | pszok | Gabaryty: sofa, szafa, materac, dywan. Gmina miewa osobny odbiór.
gruz | Gruz i ziemia | pszok | Gruz, glina i ziemia z doniczki. Ziemia nie jest bio.
galaz | Grube gałęzie i choinka | pszok | Konary oraz duża choinka do punktu zieleni albo PSZOK, nie do worka bio.
styropian-bud | Styropian budowlany | pszok | Płyty ocieplenia. Tacka po jedzeniu to inny wpis.
toner | Toner i kartridż | pszok | Tusz do drukarki w PSZOK albo w zbiórce producenta.
aerozol | Aerozol z zawartością | pszok | Niedopryskany lakier, dezodorant, gaz albo pianka montażowa. Całkowicie pustą puszkę wrzuć do żółtego.
szyba | Szyba okienna | pszok | Szkło budowlane nie należy do zielonego pojemnika.
drewno-mal | Drewno malowane | pszok | Lakier, farba i płyta meblowa. Czysty patyk może iść do bio.
ubranie | Ubranie w dobrym stanie | tekstylia | Czyste, suche i nadal do noszenia. Kontener na odzież, nie worek ze śmieciami.
buty | Buty nadające się do noszenia | tekstylia | Czysta para. Zniszczone buty do zmieszanych.
posciel | Pościel i ręcznik | tekstylia | Czyste tekstylia domowe. Brudne, mokre i zniszczone do zmieszanych.
worek | Worek na śmieci | zalezy | Surowce lepiej wysypać luzem albo włożyć w przezroczysty worek. Czarny worek zostaw na zmieszane, bo sortownia może go nie otworzyć.
`;

function fold(value) {
  return String(value)
    .toLowerCase()
    .replace(/ł/g, "l")
    .normalize("NFD")
    .replace(/\p{M}+/gu, "");
}

function words(value) {
  return fold(value).split(/[^a-z0-9]+/).filter(Boolean);
}

function wordHit(token, word) {
  if (word === token) return 3;
  if (token.length >= 3 && word.startsWith(token)) return 2;
  if (word.length >= 3 && token.startsWith(word) && token.length - word.length <= 2) return 2;
  if (token.length >= 4 && word.length >= 4) {
    const n = Math.min(4, token.length - 1, word.length - 1);
    if (n >= 3 && token.slice(0, n) === word.slice(0, n)) return 1;
  }
  return 0;
}

function fieldHit(token, field) {
  let best = 0;
  for (const word of words(field)) {
    const hit = wordHit(token, word);
    if (hit > best) best = hit;
  }
  return best;
}

function itemHit(token, item) {
  const nameScore = fieldHit(token, item.name);
  let tagScore = 0;
  for (const tag of item.tags) {
    const hit = fieldHit(token, tag);
    if (hit > tagScore) tagScore = hit;
  }
  const score = Math.max(nameScore, tagScore);
  if (!score) return null;
  return { score: score, where: nameScore >= tagScore && nameScore > 0 ? "name" : "tag" };
}

function tokensOf(query) {
  return words(query).filter((token) => token.length >= 2 && !STOP.has(token));
}

function passesFilter(item, filter) {
  if (!filter || filter === "all") return true;
  if (filter === "punkt") return POINT.has(item.dest);
  return item.dest === filter;
}

function parseItems(raw) {
  const items = [];
  const seen = new Set();
  raw.split("\n").forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const parts = trimmed.split("|").map((part) => part.trim());
    if (parts.length !== 4) {
      throw new Error("Zła linia spisu " + (index + 1));
    }
    const id = parts[0];
    const name = parts[1];
    const dest = parts[2];
    const note = parts[3];
    if (!DEST_BY_ID[dest]) throw new Error("Zły pojemnik: " + dest);
    if (!id || !name || !note) throw new Error("Pusty wpis: " + id);
    if (seen.has(id)) throw new Error("Powtórzony wpis: " + id);
    seen.add(id);
    items.push({ id: id, name: name, dest: dest, note: note, tags: [] });
  });
  return items;
}

function searchItems(items, query, filter) {
  const tokens = tokensOf(query);
  const pool = items.filter((item) => passesFilter(item, filter));
  if (!tokens.length) {
    return pool.slice().sort((a, b) => a.name.localeCompare(b.name, "pl"));
  }
  const ranked = [];
  pool.forEach((item, index) => {
    let score = 0;
    let nameHits = 0;
    for (let i = 0; i < tokens.length; i += 1) {
      const hit = itemHit(tokens[i], item);
      if (!hit) return;
      score += hit.score;
      if (hit.where === "name") nameHits += 1;
    }
    const foldedName = fold(item.name);
    const foldedQuery = fold(query).trim();
    if (foldedName === foldedQuery) score += 50;
    else if (foldedQuery.length >= 3 && foldedName.startsWith(foldedQuery)) score += 15;
    tokens.forEach((token) => {
      if (DEST_ALIASES[token] === item.dest) score += 25;
    });
    score += nameHits;
    ranked.push({ item: item, score: score, index: index });
  });
  ranked.sort((a, b) => b.score - a.score || a.index - b.index);
  return ranked.map((entry) => entry.item);
}

const ITEMS = parseItems(RAW_ITEMS);
ITEMS.forEach((item) => {
  item.tags = TAGS[item.id] ? TAGS[item.id].split(" ") : [];
});

function loadRecent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((entry) => typeof entry === "string" && entry.trim()).slice(0, 6);
  } catch (error) {
    return [];
  }
}

function saveRecent(query) {
  const clean = String(query || "").trim();
  if (clean.length < 3 || !tokensOf(clean).length) return;
  if (!searchItems(ITEMS, clean, "all").length) return;
  const next = [clean].concat(loadRecent().filter((entry) => fold(entry) !== fold(clean))).slice(0, 6);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch (error) {
    return;
  }
  renderRecent();
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function kicker(dest, className) {
  const row = el("p", "kicker");
  const dot = el("span", "dot");
  dot.setAttribute("aria-hidden", "true");
  row.append(dot, document.createTextNode(dest.label));
  if (className) row.className = className;
  return row;
}

function renderGuide() {
  const wrap = el("div", "guide");
  GUIDE.forEach((entry) => {
    const dest = DEST_BY_ID[entry[0]];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "guide-card dest-" + dest.id;
    button.append(kicker(dest), el("p", "answer", dest.where), el("p", "examples", entry[1]));
    button.addEventListener("click", () => setFilter(dest.id));
    wrap.append(button);
  });
  const point = document.createElement("button");
  point.type = "button";
  point.className = "guide-card dest-punkt";
  const fake = { label: "Punkt zbiórki", where: "Sklep, apteka albo PSZOK" };
  point.append(kicker(fake), el("p", "answer", fake.where), el("p", "examples", "Baterie, leki, telefon, farba, opony"));
  point.addEventListener("click", () => setFilter("punkt"));
  wrap.append(point);
  return wrap;
}

function renderResults(items) {
  if (!items.length) {
    const scoped = state.filter !== "all";
    const message = scoped
      ? "W tym pojemniku nie ma takiej rzeczy. Wybierz Wszystkie albo wpisz inną nazwę."
      : "Nie ma tego w spisie. Baterii, leków, chemii i elektroniki nie wrzucaj do domowego kosza. W razie wątpliwości oddaj rzecz w PSZOK.";
    return el("p", "empty", message);
  }
  const list = el("ul", "results");
  items.forEach((item) => {
    const dest = DEST_BY_ID[item.dest];
    const article = el("article", "card dest-" + item.dest + (HAZARD.has(item.dest) ? " is-special" : ""));
    article.append(kicker(dest), el("p", "answer", dest.where), el("h2", "", item.name), el("p", "note", item.note));
    const li = document.createElement("li");
    li.append(article);
    list.append(li);
  });
  return list;
}

function statusText(shown, total, browsing) {
  if (!total) return "Brak podpowiedzi.";
  if (browsing && state.filter === "all") return "Wybierz pojemnik albo wpisz rzecz.";
  const noun = total === 1 ? "podpowiedź" : "podpowiedzi";
  if (shown < total) return "Pierwsze " + shown + " z " + total + " " + noun + ".";
  return total + " " + noun + ".";
}

function render() {
  const query = state.query.trim();
  const browsing = tokensOf(query).length === 0;
  const status = document.getElementById("status");
  const view = document.getElementById("view");
  if (browsing && state.filter === "all") {
    status.textContent = "Wybierz pojemnik albo wpisz rzecz.";
    view.replaceChildren(renderGuide());
    return;
  }
  const found = searchItems(ITEMS, query, state.filter);
  const shown = found.slice(0, 30);
  status.textContent = statusText(shown.length, found.length, browsing);
  view.replaceChildren(renderResults(shown));
}

function renderRecent() {
  const section = document.getElementById("recent");
  const list = document.getElementById("recent-list");
  const items = loadRecent();
  list.replaceChildren();
  if (!items.length) {
    section.hidden = true;
    return;
  }
  section.hidden = false;
  items.forEach((query) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = query;
    button.addEventListener("click", () => {
      const input = document.getElementById("q");
      input.value = query;
      state.query = query;
      document.getElementById("clear").hidden = false;
      setFilter("all");
      input.focus();
    });
    list.append(button);
  });
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  render();
}

const state = { query: "", filter: "all" };

function boot() {
  const form = document.getElementById("search-form");
  const input = document.getElementById("q");
  const clear = document.getElementById("clear");
  let timer = 0;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.clearTimeout(timer);
    saveRecent(state.query);
  });

  input.addEventListener("input", () => {
    state.query = input.value;
    clear.hidden = !input.value;
    const tokens = tokensOf(state.query);
    const outsideCurrentBin = tokens.length && state.filter !== "all"
      && !searchItems(ITEMS, state.query, state.filter).length
      && searchItems(ITEMS, state.query, "all").length;
    if (outsideCurrentBin) setFilter("all");
    else render();
    window.clearTimeout(timer);
    timer = window.setTimeout(() => saveRecent(state.query), 700);
  });

  clear.addEventListener("click", () => {
    input.value = "";
    state.query = "";
    clear.hidden = true;
    render();
    input.focus();
  });

  document.querySelector("[aria-label='Pojemniki']").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    setFilter(button.dataset.filter);
  });

  document.addEventListener("keydown", (event) => {
    const tag = document.activeElement ? document.activeElement.tagName : "";
    if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
      event.preventDefault();
      input.focus();
      input.select();
    }
    if (event.key === "Escape" && document.activeElement === input) {
      input.value = "";
      state.query = "";
      clear.hidden = true;
      render();
    }
  });

  renderRecent();
  render();
}

if (typeof document === "undefined") {
  globalThis.KoszApp = {
    fold: fold,
    searchItems: searchItems,
    parseItems: parseItems,
    tokensOf: tokensOf,
    ITEMS: ITEMS,
    DESTINATIONS: DESTINATIONS
  };
} else {
  boot();
}
