/* ------------------------------------------------------------------ */
/* Leaders of Nigeria since independence                              */
/* Portraits are public domain or openly licensed (Wikimedia Commons). */
/* ------------------------------------------------------------------ */

export type PhotoCredit = { text: string; href: string };

export type PastLeader = {
  id: string;
  name: string;
  years: string;
  role: string;
  /** Portrait, cropped 4:5. Leaders without a free, clear photograph show a monogram. */
  photo?: string;
  credit?: PhotoCredit;
  born: string;
  died?: string;
  summary: string[];
  highlights: string[];
  link?: { label: string; href: string };
};

const portrait = (id: string) => `/images/leaders/${id}.jpg`;
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file.replace(/ /g, "_")}`;

const PHOTO = {
  obasanjo: {
    photo: portrait("obasanjo"),
    credit: { text: "Photo: Helene C. Stikkel, U.S. Department of Defense. Public domain", href: commons("Olusegun Obasanjo DD-SC-07-14396-cropped.jpg") },
  },
  buhari: {
    photo: portrait("buhari"),
    credit: { text: "Photo: Bayo Omoboriowo, CC BY-SA 4.0", href: commons("Muhammadu Buhari, President of the Federal Republic of Nigeria (3x4 cropped).jpg") },
  },
};

export const PAST_LEADERS: PastLeader[] = [
  {
    id: "balewa",
    name: "Sir Abubakar Tafawa Balewa",
    years: "1960–1966",
    role: "Prime Minister",
    photo: portrait("balewa"),
    credit: { text: "Photo: Eliot Elisofon. Public domain", href: commons("Tafawa Balewa in office 02.jpg") },
    born: "December 1912, Tafawa Balewa, Bauchi State",
    died: "15 January 1966",
    summary: [
      "A teacher from Bauchi who became Nigeria's first and only Prime Minister, Sir Abubakar Tafawa Balewa led the country to independence on 1 October 1960. His eloquence earned him the name \"Golden Voice of Africa\".",
      "A founding member of the Northern People's Congress, he served as a federal minister from 1952 and became Prime Minister in 1957. Abroad, he championed African unity and helped found the Organisation of African Unity in 1963. He was killed in the military coup of January 1966.",
    ],
    highlights: ["Led Nigeria to independence on 1 October 1960", "Nigeria's first Prime Minister, 1957 to 1966", "A founder of the Organisation of African Unity, 1963"],
  },
  {
    id: "azikiwe",
    name: "Dr Nnamdi Azikiwe",
    years: "1963–1966",
    role: "President",
    photo: portrait("azikiwe"),
    credit: { text: "Nnamdi Azikiwe in 1953. CC0", href: commons("Zik of Africa.webp") },
    born: "16 November 1904, Zungeru, Niger State",
    died: "11 May 1996, Enugu",
    summary: [
      "Known across the continent as \"Zik\", Nnamdi Azikiwe was a journalist and nationalist whose newspapers, led by the West African Pilot, rallied Nigerians to the cause of independence.",
      "Educated in the United States, he led the National Council of Nigeria and the Cameroons, served as Premier of the Eastern Region and founded the University of Nigeria, Nsukka. He was Nigeria's first Governor-General in 1960 and became its first President when the country became a republic in 1963.",
    ],
    highlights: ["First President of Nigeria, 1963", "Founded the West African Pilot, 1937", "Founded the University of Nigeria, Nsukka, 1960"],
  },
  {
    id: "ironsi",
    name: "Maj. Gen. Johnson Aguiyi-Ironsi",
    years: "1966",
    role: "Head of State",
    photo: portrait("ironsi"),
    credit: { text: "Public domain", href: commons("Major Gen. J.T.U. Aguiyi Ironsi (cropped).jpg") },
    born: "3 March 1924, Umuahia, Abia State",
    died: "29 July 1966, near Ibadan",
    summary: [
      "Major General Johnson Aguiyi-Ironsi was the first Nigerian to command the Nigerian Army. He took over the government in January 1966, after a coup attempt left the civilian leadership in disarray.",
      "He joined the army in 1942 and in 1964 commanded the United Nations peacekeeping force in the Congo. As Head of State he sought a unitary system of government, but his rule lasted six months. He was killed in the counter-coup of July 1966, together with his host, Lt Col Adekunle Fajuyi.",
    ],
    highlights: ["First Nigerian General Officer Commanding the Army, 1965", "Commanded the UN force in the Congo, 1964", "Nigeria's first military Head of State, 1966"],
  },
  {
    id: "gowon",
    name: "Gen. Yakubu Gowon",
    years: "1966–1975",
    role: "Head of State",
    photo: portrait("gowon"),
    credit: { text: "Public domain", href: commons("Gen. Yakubu Gowon GCFR (cropped).jpg") },
    born: "19 October 1934, Lur, Plateau State",
    summary: [
      "Yakubu Gowon became Head of State at the age of 31 and led the Federal Government through the civil war of 1967 to 1970. At its end he declared \"no victor, no vanquished\" and set out a programme of reconciliation, rehabilitation and reconstruction.",
      "He created Nigeria's first 12 states in 1967, founded the National Youth Service Corps in 1973 and was a driving force behind the founding of ECOWAS in 1975. After leaving office he earned a doctorate at the University of Warwick, and he remains a respected elder statesman.",
    ],
    highlights: ["Created Nigeria's first 12 states, 1967", "Founded the National Youth Service Corps, 1973", "A founder of ECOWAS, 1975"],
  },
  {
    id: "murtala",
    name: "Gen. Murtala Mohammed",
    years: "1975–1976",
    role: "Head of State",
    photo: portrait("murtala"),
    credit: { text: "Public domain", href: commons("Gen. Murtala Muhammed (cropped).jpg") },
    born: "8 November 1938, Kano",
    died: "13 February 1976, Lagos",
    summary: [
      "General Murtala Mohammed led Nigeria for about 200 days, yet his decisiveness left a lasting mark. He moved quickly to reform the public service and set a timetable for a return to civilian rule.",
      "In February 1976 he created seven new states and announced Abuja as the site of a new Federal Capital. He was assassinated in a failed coup on 13 February 1976. Lagos's international airport bears his name, and his portrait appears on the ₦20 note.",
    ],
    highlights: ["Chose Abuja as the new Federal Capital, 1976", "Created seven new states, bringing the total to 19", "Set the timetable for a return to civilian rule"],
  },
  {
    id: "obasanjo-1976",
    name: "Gen. Olusegun Obasanjo",
    years: "1976–1979",
    role: "Head of State",
    ...PHOTO.obasanjo,
    born: "5 March 1937, Abeokuta, Ogun State",
    summary: [
      "Olusegun Obasanjo, who as a divisional commander accepted the surrender that ended the civil war in 1970, became Head of State after the assassination of General Murtala Mohammed in 1976.",
      "He carried through the transition programme, oversaw the drafting of a new constitution and launched Operation Feed the Nation. On 1 October 1979 he handed power to an elected civilian government, the first Nigerian military ruler to do so.",
    ],
    highlights: ["Handed power to an elected government, 1 October 1979", "Oversaw the 1979 Constitution", "Launched Operation Feed the Nation, 1976"],
  },
  {
    id: "shagari",
    name: "Alhaji Shehu Shagari",
    years: "1979–1983",
    role: "President",
    photo: portrait("shagari"),
    credit: { text: "Photo: Clawson, U.S. Air Force. Public domain", href: commons("Shagaricropped.jpg") },
    born: "25 February 1925, Shagari, Sokoto State",
    died: "28 December 2018, Abuja",
    summary: [
      "A teacher and poet from Sokoto, Shehu Shagari entered parliament in 1954 and served in several federal ministries before becoming Nigeria's first executive President in 1979.",
      "His administration pursued a Green Revolution in agriculture, a national housing programme and the development of Abuja. He was re-elected in 1983 and removed in a military coup on 31 December 1983.",
    ],
    highlights: ["First executive President of Nigeria, 1979", "Led the Second Republic, 1979 to 1983", "Launched the Green Revolution in agriculture"],
  },
  {
    id: "buhari-1983",
    name: "Maj. Gen. Muhammadu Buhari",
    years: "1983–1985",
    role: "Head of State",
    ...PHOTO.buhari,
    born: "17 December 1942, Daura, Katsina State",
    died: "13 July 2025, London",
    summary: [
      "Major General Muhammadu Buhari came to power on 31 December 1983 and launched the War Against Indiscipline, a campaign for public order, punctuality and civic responsibility that is still remembered today.",
      "His government took a firm line on corruption and imposed austerity during an economic downturn. He was removed by General Ibrahim Babangida in August 1985, and returned three decades later as an elected President.",
    ],
    highlights: ["Launched the War Against Indiscipline, 1984", "Pursued a firm anti-corruption drive"],
  },
  {
    id: "babangida",
    name: "Gen. Ibrahim Babangida",
    years: "1985–1993",
    role: "President",
    photo: portrait("babangida"),
    credit: { text: "Public domain", href: commons("Nigerian Public Domain 145.jpg") },
    born: "17 August 1941, Minna, Niger State",
    summary: [
      "General Ibrahim Babangida took office in August 1985 and was the first military leader to use the title of President. His government introduced the Structural Adjustment Programme to restructure the economy.",
      "He created 11 new states, moved the seat of government to Abuja in December 1991, and established the Federal Road Safety Corps and the NDLEA. His transition programme ended in controversy when he annulled the presidential election of 12 June 1993, and he stepped aside in August 1993.",
    ],
    highlights: ["Moved the seat of government to Abuja, 1991", "Created 11 new states", "Introduced the Structural Adjustment Programme, 1986"],
  },
  {
    id: "shonekan",
    name: "Chief Ernest Shonekan",
    years: "1993",
    role: "Head of Interim Government",
    photo: portrait("shonekan"),
    credit: { text: "Photo: Foreign and Commonwealth Office, OGL v1.0", href: commons("Ambassador Bob Dewar with Ernest Shonekan (3509232597).jpg") },
    born: "9 May 1936, Lagos",
    died: "11 January 2022, Lagos",
    summary: [
      "A lawyer and business leader who chaired the United Africa Company of Nigeria, Chief Ernest Shonekan headed the Interim National Government formed after the annulled 1993 election.",
      "He served for less than three months, from 26 August to 17 November 1993, before General Sani Abacha took power. He later returned to business and public life as an elder statesman.",
    ],
    highlights: ["Head of the Interim National Government, 1993", "Chairman of the United Africa Company of Nigeria"],
  },
  {
    id: "abacha",
    name: "Gen. Sani Abacha",
    years: "1993–1998",
    role: "Head of State",
    photo: portrait("abacha"),
    credit: { text: "Official portrait. National Library of Nigeria", href: "https://nigeriareposit.nln.gov.ng/handle/20.500.14186/1107" },
    born: "20 September 1943, Kano",
    died: "8 June 1998, Abuja",
    summary: [
      "General Sani Abacha, a career soldier who had served as Chief of Army Staff and Minister of Defence, took power in November 1993.",
      "His government created six new states in 1996, bringing the total to 36, established the Petroleum Trust Fund, and led ECOMOG peacekeeping operations in Liberia and Sierra Leone. His rule was also marked by political repression and international isolation. He died in office in June 1998.",
    ],
    highlights: ["Created six states, bringing the total to 36, 1996", "Established the Petroleum Trust Fund", "Led ECOMOG operations in Liberia and Sierra Leone"],
  },
  {
    id: "abdulsalami",
    name: "Gen. Abdulsalami Abubakar",
    years: "1998–1999",
    role: "Head of State",
    photo: portrait("abdulsalami"),
    credit: { text: "Photo: SSgt Karen L. Sanders, U.S. Air Force. Public domain", href: commons("Abdulsalami Abubakar detail DF-SC-02-04323.jpg") },
    born: "13 June 1942, Minna, Niger State",
    summary: [
      "General Abdulsalami Abubakar became Head of State in June 1998 and set Nigeria on a swift path back to democracy.",
      "Within eleven months he released political prisoners, published a new constitution and organised local, state and federal elections. On 29 May 1999 he handed power to an elected President, ending military rule. He has since led the National Peace Committee, which works for peaceful elections.",
    ],
    highlights: ["Ended military rule on 29 May 1999", "Promulgated the 1999 Constitution", "Chairs the National Peace Committee"],
  },
  {
    id: "obasanjo-1999",
    name: "Chief Olusegun Obasanjo",
    years: "1999–2007",
    role: "President",
    ...PHOTO.obasanjo,
    born: "5 March 1937, Abeokuta, Ogun State",
    summary: [
      "Elected in 1999, Olusegun Obasanjo became the first President of the Fourth Republic, and the first Nigerian to lead the country both as a military Head of State and as an elected President. He was re-elected in 2003.",
      "His government created the ICPC and the EFCC to fight corruption, opened the telecoms market to mobile networks, consolidated the banking sector and, in 2005, secured an $18 billion debt-relief agreement with the Paris Club.",
    ],
    highlights: ["First President of the Fourth Republic, 1999", "Created the ICPC (2000) and the EFCC (2003)", "Secured Paris Club debt relief, 2005"],
  },
  {
    id: "yaradua",
    name: "Umaru Musa Yar'Adua",
    years: "2007–2010",
    role: "President",
    photo: portrait("yaradua"),
    credit: { text: "Photo: Marcello Casal Jr., Agência Brasil, CC BY 3.0 BR", href: commons("Umaruyaradua07052007.jpg") },
    born: "16 August 1951, Katsina",
    died: "5 May 2010, Abuja",
    summary: [
      "A former chemistry lecturer and two-term Governor of Katsina State, Umaru Musa Yar'Adua became President in 2007 with a Seven-Point Agenda for power, food security, wealth creation, transport, land reform, security and education.",
      "He was the first President to declare his assets publicly, and in 2009 he launched the Presidential Amnesty Programme that brought peace to the Niger Delta. He set up a committee to reform the electoral system. He died in office in May 2010.",
    ],
    highlights: ["Launched the Niger Delta Amnesty Programme, 2009", "First President to declare his assets publicly", "Seven-Point Agenda for national development"],
  },
  {
    id: "jonathan",
    name: "Dr Goodluck Ebele Jonathan",
    years: "2010–2015",
    role: "President",
    photo: portrait("jonathan"),
    credit: { text: "Photo: World Economic Forum, CC BY-SA 2.0", href: commons("Goodluck Jonathan World Economic Forum 2013.jpg") },
    born: "20 November 1957, Otuoke, Bayelsa State",
    summary: [
      "A zoologist with a doctorate, Goodluck Ebele Jonathan served as Deputy Governor and Governor of Bayelsa State and as Vice President before becoming President in 2010. He won the presidential election of 2011.",
      "His Transformation Agenda revived the railways and reformed the power sector and agriculture, and the 2014 rebasing of GDP showed Nigeria to be Africa's largest economy. His government contained the 2014 Ebola outbreak. In 2015 he conceded defeat, the first sitting President to hand over to the opposition.",
    ],
    highlights: ["Signed the Freedom of Information Act, 2011", "Contained the Ebola outbreak, 2014", "Conceded defeat and handed over peacefully, 2015"],
  },
  {
    id: "buhari-2015",
    name: "Muhammadu Buhari",
    years: "2015–2023",
    role: "President",
    ...PHOTO.buhari,
    born: "17 December 1942, Daura, Katsina State",
    died: "13 July 2025, London",
    summary: [
      "In 2015 Muhammadu Buhari became the first opposition candidate to defeat a sitting President at the polls. He was re-elected in 2019.",
      "His government expanded rail and road infrastructure, including the Lagos to Ibadan railway and the Second Niger Bridge, signed the Petroleum Industry Act in 2021, and made 12 June Democracy Day in honour of the 1993 election.",
    ],
    highlights: ["First opposition candidate to win the presidency, 2015", "Signed the Petroleum Industry Act, 2021", "Declared 12 June Democracy Day"],
  },
  {
    id: "tinubu",
    name: "Bola Ahmed Tinubu",
    years: "2023–present",
    role: "President",
    photo: "/images/president-official.jpg",
    credit: { text: "Photo: Nosa Asemota, CC BY-SA 4.0", href: commons("Bola Tinubu portrait.jpg") },
    born: "29 March 1952",
    summary: [
      "Bola Ahmed Tinubu, Governor of Lagos State from 1999 to 2007 and earlier a Senator, was sworn in as President on 29 May 2023 under his Renewed Hope agenda.",
      "His government ended the petrol subsidy, unified the foreign exchange market and launched a student loan scheme to widen access to higher education.",
    ],
    highlights: ["Sworn in on 29 May 2023", "Governor of Lagos State, 1999 to 2007"],
    link: { label: "Profile on StateHouse.gov.ng", href: "https://statehouse.gov.ng/" },
  },
];
