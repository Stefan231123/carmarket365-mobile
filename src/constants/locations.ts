// Municipality and city data for supported countries

export interface LocationOption {
  /** What is stored on a listing and sent to the search. Never translate or rename. */
  value: string;
  /** English / Latin name */
  label: string;
  /** Macedonian name */
  mk: string;
  /** Albanian name, when it differs from the Latin one */
  sq?: string;
}

// City of Skopje first (the largest market), then the 80 municipalities
export const MUNICIPALITIES_MK: LocationOption[] = [
  { value: 'City of Skopje', label: 'Skopje', mk: 'Скопје', sq: 'Shkup' },
  { value: 'Aerodrom', label: 'Aerodrom', mk: 'Аеродром' },
  { value: 'Arachinovo', label: 'Arachinovo', mk: 'Арачиново', sq: 'Haraçinë' },
  { value: 'Berovo', label: 'Berovo', mk: 'Берово' },
  { value: 'Bitola', label: 'Bitola', mk: 'Битола', sq: 'Manastir' },
  { value: 'Bogdanci', label: 'Bogdanci', mk: 'Богданци' },
  { value: 'Bogovinje', label: 'Bogovinje', mk: 'Боговиње', sq: 'Bogovinë' },
  { value: 'Bosilovo', label: 'Bosilovo', mk: 'Босилово' },
  { value: 'Brvenica', label: 'Brvenica', mk: 'Брвеница', sq: 'Bërvenicë' },
  { value: 'Butel', label: 'Butel', mk: 'Бутел' },
  { value: 'Valandovo', label: 'Valandovo', mk: 'Валандово' },
  { value: 'Vasilevo', label: 'Vasilevo', mk: 'Василево' },
  { value: 'Veles', label: 'Veles', mk: 'Велес' },
  { value: 'Vevchani', label: 'Vevchani', mk: 'Вевчани', sq: 'Vevçan' },
  { value: 'Vinica', label: 'Vinica', mk: 'Виница' },
  { value: 'Vranestica', label: 'Vranestica', mk: 'Вранештица', sq: 'Vraneshticë' },
  { value: 'Vrapchishte', label: 'Vrapchishte', mk: 'Врапчиште', sq: 'Vrapçisht' },
  { value: 'Gazi Baba', label: 'Gazi Baba', mk: 'Гази Баба', sq: 'Gazi Babë' },
  { value: 'Gevgelija', label: 'Gevgelija', mk: 'Гевгелија' },
  { value: 'Gostivar', label: 'Gostivar', mk: 'Гостивар' },
  { value: 'Gradsko', label: 'Gradsko', mk: 'Градско' },
  { value: 'Debar', label: 'Debar', mk: 'Дебар', sq: 'Dibër' },
  { value: 'Debarca', label: 'Debarca', mk: 'Дебарца' },
  { value: 'Delchevo', label: 'Delchevo', mk: 'Делчево', sq: 'Dellçevë' },
  { value: 'Demir Hisar', label: 'Demir Hisar', mk: 'Демир Хисар' },
  { value: 'Demir Kapija', label: 'Demir Kapija', mk: 'Демир Капија' },
  { value: 'Dojran', label: 'Dojran', mk: 'Дојран' },
  { value: 'Dolneni', label: 'Dolneni', mk: 'Долнени' },
  { value: 'Drugovo', label: 'Drugovo', mk: 'Другово' },
  { value: 'Zhelino', label: 'Zhelino', mk: 'Желино', sq: 'Zhelinë' },
  { value: 'Zajas', label: 'Zajas', mk: 'Зајас' },
  { value: 'Zelenikovo', label: 'Zelenikovo', mk: 'Зелениково' },
  { value: 'Zrnovci', label: 'Zrnovci', mk: 'Зрновци' },
  { value: 'Ilinden', label: 'Ilinden', mk: 'Илинден' },
  { value: 'Jegunovce', label: 'Jegunovce', mk: 'Јегуновце' },
  { value: 'Karbinci', label: 'Karbinci', mk: 'Карбинци' },
  { value: 'Karpos', label: 'Karpos', mk: 'Карпош', sq: 'Karposh' },
  { value: 'Kavadarci', label: 'Kavadarci', mk: 'Кавадарци' },
  { value: 'Kisela Voda', label: 'Kisela Voda', mk: 'Кисела Вода' },
  { value: 'Kichevo', label: 'Kichevo', mk: 'Кичево', sq: 'Kërçovë' },
  { value: 'Konche', label: 'Konche', mk: 'Конче', sq: 'Konçe' },
  { value: 'Kochani', label: 'Kochani', mk: 'Кочани', sq: 'Koçani' },
  { value: 'Kratovo', label: 'Kratovo', mk: 'Кратово' },
  { value: 'Kriva Palanka', label: 'Kriva Palanka', mk: 'Крива Паланка' },
  { value: 'Krivogashtani', label: 'Krivogashtani', mk: 'Кривогаштани' },
  { value: 'Krushevo', label: 'Krushevo', mk: 'Крушево', sq: 'Krushevë' },
  { value: 'Kumanovo', label: 'Kumanovo', mk: 'Куманово', sq: 'Kumanovë' },
  { value: 'Lipkovo', label: 'Lipkovo', mk: 'Липково', sq: 'Likovë' },
  { value: 'Lozovo', label: 'Lozovo', mk: 'Лозово' },
  { value: 'Mavrovo i Rostusha', label: 'Mavrovo i Rostusha', mk: 'Маврово и Ростуша', sq: 'Mavrovë dhe Rostushë' },
  { value: 'Makedonska Kamenica', label: 'Makedonska Kamenica', mk: 'Македонска Каменица' },
  { value: 'Makedonski Brod', label: 'Makedonski Brod', mk: 'Македонски Брод' },
  { value: 'Mogila', label: 'Mogila', mk: 'Могила' },
  { value: 'Negotino', label: 'Negotino', mk: 'Неготино' },
  { value: 'Novaci', label: 'Novaci', mk: 'Новаци' },
  { value: 'Novo Selo', label: 'Novo Selo', mk: 'Ново Село' },
  { value: 'Ohrid', label: 'Ohrid', mk: 'Охрид', sq: 'Ohër' },
  { value: 'Oslomej', label: 'Oslomej', mk: 'Осломеј' },
  { value: 'Pehchevo', label: 'Pehchevo', mk: 'Пехчево', sq: 'Pehçevë' },
  { value: 'Petrovec', label: 'Petrovec', mk: 'Петровец' },
  { value: 'Plasnica', label: 'Plasnica', mk: 'Пласница', sq: 'Pllasnicë' },
  { value: 'Prilep', label: 'Prilep', mk: 'Прилеп' },
  { value: 'Probistip', label: 'Probistip', mk: 'Пробиштип', sq: 'Probishtip' },
  { value: 'Radovish', label: 'Radovish', mk: 'Радовиш' },
  { value: 'Rankovce', label: 'Rankovce', mk: 'Ранковце' },
  { value: 'Resen', label: 'Resen', mk: 'Ресен', sq: 'Resnjë' },
  { value: 'Rosoman', label: 'Rosoman', mk: 'Росоман' },
  { value: 'Saraj', label: 'Saraj', mk: 'Сарај' },
  { value: 'Sveti Nikole', label: 'Sveti Nikole', mk: 'Свети Николе' },
  { value: 'Sopishte', label: 'Sopishte', mk: 'Сопиште' },
  { value: 'Staro Nagorichane', label: 'Staro Nagorichane', mk: 'Старо Нагоричане', sq: 'Nagoriçan i Vjetër' },
  { value: 'Struga', label: 'Struga', mk: 'Струга', sq: 'Strugë' },
  { value: 'Strumica', label: 'Strumica', mk: 'Струмица', sq: 'Strumicë' },
  { value: 'Studenichani', label: 'Studenichani', mk: 'Студеничани', sq: 'Studeniçan' },
  { value: 'Tearce', label: 'Tearce', mk: 'Теарце', sq: 'Tearcë' },
  { value: 'Tetovo', label: 'Tetovo', mk: 'Тетово', sq: 'Tetovë' },
  { value: 'Centar', label: 'Centar', mk: 'Центар', sq: 'Qendër' },
  { value: 'Centar Zhupa', label: 'Centar Zhupa', mk: 'Центар Жупа', sq: 'Qendra Zhupë' },
  { value: 'Chair', label: 'Chair', mk: 'Чаир', sq: 'Çair' },
  { value: 'Chashka', label: 'Chashka', mk: 'Чашка', sq: 'Çashkë' },
  { value: 'Cheshinovo-Obleshevo', label: 'Cheshinovo-Obleshevo', mk: 'Чешиново-Облешево', sq: 'Çeshinovë-Obleshevë' },
  { value: 'Chucher-Sandevo', label: 'Chucher-Sandevo', mk: 'Чучер-Сандево', sq: 'Çuçer-Sandevë' },
  { value: 'Shtip', label: 'Shtip', mk: 'Штип' },
  { value: 'Shuto Orizari', label: 'Shuto Orizari', mk: 'Шуто Оризари' },
];

// Major cities in Albania
export const CITIES_AL: LocationOption[] = [
  { value: 'Tirana', label: 'Tirana', mk: 'Тирана', sq: 'Tiranë' },
  { value: 'Durres', label: 'Durres', mk: 'Драч', sq: 'Durrës' },
  { value: 'Vlore', label: 'Vlore', mk: 'Валона', sq: 'Vlorë' },
  { value: 'Elbasan', label: 'Elbasan', mk: 'Елбасан' },
  { value: 'Shkoder', label: 'Shkoder', mk: 'Скадар', sq: 'Shkodër' },
  { value: 'Fier', label: 'Fier', mk: 'Фиер' },
  { value: 'Korce', label: 'Korce', mk: 'Корча', sq: 'Korçë' },
  { value: 'Berat', label: 'Berat', mk: 'Берат' },
  { value: 'Lushnje', label: 'Lushnje', mk: 'Лушња', sq: 'Lushnjë' },
  { value: 'Pogradec', label: 'Pogradec', mk: 'Поградец' },
  { value: 'Kavaje', label: 'Kavaje', mk: 'Каваја', sq: 'Kavajë' },
  { value: 'Gjirokaster', label: 'Gjirokaster', mk: 'Ѓирокастро', sq: 'Gjirokastër' },
  { value: 'Sarande', label: 'Sarande', mk: 'Саранда', sq: 'Sarandë' },
  { value: 'Kukes', label: 'Kukes', mk: 'Кукс', sq: 'Kukës' },
  { value: 'Lezhe', label: 'Lezhe', mk: 'Љеш', sq: 'Lezhë' },
  { value: 'Peshkopi', label: 'Peshkopi', mk: 'Пешкопија' },
  { value: 'Permet', label: 'Permet', mk: 'Пермет', sq: 'Përmet' },
  { value: 'Burrel', label: 'Burrel', mk: 'Бурел' },
];

// Major cities in Kosovo
export const CITIES_XK: LocationOption[] = [
  { value: 'Prishtina', label: 'Prishtina', mk: 'Приштина', sq: 'Prishtinë' },
  { value: 'Prizren', label: 'Prizren', mk: 'Призрен' },
  { value: 'Ferizaj', label: 'Ferizaj', mk: 'Феризај' },
  { value: 'Peja', label: 'Peja', mk: 'Пеќ', sq: 'Pejë' },
  { value: 'Gjakova', label: 'Gjakova', mk: 'Ѓаковица', sq: 'Gjakovë' },
  { value: 'Gjilan', label: 'Gjilan', mk: 'Гнилане' },
  { value: 'Mitrovica', label: 'Mitrovica', mk: 'Митровица', sq: 'Mitrovicë' },
  { value: 'Podujeva', label: 'Podujeva', mk: 'Подуево', sq: 'Podujevë' },
  { value: 'Vushtrri', label: 'Vushtrri', mk: 'Вучитрн' },
  { value: 'Suhareka', label: 'Suhareka', mk: 'Сува Река', sq: 'Suharekë' },
  { value: 'Rahovec', label: 'Rahovec', mk: 'Ораховац' },
  { value: 'Drenas', label: 'Drenas', mk: 'Глоговац' },
  { value: 'Lipjan', label: 'Lipjan', mk: 'Липљан' },
  { value: 'Kacanik', label: 'Kacanik', mk: 'Качаник', sq: 'Kaçanik' },
  { value: 'Skenderaj', label: 'Skenderaj', mk: 'Србица' },
];

// Get locations for a specific country code
export function getLocationsForCountry(countryCode: string): LocationOption[] {
  switch (countryCode) {
    case 'mk': return MUNICIPALITIES_MK;
    case 'al': return CITIES_AL;
    case 'xk': return CITIES_XK;
    default: return MUNICIPALITIES_MK; // Default to MK
  }
}

const ALL_LOCATIONS = [...MUNICIPALITIES_MK, ...CITIES_AL, ...CITIES_XK];

const nameIn = (loc: LocationOption, language: string): string =>
  (language === 'mk' ? loc.mk : language === 'sq' ? loc.sq : undefined) ?? loc.label;

/** Every spelling a person might type for a location. */
export const locationKeywords = (loc: LocationOption): string[] =>
  [loc.value, loc.label, loc.mk, loc.sq].filter((name): name is string => !!name);

/** A stored location in the reader's language; free text we don't know is returned unchanged. */
export function getLocationName(value: string | null | undefined, language: string): string {
  if (!value) return '';
  const loc = ALL_LOCATIONS.find((l) => l.value === value);
  return loc ? nameIn(loc, language) : value;
}

/**
 * Turn what someone typed ("Скопје", "shkup", "Tetov") into the stored spelling,
 * so searching works in any language. Unknown text is returned unchanged.
 */
export function resolveLocation(text: string): string {
  const typed = text.trim().toLowerCase();
  if (typed.length < 2) return text;
  const find = (test: (name: string) => boolean) =>
    ALL_LOCATIONS.find((l) => locationKeywords(l).some((name) => test(name.toLowerCase())));
  return (find((n) => n === typed) ?? find((n) => n.startsWith(typed)))?.value ?? text;
}
