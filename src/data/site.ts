// Content for the Nigeria national portal redesign.
// Sourced from nigeria.gov.ng and public reference material. Figures marked
// "est." are estimates and should be checked against official releases
// (National Bureau of Statistics, NPC, CBN) before launch.

export const img = (name: string) => `/images/${name}`;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = { label: string; href?: string; match: string; children?: NavLink[] };

export const NAV: NavItem[] = [
  { label: "Home", href: "/", match: "/" },
  {
    label: "About Nigeria",
    match: "/about",
    children: [
      { label: "Overview", href: "/about", description: "Geography, history and national symbols" },
      { label: "People & Culture", href: "/about/culture", description: "Ethnic groups, festivals, arts and sport" },
    ],
  },
  {
    label: "Government",
    match: "/government",
    children: [
      { label: "How government works", href: "/government", description: "The three arms of government at a glance" },
      { label: "The Executive", href: "/government/executive", description: "The President, Vice President and Federal Executive Council" },
      { label: "The National Assembly", href: "/government/national-assembly", description: "The Senate and the House of Representatives" },
      { label: "The Judiciary", href: "/government/judiciary", description: "The courts and the National Judicial Council" },
      { label: "Defence & Security", href: "/government/defence", description: "The Armed Forces and how Nigeria is kept secure" },
      { label: "Agencies", href: "/government/agencies", description: "Directory of federal agencies and parastatals" },
    ],
  },
  { label: "States", href: "/states", match: "/states" },
  { label: "Visit Nigeria", href: "/visit", match: "/visit" },
  { label: "Invest", href: "/invest", match: "/invest" },
  { label: "Services", href: "/services", match: "/services" },
];

/* ------------------------------------------------------------------ */
/* Key facts                                                           */
/* ------------------------------------------------------------------ */

export const STATS = [
  { value: 230, suffix: "M+", label: "People in Africa's most populous nation", note: "2025 est." },
  { value: 36, suffix: "", label: "States, plus the Federal Capital Territory" },
  { value: 250, suffix: "+", label: "Ethnic groups, one nation" },
  { value: 923768, suffix: " km²", label: "Total area, from the Sahel to the Atlantic" },
];

export const QUICK_FACTS: { label: string; value: string }[] = [
  { label: "Capital", value: "Abuja" },
  { label: "Largest city", value: "Lagos" },
  { label: "Independence", value: "1 October 1960" },
  { label: "Republic", value: "1 October 1963" },
  { label: "Official language", value: "English" },
  { label: "Major languages", value: "Hausa, Yoruba, Igbo + 500 more" },
  { label: "Currency", value: "Naira (₦, NGN)" },
  { label: "Time zone", value: "WAT (UTC+1)" },
  { label: "Calling code", value: "+234" },
  { label: "Internet domain", value: ".ng" },
  { label: "Local governments", value: "774" },
  { label: "Coastline", value: "853 km" },
];

export const SYMBOLS = [
  { title: "National Motto", body: "Unity and Faith, Peace and Progress." },
  { title: "National Anthem", body: "“Nigeria, We Hail Thee”, the original 1960 anthem, re-adopted in 2024." },
  { title: "The Flag", body: "Green–white–green vertical bands, designed by Taiwo Akinkunmi in 1959. Green for the land, white for peace." },
  { title: "Coat of Arms", body: "A black shield with a silver ‘Y’ for the Niger and Benue rivers, held by two horses beneath a red eagle." },
];

export const GEOGRAPHY = [
  { label: "Location", value: "Gulf of Guinea, West Africa, between 4° and 14° N, 3° and 15° E" },
  { label: "Borders", value: "Benin (west), Niger (north), Chad (north-east), Cameroon (east)" },
  { label: "Major rivers", value: "The Niger and the Benue, meeting at Lokoja" },
  { label: "Highest point", value: "Chappal Waddi, 2,419 m (Taraba)" },
  { label: "Climate", value: "Tropical, with over 3,000 mm of rain a year in the south-east, under 500 mm in the far north" },
  { label: "Vegetation", value: "Mangrove and rainforest in the south, Guinea, Sudan and Sahel savanna to the north" },
];

export const TIMELINE = [
  { year: "c. 1500 BC", title: "Nok civilisation", body: "Terracotta sculptures of the Nok culture, some of the oldest figurative art in sub-Saharan Africa." },
  { year: "1000–1800", title: "Kingdoms and empires", body: "The Kanem-Bornu Empire, the Hausa city-states, the Oyo Empire, the Kingdom of Benin and the Igbo-Ukwu culture flourish." },
  { year: "1914", title: "Amalgamation", body: "The Northern and Southern Protectorates are joined to form Nigeria." },
  { year: "1960", title: "Independence", body: "Nigeria becomes a sovereign nation on 1 October 1960." },
  { year: "1963", title: "Republic", body: "Nigeria becomes a federal republic, with Dr Nnamdi Azikiwe as its first President." },
  { year: "1991", title: "A new capital", body: "The seat of government moves from Lagos to Abuja, at the centre of the country." },
  { year: "1999", title: "The Fourth Republic", body: "Civilian rule returns on 29 May 1999 under a new constitution. Democracy Day is now marked on 12 June." },
  { year: "2023", title: "Renewed Hope", body: "President Bola Ahmed Tinubu is sworn in on 29 May 2023." },
];

/* ------------------------------------------------------------------ */
/* Leadership                                                          */
/* ------------------------------------------------------------------ */

// Official portraits, from the institution each leader heads.
export const LEADERS = [
  { name: "Bola Ahmed Tinubu", role: "President, Commander-in-Chief of the Armed Forces", photo: img("president-official.jpg"), href: "https://statehouse.gov.ng/", source: "State House" },
  { name: "Kashim Shettima", role: "Vice President", photo: img("vice-president-official.jpg"), href: "https://statehouse.gov.ng/team/kashim-shettima/", source: "State House" },
  { name: "Godswill Akpabio", role: "President of the Senate", photo: img("senate-president-official.jpg"), href: "https://nass.gov.ng/", source: "National Assembly" },
  { name: "Tajudeen Abbas", role: "Speaker, House of Representatives", photo: img("speaker-official.jpg"), href: "https://nass.gov.ng/", source: "National Assembly" },
  { name: "Kudirat Kekere-Ekun", role: "Chief Justice of Nigeria", photo: img("cjn-official.jpg"), href: "https://supremecourt.gov.ng/", source: "Supreme Court of Nigeria" },
];

/** Credit for the official presidential portrait (CC BY-SA 4.0). */
export const PRESIDENT_PHOTO_CREDIT = {
  author: "Nosa Asemota",
  license: "CC BY-SA 4.0",
  href: "https://commons.wikimedia.org/wiki/File:Bola_Tinubu_portrait.jpg",
};

export const EXECUTIVE_OFFICES = [
  { title: "The President", body: "Head of State and Head of Government, elected for a four-year term and eligible for a maximum of two terms. Chairs the Federal Executive Council and is Commander-in-Chief of the Armed Forces." },
  { title: "The Vice President", body: "Holds the same constitutional powers as the President but exercises them only in the President's absence or when directed. Chairs key economic councils." },
  { title: "Federal Executive Council", body: "The cabinet: ministers appointed by the President and confirmed by the Senate, each heading a Federal Ministry with a Permanent Secretary as accounting officer." },
  { title: "Secretary to the Government of the Federation", body: "Coordinates the implementation of government policy across Ministries, Departments and Agencies, and serves as secretary to the Council." },
  { title: "Head of the Civil Service", body: "Leads the Federal Civil Service, the permanent machinery that delivers government programmes across the federation." },
  { title: "State executives", body: "Each of the 36 states has a Governor, Deputy Governor and State Executive Council. Governors serve up to two four-year terms." },
];

export const PAST_LEADERS = [
  { name: "Sir Abubakar Tafawa Balewa", years: "1960–1966", role: "Prime Minister" },
  { name: "Dr Nnamdi Azikiwe", years: "1963–1966", role: "President" },
  { name: "Maj. Gen. Johnson Aguiyi-Ironsi", years: "1966", role: "Head of State" },
  { name: "Gen. Yakubu Gowon", years: "1966–1975", role: "Head of State" },
  { name: "Gen. Murtala Mohammed", years: "1975–1976", role: "Head of State" },
  { name: "Gen. Olusegun Obasanjo", years: "1976–1979", role: "Head of State" },
  { name: "Alhaji Shehu Shagari", years: "1979–1983", role: "President" },
  { name: "Maj. Gen. Muhammadu Buhari", years: "1983–1985", role: "Head of State" },
  { name: "Gen. Ibrahim Babangida", years: "1985–1993", role: "President" },
  { name: "Chief Ernest Shonekan", years: "1993", role: "Head of Interim Government" },
  { name: "Gen. Sani Abacha", years: "1993–1998", role: "Head of State" },
  { name: "Gen. Abdulsalami Abubakar", years: "1998–1999", role: "Head of State" },
  { name: "Chief Olusegun Obasanjo", years: "1999–2007", role: "President" },
  { name: "Umaru Musa Yar'Adua", years: "2007–2010", role: "President" },
  { name: "Dr Goodluck Ebele Jonathan", years: "2010–2015", role: "President" },
  { name: "Muhammadu Buhari", years: "2015–2023", role: "President" },
  { name: "Bola Ahmed Tinubu", years: "2023–present", role: "President" },
];

export const COURTS = [
  { name: "Supreme Court of Nigeria", body: "The final court of appeal, sitting in Abuja since 1960. The Chief Justice of Nigeria and up to 21 Justices.", href: "https://supremecourt.gov.ng/" },
  { name: "Court of Appeal", body: "Hears appeals from the High Courts and has original jurisdiction over presidential election petitions.", href: "https://courtofappeal.gov.ng/" },
  { name: "Federal High Court", body: "Revenue, admiralty, banking and federal matters, with 38 judicial divisions across the 36 states, headquartered in Abuja.", href: "https://www.fhc.gov.ng/" },
  { name: "National Industrial Court", body: "Exclusive jurisdiction over labour, employment and trade-union disputes.", href: "https://nicn.gov.ng/" },
  { name: "State & FCT High Courts", body: "General civil and criminal jurisdiction in each state and in the Federal Capital Territory." },
  { name: "Sharia & Customary Courts of Appeal", body: "Hear appeals on Islamic personal law and customary law in the states that establish them." },
  { name: "Magistrates' & District Courts", body: "First point of contact for most citizens, handling minor civil claims and criminal cases." },
  { name: "Area, Sharia & Customary Courts", body: "Local courts applying customary and Islamic law at community level." },
];

/* ------------------------------------------------------------------ */
/* States                                                              */
/* ------------------------------------------------------------------ */

export type Region = "North Central" | "North East" | "North West" | "South East" | "South South" | "South West";
export const REGIONS: Region[] = ["North Central", "North East", "North West", "South East", "South South", "South West"];

export type State = { name: string; capital: string; region: Region; slogan: string; created: number };

export const STATES: State[] = [
  { name: "Benue", capital: "Makurdi", region: "North Central", slogan: "Food Basket of the Nation", created: 1976 },
  { name: "Federal Capital Territory", capital: "Abuja", region: "North Central", slogan: "Centre of Unity", created: 1976 },
  { name: "Kogi", capital: "Lokoja", region: "North Central", slogan: "The Confluence State", created: 1991 },
  { name: "Kwara", capital: "Ilorin", region: "North Central", slogan: "State of Harmony", created: 1967 },
  { name: "Nasarawa", capital: "Lafia", region: "North Central", slogan: "Home of Solid Minerals", created: 1996 },
  { name: "Niger", capital: "Minna", region: "North Central", slogan: "The Power State", created: 1976 },
  { name: "Plateau", capital: "Jos", region: "North Central", slogan: "Home of Peace and Tourism", created: 1976 },
  { name: "Adamawa", capital: "Yola", region: "North East", slogan: "Land of Beauty", created: 1991 },
  { name: "Bauchi", capital: "Bauchi", region: "North East", slogan: "Pearl of Tourism", created: 1976 },
  { name: "Borno", capital: "Maiduguri", region: "North East", slogan: "Home of Peace", created: 1976 },
  { name: "Gombe", capital: "Gombe", region: "North East", slogan: "Jewel in the Savannah", created: 1996 },
  { name: "Taraba", capital: "Jalingo", region: "North East", slogan: "Nature's Gift to the Nation", created: 1991 },
  { name: "Yobe", capital: "Damaturu", region: "North East", slogan: "Pride of the Sahel", created: 1991 },
  { name: "Jigawa", capital: "Dutse", region: "North West", slogan: "The New World", created: 1991 },
  { name: "Kaduna", capital: "Kaduna", region: "North West", slogan: "Centre of Learning", created: 1967 },
  { name: "Kano", capital: "Kano", region: "North West", slogan: "Centre of Commerce", created: 1967 },
  { name: "Katsina", capital: "Katsina", region: "North West", slogan: "Home of Hospitality", created: 1987 },
  { name: "Kebbi", capital: "Birnin Kebbi", region: "North West", slogan: "Land of Equity", created: 1991 },
  { name: "Sokoto", capital: "Sokoto", region: "North West", slogan: "Seat of the Caliphate", created: 1976 },
  { name: "Zamfara", capital: "Gusau", region: "North West", slogan: "Farming is Our Pride", created: 1996 },
  { name: "Abia", capital: "Umuahia", region: "South East", slogan: "God's Own State", created: 1991 },
  { name: "Anambra", capital: "Awka", region: "South East", slogan: "Light of the Nation", created: 1991 },
  { name: "Ebonyi", capital: "Abakaliki", region: "South East", slogan: "Salt of the Nation", created: 1996 },
  { name: "Enugu", capital: "Enugu", region: "South East", slogan: "Coal City State", created: 1991 },
  { name: "Imo", capital: "Owerri", region: "South East", slogan: "Eastern Heartland", created: 1976 },
  { name: "Akwa Ibom", capital: "Uyo", region: "South South", slogan: "Land of Promise", created: 1987 },
  { name: "Bayelsa", capital: "Yenagoa", region: "South South", slogan: "Glory of All Lands", created: 1996 },
  { name: "Cross River", capital: "Calabar", region: "South South", slogan: "The People's Paradise", created: 1967 },
  { name: "Delta", capital: "Asaba", region: "South South", slogan: "The Big Heart", created: 1991 },
  { name: "Edo", capital: "Benin City", region: "South South", slogan: "Heartbeat of the Nation", created: 1991 },
  { name: "Rivers", capital: "Port Harcourt", region: "South South", slogan: "Treasure Base of the Nation", created: 1967 },
  { name: "Ekiti", capital: "Ado-Ekiti", region: "South West", slogan: "Fountain of Knowledge", created: 1996 },
  { name: "Lagos", capital: "Ikeja", region: "South West", slogan: "Centre of Excellence", created: 1967 },
  { name: "Ogun", capital: "Abeokuta", region: "South West", slogan: "Gateway State", created: 1976 },
  { name: "Ondo", capital: "Akure", region: "South West", slogan: "Sunshine State", created: 1976 },
  { name: "Osun", capital: "Osogbo", region: "South West", slogan: "State of the Living Spring", created: 1991 },
  { name: "Oyo", capital: "Ibadan", region: "South West", slogan: "Pace Setter State", created: 1976 },
];

export const REGION_BLURB: Record<Region, string> = {
  "North Central": "The Middle Belt, home of the capital, the Jos Plateau and the confluence of the Niger and Benue.",
  "North East": "Wide savanna, Yankari and Gashaka-Gumti, and the highlands of the Mambilla Plateau.",
  "North West": "Ancient emirates and trading cities, the Durbar and the Argungu Fishing Festival.",
  "South East": "Enterprise and craft: the commercial energy of Aba, Onitsha and Enugu.",
  "South South": "The Niger Delta, Calabar's carnival, Obudu's mountains and the bronzes of Benin.",
  "South West": "Lagos, Africa's creative capital, and the Yoruba heartland of Ibadan, Abeokuta and Osogbo.",
};

/* ------------------------------------------------------------------ */
/* Tourism                                                             */
/* ------------------------------------------------------------------ */

export type Destination = { name: string; state: string; kind: "Nature" | "Heritage" | "City" | "Adventure"; image: string; body: string };

export const DESTINATIONS: Destination[] = [
  { name: "Zuma Rock", state: "Niger", kind: "Nature", image: img("zuma-rock.jpg"), body: "A 725-metre monolith rising beside the Abuja–Kaduna road. The gateway to the capital, featured on the ₦100 note." },
  { name: "Obudu Mountain Resort", state: "Cross River", kind: "Adventure", image: img("obudu-mountain-resort.jpg"), body: "A temperate escape on the Oshie Ridge, 1,576 m up, with a cable car, canopy walks and cool mountain air." },
  { name: "Yankari National Park", state: "Bauchi", kind: "Nature", image: img("yankari-national-park.jpg"), body: "Elephants, hippos and the crystal-clear Wikki Warm Spring in West Africa's best-loved wildlife reserve." },
  { name: "Osun-Osogbo Sacred Grove", state: "Osun", kind: "Heritage", image: img("osun-osogbo-sacred-grove.jpg"), body: "A UNESCO World Heritage Site: dense forest, shrines and sculpture along the Osun River." },
  { name: "Agbokim Waterfalls", state: "Cross River", kind: "Nature", image: img("agbokim-waterfalls.jpg"), body: "Seven streams tumbling down a cliff ringed by tropical rainforest, near the Cameroon border." },
  { name: "Gurara Falls", state: "Niger", kind: "Nature", image: img("gurara-falls.jpg"), body: "A broad 30-metre waterfall on the Gurara River, at its fullest between July and September." },
  { name: "Idanre Hills", state: "Ondo", kind: "Adventure", image: img("idanre.jpg"), body: "Climb 660 steps to an ancient hilltop town of shrines, palaces and sweeping views." },
  { name: "Ikogosi Warm Springs", state: "Ekiti", kind: "Nature", image: img("ikogosi-warm-springs.jpg"), body: "Where a warm and a cold spring meet, a tranquil resort in the hills of Ekiti." },
  { name: "Mambilla Plateau", state: "Taraba", kind: "Adventure", image: img("mambilla-plateau.jpg"), body: "Rolling green highlands, tea estates and Nigeria's coolest climate at over 1,600 m." },
  { name: "Lekki Conservation Centre", state: "Lagos", kind: "City", image: img("lekki-conservation-centre.jpg"), body: "Africa's longest canopy walkway, a short drive from the heart of Lagos." },
  { name: "National Theatre", state: "Lagos", kind: "Heritage", image: img("national-theatre-lagos.jpg"), body: "The landmark home of Nigerian performing arts, built for FESTAC '77 and newly restored." },
  { name: "Aso Rock", state: "FCT", kind: "City", image: img("aso-rock.jpg"), body: "The 400-metre granite outcrop that frames Abuja's Three Arms Zone." },
];

export const FESTIVALS = [
  { name: "Argungu Fishing Festival", state: "Kebbi", month: "Feb–Mar", body: "Thousands of fishermen race into the Matan Fada river with hand nets and calabashes." },
  { name: "Osun-Osogbo Festival", state: "Osun", month: "August", body: "A two-week celebration of the river goddess Osun at the UNESCO-listed grove." },
  { name: "New Yam Festival (Iri Ji)", state: "South East", month: "Aug–Oct", body: "Thanksgiving for the harvest, with masquerades, music and dance." },
  { name: "Durbar", state: "Kano, Katsina, Zaria", month: "Sallah", body: "Horsemen in brilliant regalia salute the Emir after the Eid prayers." },
  { name: "Calabar Carnival", state: "Cross River", month: "December", body: "‘Africa's biggest street party’: a month of parades, music and costume." },
  { name: "Eyo Festival", state: "Lagos", month: "Occasional", body: "White-robed masquerades fill Lagos Island in a centuries-old procession." },
];

export const TRAVEL_ESSENTIALS = [
  { title: "Visas made simple", body: "Apply online through the Nigeria Immigration Service e-Visa portal. ECOWAS citizens travel visa-free.", href: "https://portal.immigration.gov.ng/", cta: "Apply for a visa" },
  { title: "Health", body: "A Yellow Fever vaccination certificate (the ‘Yellow Card’) is required for entry.", href: "https://yellowcardnigeria.com/", cta: "Get a Yellow Card" },
  { title: "Help when you need it", body: "Dial 112, the free national emergency number, from any phone, anywhere in Nigeria.", href: "tel:112", cta: "Call 112" },
  { title: "Getting around", body: "International gateways in Lagos, Abuja, Kano and Port Harcourt, with domestic flights connecting every region.", href: "https://faan.gov.ng/", cta: "Airport information" },
];

/* ------------------------------------------------------------------ */
/* Economy & investment                                                */
/* ------------------------------------------------------------------ */

export const SECTORS = [
  { name: "Agriculture & agro-processing", body: "Over 34 million hectares of arable land. A leading global producer of cassava, yams and sesame, with growing cocoa and cashew exports." },
  { name: "Oil, gas & energy", body: "Africa's largest proven natural gas reserves and one of its largest oil producers, with a growing refining and gas-to-power base." },
  { name: "Technology & fintech", body: "Lagos is one of Africa's leading start-up hubs, home to several billion-dollar fintech companies." },
  { name: "Creative economy", body: "Nollywood is among the world's most prolific film industries; Afrobeats is a global export." },
  { name: "Solid minerals", body: "Gold, lithium, limestone, barite, tin and bitumen across 500+ deposit locations." },
  { name: "Manufacturing", body: "Cement, food & beverages and consumer goods for a market of 230 million, with access to 1.3 billion under AfCFTA." },
];

export const WHY_INVEST = [
  { value: "230M+", label: "consumers in Africa's largest market" },
  { value: "50%+", label: "of the population is under 20: a young, growing workforce" },
  { value: "1.3B", label: "people reachable through the African Continental Free Trade Area" },
  { value: "No. 1", label: "Africa's largest proven natural gas reserves" },
];

export const INVEST_STEPS = [
  { title: "Register your business", body: "Incorporate online with the Corporate Affairs Commission.", href: "https://pre.cac.gov.ng/", agency: "CAC" },
  { title: "Register with NIPC", body: "Companies with foreign participation register with the Nigerian Investment Promotion Commission.", href: "https://nipc.gov.ng/", agency: "NIPC" },
  { title: "Get your Tax ID", body: "Obtain a Taxpayer Identification Number and understand available incentives.", href: "https://www.firs.gov.ng/", agency: "Revenue Service" },
  { title: "Trade across borders", body: "Clear imports and exports through the Nigeria Trade Single Window.", href: "https://trade.gov.ng/", agency: "Single Window" },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type Service = { title: string; agency: string; href: string; category: ServiceCategory; popular?: boolean };
export type ServiceCategory = "Travel & Identity" | "Business & Trade" | "Tax & Money" | "Transport" | "Health" | "Education" | "Information";
export const SERVICE_CATEGORIES: ServiceCategory[] = ["Travel & Identity", "Business & Trade", "Tax & Money", "Transport", "Health", "Education", "Information"];

export const SERVICES: Service[] = [
  { title: "Apply for or renew a passport", agency: "Nigeria Immigration Service", href: "https://passport.immigration.gov.ng/", category: "Travel & Identity", popular: true },
  { title: "Apply for a visa", agency: "Nigeria Immigration Service", href: "https://portal.immigration.gov.ng/", category: "Travel & Identity", popular: true },
  { title: "Get your National Identity Number (NIN)", agency: "National Identity Management Commission", href: "https://nimc.gov.ng/", category: "Travel & Identity", popular: true },
  { title: "Find a Nigerian mission abroad", agency: "Ministry of Foreign Affairs", href: "https://foreignaffairs.gov.ng/mission/", category: "Travel & Identity" },
  { title: "Authenticate a document", agency: "Ministry of Foreign Affairs", href: "https://foreignaffairs.gov.ng/doc_auth/", category: "Travel & Identity" },
  { title: "Get a Yellow Fever card", agency: "Ministry of Health", href: "https://yellowcardnigeria.com/", category: "Health" },
  { title: "Register a company", agency: "Corporate Affairs Commission", href: "https://pre.cac.gov.ng/", category: "Business & Trade", popular: true },
  { title: "Search registered companies", agency: "Corporate Affairs Commission", href: "https://search.cac.gov.ng/", category: "Business & Trade" },
  { title: "Investment incentives", agency: "Nigerian Investment Promotion Commission", href: "https://nipc.gov.ng/compendium/preface/", category: "Business & Trade" },
  { title: "Import and export through the Single Window", agency: "Nigeria Trade Single Window", href: "https://trade.gov.ng/", category: "Business & Trade" },
  { title: "Customs tariff (CET) and prohibition list", agency: "Nigeria Customs Service", href: "https://customs.gov.ng/", category: "Business & Trade" },
  { title: "Taxpayer's guide and tax laws", agency: "Nigeria Revenue Service", href: "https://www.firs.gov.ng/", category: "Tax & Money", popular: true },
  { title: "Exchange rates and monetary policy", agency: "Central Bank of Nigeria", href: "https://www.cbn.gov.ng/", category: "Tax & Money" },
  { title: "Apply for a driver's licence", agency: "Federal Road Safety Corps", href: "https://nigeriadriverslicence.frsc.gov.ng/", category: "Transport", popular: true },
  { title: "Register a vehicle (NVIS)", agency: "Federal Road Safety Corps", href: "https://nvis.frsc.gov.ng/", category: "Transport" },
  { title: "Health insurance", agency: "National Health Insurance Authority", href: "https://nhia.gov.ng/", category: "Health" },
  { title: "Check a drug or food product", agency: "NAFDAC", href: "https://www.nafdac.gov.ng/", category: "Health" },
  { title: "Disease outbreak information", agency: "Nigeria Centre for Disease Control", href: "https://ncdc.gov.ng/", category: "Health" },
  { title: "Nigeria Learning Passport", agency: "Federal Ministry of Education", href: "https://nigeria.learningpassport.org/", category: "Education" },
  { title: "Check exam results and admissions", agency: "JAMB", href: "https://www.jamb.gov.ng/", category: "Education" },
  { title: "Latest government news", agency: "Ministry of Information and National Orientation", href: "https://fmino.gov.ng/", category: "Information" },
  { title: "Report a government service", agency: "ReportGov", href: "https://reportgov.ng/", category: "Information" },
];

/* ------------------------------------------------------------------ */
/* Agencies                                                            */
/* ------------------------------------------------------------------ */

export type Agency = { name: string; abbr?: string; href?: string; sector: string };

export const AGENCIES: Agency[] = [
  { name: "Central Bank of Nigeria", abbr: "CBN", href: "https://www.cbn.gov.ng/", sector: "Finance & Economy" },
  { name: "Nigeria Revenue Service", abbr: "NRS", href: "https://www.firs.gov.ng/", sector: "Finance & Economy" },
  { name: "National Bureau of Statistics", abbr: "NBS", href: "https://nigerianstat.gov.ng/", sector: "Finance & Economy" },
  { name: "Securities and Exchange Commission", abbr: "SEC", href: "https://sec.gov.ng/", sector: "Finance & Economy" },
  { name: "Debt Management Office", abbr: "DMO", href: "https://www.dmo.gov.ng/", sector: "Finance & Economy" },
  { name: "Budget Office of the Federation", href: "https://budgetoffice.gov.ng/", sector: "Finance & Economy" },
  { name: "Nigerian Investment Promotion Commission", abbr: "NIPC", href: "https://nipc.gov.ng/", sector: "Trade & Investment" },
  { name: "Corporate Affairs Commission", abbr: "CAC", href: "https://www.cac.gov.ng/", sector: "Trade & Investment" },
  { name: "Nigerian Export Promotion Council", abbr: "NEPC", href: "https://nepc.gov.ng/", sector: "Trade & Investment" },
  { name: "Nigeria Customs Service", abbr: "NCS", href: "https://customs.gov.ng/", sector: "Trade & Investment" },
  { name: "Standards Organisation of Nigeria", abbr: "SON", href: "https://son.gov.ng/", sector: "Trade & Investment" },
  { name: "Small and Medium Enterprises Development Agency", abbr: "SMEDAN", href: "https://smedan.gov.ng/", sector: "Trade & Investment" },
  { name: "Nigeria Immigration Service", abbr: "NIS", href: "https://immigration.gov.ng/", sector: "Security & Justice" },
  { name: "Economic and Financial Crimes Commission", abbr: "EFCC", href: "https://www.efcc.gov.ng/", sector: "Security & Justice" },
  { name: "Independent Corrupt Practices Commission", abbr: "ICPC", href: "https://icpc.gov.ng/", sector: "Security & Justice" },
  { name: "Nigeria Police Force", abbr: "NPF", href: "https://npf.gov.ng/", sector: "Security & Justice" },
  { name: "Department of State Services", abbr: "DSS", href: "https://dss.gov.ng/", sector: "Security & Justice" },
  { name: "Nigeria Security and Civil Defence Corps", abbr: "NSCDC", href: "https://nscdc.gov.ng/", sector: "Security & Justice" },
  { name: "National Drug Law Enforcement Agency", abbr: "NDLEA", href: "https://ndlea.gov.ng/", sector: "Security & Justice" },
  { name: "Federal Road Safety Corps", abbr: "FRSC", href: "https://frsc.gov.ng/", sector: "Transport & Infrastructure" },
  { name: "Federal Airports Authority of Nigeria", abbr: "FAAN", href: "https://faan.gov.ng/", sector: "Transport & Infrastructure" },
  { name: "Nigerian Civil Aviation Authority", abbr: "NCAA", href: "https://ncaa.gov.ng/", sector: "Transport & Infrastructure" },
  { name: "Nigerian Ports Authority", abbr: "NPA", href: "https://nigerianports.gov.ng/", sector: "Transport & Infrastructure" },
  { name: "Nigerian Railway Corporation", abbr: "NRC", href: "https://nrc.gov.ng/", sector: "Transport & Infrastructure" },
  { name: "Nigerian National Petroleum Company Ltd", abbr: "NNPC", href: "https://nnpcgroup.com/", sector: "Energy & Resources" },
  { name: "Nigerian Upstream Petroleum Regulatory Commission", abbr: "NUPRC", href: "https://nuprc.gov.ng/", sector: "Energy & Resources" },
  { name: "Nigerian Electricity Regulatory Commission", abbr: "NERC", href: "https://nerc.gov.ng/", sector: "Energy & Resources" },
  { name: "Rural Electrification Agency", abbr: "REA", href: "https://rea.gov.ng/", sector: "Energy & Resources" },
  { name: "Nigerian Communications Commission", abbr: "NCC", href: "https://ncc.gov.ng/", sector: "Digital & Communications" },
  { name: "National Information Technology Development Agency", abbr: "NITDA", href: "https://nitda.gov.ng/", sector: "Digital & Communications" },
  { name: "National Identity Management Commission", abbr: "NIMC", href: "https://nimc.gov.ng/", sector: "Digital & Communications" },
  { name: "Nigerian Broadcasting Commission", abbr: "NBC", href: "https://nbc.gov.ng/", sector: "Digital & Communications" },
  { name: "National Agency for Food and Drug Administration and Control", abbr: "NAFDAC", href: "https://nafdac.gov.ng/", sector: "Health & Social" },
  { name: "Nigeria Centre for Disease Control", abbr: "NCDC", href: "https://ncdc.gov.ng/", sector: "Health & Social" },
  { name: "National Health Insurance Authority", abbr: "NHIA", href: "https://nhia.gov.ng/", sector: "Health & Social" },
  { name: "National Primary Health Care Development Agency", abbr: "NPHCDA", href: "https://nphcda.gov.ng/", sector: "Health & Social" },
  { name: "National Emergency Management Agency", abbr: "NEMA", href: "https://nema.gov.ng/", sector: "Health & Social" },
  { name: "Joint Admissions and Matriculation Board", abbr: "JAMB", href: "https://jamb.gov.ng/", sector: "Education & Culture" },
  { name: "National Universities Commission", abbr: "NUC", href: "https://nuc.edu.ng/", sector: "Education & Culture" },
  { name: "Nigerian Tourism Development Authority", abbr: "NTDA", href: "https://tournigeria.gov.ng/", sector: "Education & Culture" },
  { name: "National Orientation Agency", abbr: "NOA", href: "https://noa.gov.ng/", sector: "Education & Culture" },
  { name: "National Commission for Museums and Monuments", abbr: "NCMM", href: "https://ncmm.gov.ng/", sector: "Education & Culture" },
  { name: "Independent National Electoral Commission", abbr: "INEC", href: "https://inecnigeria.org/", sector: "Governance" },
  { name: "Federal Civil Service Commission", abbr: "FCSC", href: "https://fedcivilservice.gov.ng/", sector: "Governance" },
  { name: "Bureau of Public Procurement", abbr: "BPP", href: "https://bpp.gov.ng/", sector: "Governance" },
  { name: "Code of Conduct Bureau", abbr: "CCB", href: "https://ccb.gov.ng/", sector: "Governance" },
  { name: "National Population Commission", abbr: "NPC", href: "https://nationalpopulation.gov.ng/", sector: "Governance" },
];

/* ------------------------------------------------------------------ */
/* Culture                                                             */
/* ------------------------------------------------------------------ */

export const PEOPLES = [
  { name: "Hausa-Fulani", where: "North", body: "Ancient trading cities, Islamic scholarship, the Durbar and indigo-dyed textiles of Kano." },
  { name: "Yoruba", where: "South West", body: "Ifẹ̀ bronzes, talking drums, the Ọ̀ṣun festival and a rich tradition of oral literature." },
  { name: "Igbo", where: "South East", body: "Uli art, masquerades, the New Yam festival and a celebrated spirit of enterprise." },
  { name: "Ijaw", where: "Niger Delta", body: "River and coastal peoples with water festivals and boat regattas." },
  { name: "Kanuri", where: "North East", body: "Heirs of the thousand-year Kanem-Bornu Empire around Lake Chad." },
  { name: "Tiv", where: "Middle Belt", body: "Farmers of the Benue valley, famed for the Swange dance and woven A'nger cloth." },
  { name: "Edo", where: "South South", body: "The Kingdom of Benin and its world-renowned bronze and ivory work." },
  { name: "Ibibio & Efik", where: "South South", body: "The hospitality and cuisine of Calabar, and the Ekpe masquerade society." },
];

export const CULTURE_HIGHLIGHTS: { title: string; body: string; image: string; credit?: { text: string; href: string } }[] = [
  {
    title: "Afrobeat",
    body: "Born in Lagos when Fela Kuti fused highlife, jazz and funk, Afrobeat gave the world a new sound. Its heirs, the Afrobeats stars Burna Boy, Wizkid, Davido and Tems, now fill stadiums and win Grammys.",
    image: img("afrobeat.jpg"),
    credit: { text: "Femi Kuti and the Positive Force. Photo: Bryan Ledgard, CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Femi_Kuti,_Cambridge_Festivals_2001-2014_(6001384957).jpg" },
  },
  { title: "Nollywood", body: "One of the world's most prolific film industries, telling Nigerian stories to audiences on every continent.", image: img("entertainment.jpg") },
  { title: "Sport", body: "Home of world champions, from hurdler Tobi Amusan's 100 m world record to the nine-time African champion Super Falcons.", image: img("tobi-amusan.jpg") },
  { title: "Festivals", body: "Durbar horsemen, Argungu fishermen and Calabar's carnival: a calendar that never stands still.", image: img("durbar-festival.jpg") },
];

/* ------------------------------------------------------------------ */
/* Defence & security                                                 */
/* ------------------------------------------------------------------ */

export const DEFENCE_STATS = [
  { value: "No. 1", label: "the largest armed forces in West Africa, and a cornerstone of regional security" },
  { value: "40+", label: "UN and regional peace-support missions since 1960" },
  { value: "3", label: "services: Army, Navy and Air Force, under one Commander-in-Chief" },
  { value: "853 km", label: "of Atlantic coastline patrolled by the Nigerian Navy" },
];

export const SERVICES_OF_ARMED_FORCES = [
  {
    name: "Nigerian Army",
    since: "Origins in 1863",
    image: img("defence/army.jpg"),
    alt: "A line of Nigerian Army soldiers firing rifles during a live-fire exercise",
    body: "The largest of the three services, defending Nigeria's territory and supporting civil authorities across all 36 states and the FCT.",
    href: "https://army.mil.ng/",
  },
  {
    name: "Nigerian Navy",
    since: "Founded 1956",
    image: img("defence/navy.jpg"),
    alt: "The Nigerian Navy frigate NNS Thunder, dressed with signal flags, at anchor",
    body: "Guards Nigeria's waters and the Gulf of Guinea, protecting shipping, ports, offshore energy and fisheries against piracy and oil theft.",
    href: "https://navy.mil.ng/",
  },
  {
    name: "Nigerian Air Force",
    since: "Founded 1964",
    image: img("defence/air-force.jpg"),
    alt: "A Nigerian Air Force A-29 Super Tucano firing its guns during a training pass",
    body: "Provides air defence, surveillance, airlift and close air support, with a modernised fleet including A-29 Super Tucano and JF-17 Thunder aircraft.",
    href: "https://airforce.mil.ng/",
  },
];

export const SECURITY_PILLARS = [
  { title: "Peacekeeper to a continent", image: img("defence/peacekeeping.jpg"), alt: "A Nigerian soldier serving with ECOMOG in Liberia", body: "Nigerian troops led ECOMOG operations that helped restore peace in Liberia and Sierra Leone, and have served under UN and African Union flags from Congo to Darfur." },
  { title: "Regional partnerships", image: img("defence/partnership.jpg"), alt: "Nigerian soldiers and sailors training together during Exercise Flintlock", body: "A founding member of the Multinational Joint Task Force with Cameroon, Chad, Niger and Benin, securing the Lake Chad basin together." },
  { title: "A safer Gulf of Guinea", image: img("defence/maritime.jpg"), alt: "A Nigerian Navy boarding team member aiming a rifle on a ship's deck", body: "The Deep Blue Project combines ships, aircraft, drones and a command centre to protect Nigerian waters, contributing to a sharp fall in reported piracy." },
  { title: "Training Africa's officers", body: "The Nigerian Defence Academy in Kaduna, founded in 1964, trains officer cadets from Nigeria and partner nations across Africa." },
  { title: "Home-grown defence industry", body: "The Defence Industries Corporation of Nigeria (DICON) is expanding local production of equipment, vehicles and munitions." },
  { title: "Security for every citizen", body: "The Police, Civil Defence, State Security Service, Immigration and Customs work alongside the Armed Forces, coordinated by the Office of the National Security Adviser." },
];

export const SECURITY_AGENCIES = [
  { name: "Ministry of Defence", href: "https://defence.gov.ng/" },
  { name: "Nigeria Police Force", href: "https://npf.gov.ng/" },
  { name: "Nigeria Security and Civil Defence Corps", href: "https://nscdc.gov.ng/" },
  { name: "Department of State Services", href: "https://dss.gov.ng/" },
];

/** Credits for the Defence & Security photographs (Wikimedia Commons). */
export const DEFENCE_PHOTO_CREDITS = [
  { subject: "Nigerian Navy boarding team, Obangame Express 2023", author: "PO2 Andrea Rumple, U.S. Navy", license: "Public domain", href: "https://commons.wikimedia.org/wiki/File:230125-N-DK722-1002_-_Nigerian_Navy,_Police_Force_conduct_VBSS_Training_during_Obangame_Express_2023.jpg" },
  { subject: "Nigerian Army live-fire exercise, Flintlock 20", author: "USAFRICOM", license: "CC BY 2.0", href: "https://commons.wikimedia.org/wiki/File:Nigerian_Army_Soldiers_participate_in_a_live-fire_exercise_as_part_of_FLINTLOCK_20_(50111205042).jpg" },
  { subject: "NNS Thunder (F90)", author: "Saberwyn", license: "CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:RAN-IFR_2013_D3_115.JPG" },
  { subject: "Nigerian Air Force A-29 Super Tucano", author: "U.S. Air Force", license: "Public domain", href: "https://commons.wikimedia.org/wiki/File:Nigerian_Air_Force_A-29_Super_Tucano_aircraft_pilot_fires_two_.50-caliber_machine_guns.jpg" },
  { subject: "Nigerian Air Force service member", author: "PO2 Cameron Edy, U.S. Navy", license: "Public domain", href: "https://commons.wikimedia.org/wiki/File:230126-N-DK722-1052_-_Faces_of_Obangame_2023.jpg" },
  { subject: "Nigerian ECOMOG soldier, Liberia", author: "SSgt Paul R. Caron, U.S. Air Force", license: "Public domain", href: "https://commons.wikimedia.org/wiki/File:Nigerian_ECOMOG_soldier_Liberia.jpg" },
  { subject: "Nigerian troops at Exercise Flintlock 2014", author: "Lt.j.g. Amy Forsythe, U.S. Navy", license: "Public domain", href: "https://commons.wikimedia.org/wiki/File:British_team_up_with_Nigerians_for_Flintlock_140305-N-xx000-008.jpg" },
  { subject: "Nigerian Navy boarding drill, Obangame Express 2023", author: "PO2 Andrea Rumple, U.S. Navy", license: "Public domain", href: "https://commons.wikimedia.org/wiki/File:230125-N-DK722-1001_-_Nigerian_Navy,_Police_Force_conduct_VBSS_Training_during_Obangame_Express_2023.jpg" },
];
