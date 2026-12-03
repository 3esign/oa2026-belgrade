// Home, context, workshop and credits pages.
const a = (url, t) => `<a href="${url}" rel="noopener">${t}</a>`;

exports.venues = [
  { mark: 'G', name: 'Gallery of Science and Technology, SANU', note: 'Đure Jakšića 2 · workshop sessions and final presentations', coords: [44.81757, 20.45653] }
];

exports.layers = [
  { t: 'Regional context', p: 'The type and causes of the threat, climate, topography, demographics, culture and economy.' },
  { t: 'Technology and materials', p: 'Vernacular techniques, local resources, viable contemporary technologies and precedents, structure.' },
  { t: 'Community and trauma-informed design', p: 'Shared spaces and programmes, and principles for communal recovery.' },
  { t: 'Environmental restoration', p: 'Ecological recovery, energy self-sufficiency and resource recycling.' }
];

exports.home = {
  sub: 'A field companion to five contested places in Belgrade: what each one is, what protects it, who owns it, and what is still undecided this week.',
  introTitle: 'Read the place before you redraw it',
  intro: 'Each team in the workshop works on one site for six days. This guide gathers what is publicly known about all five, with dates and sources, and marks what could not be confirmed. Use it to get oriented quickly, then go and look for yourself.',
  thread: [
    ['01', 'Document before it disappears.', 'At most of these sites there is no public survey of what stands there today. A scan or a careful photographic record is a contribution in itself, and it needs neither ownership nor permission to build.'],
    ['02', 'Repair without faking.', 'Stone from the original quarry, lime mortar for old brick, a new roof that can be told apart from the stand beneath it.'],
    ['03', 'Add without erasing.', 'A room inside a dome, a garden on contaminated ground, a name returned to a wall: new layers that leave the earlier ones legible.']
  ],
  sitesIntro: 'The first three sites come from the workshop’s proposal “Heritage in Dispute”, prepared with STRAND. The last two were proposed by students of Union Nikola Tesla University. The questions for sites 4 and 5 are working questions written for this guide.',
  mapIntro: 'Three of the five lie within about a kilometre and a half of each other on the right bank of the Sava: the Fair, the Hippodrome and the Sugar Refinery. The Generalštab stands on the government axis in the centre. Topovske šupe is on its own, at the Autokomanda interchange.',
  glanceIntro: 'Erasure by neglect, removal of protection, displacement, private purchase, change of use. These are not five versions of one problem, and a method that fits one site will not automatically fit the next.',
  contextIntro: 'The workshop takes place five weeks after parliamentary elections that changed the majority. Decisions taken in 2024 and 2025 are still in force, but the future of two of the five sites is being reopened in public while you work.',
  contextCards: [
    { k: '25 October 2026', t: 'A new majority', p: 'The Student List won 140 of 250 seats. As of 3 December no prime minister-designate had been named; the deadline for a government is 15 February 2027. The Speaker, Aleksandar Čupić, is acting President until the presidential election on 27 December.' },
    { k: 'The host', t: 'The Academy has a position', p: 'In 2024 SANU asked for the whole Fair to be protected and for the highest status for the Generalštab. The workshop meets in its gallery.' },
    { k: 'The riverbank', t: 'Waterfront and EXPO 2027', p: 'The Fair was added to the Belgrade Waterfront plan in October 2025. EXPO runs at Surčin from 15 May to 15 August 2027, and the Fair is meant to follow it there.' }
  ],
  methodIntro: 'The workshop combines Adaptive Speculative Design, which asks “What if I am…?”, with the Multisystemic Framework and its four layers. Each team considers all four and decides where to place its emphasis. This guide was prepared for Layer 2.'
};

exports.context = {
  kicker: 'Context',
  title: 'Belgrade, December 2026',
  lead: 'What a visitor needs to know about the political and planning moment in which the five sites are being discussed. Short, dated and sourced.',
  html: ({ CHECKED }) => `
<section class="sec prose" id="moment">
<span class="asof">As of ${CHECKED}</span>
<h2>A change of majority, not yet of government</h2>
<p>Parliamentary elections were held on 25 October 2026. The Student List (<i>Studentska lista</i>), which grew out of the student protest movement, won 140 of the 250 seats and came first in all seventeen municipalities of Belgrade (${a('https://crta.plus/sr/updates/konacni-rezultati-parlamentarnih-izbora-2026/', 'CRTA, final results')}; ${a('https://n1info.rs/vesti/studentska-lista-pobedila-u-svih-17-opstina-u-beogradu/', 'N1')}).</p>
<p>On 17 November the mandates of all 250 deputies were verified and the Assembly was constituted, which started the 90-day deadline for electing a government (${a('https://www.b92.net/info/politika/287175/nastavak-konstitutivne-sednice-skupstine-srbije-u-utorak-od-10-casova/vest', 'B92')}). That deadline runs to 15 February 2027 (${a('https://www.thestar.com.my/news/world/2026/11/27/serbia039s-student-movement-yet-to-name-prime-minister-as-deadlines-loom', 'Reuters')}). On 19 November the Assembly elected Aleksandar Čupić of the Student List as its Speaker. Because Aleksandar Vučić had resigned as President on 27 September, Čupić thereby became acting President of the Republic under Article 120 of the Constitution (${a('https://www.kurir.rs/vesti/politika/10166930/kako-je-cupic-postao-v-d-predsednika-republike', 'Kurir')}).</p>
<p>As of 3 December no prime minister-designate had been named and no government formed (${a('https://beta.rs/content/256440-bakic-studentska-lista-jos-uvek-nije-poznato-ko-ce-biti-mandatar-nove-vlade-srbije', 'Beta')}; ${a('https://www.novosti.rs/vesti/politika/1677044/dejan-soskic-studentska-lista-mandatar-srbije-najnovije-vesti', 'Novosti')}). On 2 December the name was expected within seven to ten days (${a('https://www.kurir.rs/vesti/politika/10179724/kako-ce-se-birati-premijer-i-ministri', 'Kurir')}). Until then the outgoing ministers serve in a caretaker mandate (${a('https://www.bbc.com/serbian/articles/cq3dg8mn0jjmo/lat', 'BBC News na srpskom')}). On 26 November Čupić called the presidential election for 27 December 2026 (${a('https://n1info.rs/vesti/cupic-raspisao-predsednicke-izbore-za-27-decembar/', 'N1')}).</p>
<p>There was no city election. The Belgrade City Assembly sits in its previous composition, with a majority of the Serbian Progressive Party (SNS) and the Socialist Party (SPS). On 23 November it rejected an opposition motion to dismiss the mayor, Aleksandar Šapić (${a('https://www.bbc.com/serbian/articles/cq3dg8mn0jjmo/lat', 'BBC News na srpskom')}). The city and the republic are therefore governed by different majorities.</p>
<p>For the workshop this means that the decisions of 2024 and 2025 on the Generalštab, the Fair and Belgrade Waterfront are still legally in force. Meanwhile the new majority has announced that it will suspend the special laws and align them with existing law, and thoroughly review the EXPO construction contracts (${a('https://autonomija.info/expo-beograd-na-vodi-i-brza-pruga-sta-ce-biti-sa-projektima-bivse-vlasti/', 'Autonomija')}). One of its deputies put it this way on 2 December: the Generalštab has been won, and he hopes the Fair will be too (${a('https://www.danas.rs/vesti/ekonomija/studentska-lista-beogradski-sajam-beograd-na-vodi/', 'Danas')}). Check the news again before your final presentation.</p>
</section>

<section class="sec prose" id="host">
<span class="kicker">The host</span>
<h2>The Academy is also a party to the debate</h2>
<p>The workshop meets in the Gallery of Science and Technology of the Serbian Academy of Sciences and Arts (SANU). On 17 June 2024 the Academy’s Executive Board asked that the Fair complex be declared a cultural monument, with protection measures for Halls 1, 2 and 3 with their complete access ensemble and for the whole fairground. It also asked that the Generalštab and Ministry of Defence complex be given the status of cultural property of exceptional importance. For each complex it asked for an international architectural and urban design competition (${a('https://www.politika.rs/sr/clanak/619252/SANU-Beogradski-sajam-proglasiti-za-spomenik-kulture-kompleks-Generalstaba-za-kulturno-dobro', 'Politika')}; ${a('https://n1info.rs/vesti/sanu-izricito-protiv-rusenja-i-promene-namene-sajma-i-generalstaba-bio-bi-to-nenadoknadiv-gubitak/', 'N1')}).</p>
<p>By 10 November 2025 the Declaration on the fate of the Belgrade Fair and the Generalštab had been signed by 6,772 professionals, with SANU and several Belgrade faculties on the list. It asks that Halls 2, 3 and 4, which form a whole with Hall 1, not be demolished, and that the Generalštab be restored and raised to cultural property of exceptional importance (${a('https://www.danas.rs/kultura/sanu-beogradski-sajam-generalstab/', 'Danas')}).</p>
<p>The host therefore has a public position on two of the five sites. That is useful, because sources and people are close at hand. It is also a reason to be careful: the workshop itself takes no side.</p>
</section>

<section class="sec prose" id="waterfront">
<span class="kicker">The riverbank</span>
<h2>Belgrade Waterfront, the Fair and EXPO 2027</h2>
<ol class="tl">
<li><span class="when">16 Mar 2023</span><p>A contract provides for the Fair’s land to pass to Belgrade Waterfront. Hall 1 stays with the State. The contract and the price are not public.</p></li>
<li><span class="when">Aug 2024</span><p>At the early public review of the plan extension, a residents’ association reports residential buildings of 70–120 m on the fairground.</p></li>
<li><span class="when">Jun 2025</span><p>The draft on public review until 19 June would demolish every hall except Hall 1.</p></li>
<li><span class="when">Jul 2025</span><p>The “Slikarnica” building on the quay is demolished; the Fair says two illegal structures were removed under inspection rulings (${a('https://nova.rs/vesti/drustvo/kako-smo-stigli-do-rusenja-sajma-samo-je-jedan-nacin-odbrane/', 'Nova')}). The review draws 10,386 objections, and the commission keeps Halls 1, 2 and 3, the entrance and the administration building, with public uses.</p></li>
<li><span class="when">6 Oct 2025</span><p>The Government’s decree, published on 6 October, adds the Fair to the Belgrade Waterfront plan, which grows from 177 to 329 ha (${a('https://beta.rs/content/232291-vlada-srbije-usvojila-sirenje-beograda-na-vodi-na-sajam-terazije-i-novi-beograd', 'Beta')}).</p></li>
<li><span class="when">Dec 2025</span><p>The Government decides to draft further amendments to the plan over about 39 ha in two segments. One of them lies between Radnička street, the Sugar Refinery, the Hippodrome and the Radnička interchange (${a('https://n1info.rs/biznis/beograd-na-vodi-sirenje-izmene-plana/', 'N1')}).</p></li>
<li><span class="when">Aug 2026</span><p>Fair land and halls outside the kept core pass to Sava Properties 2026, a company owned by the State. Accounts differ on which halls; Hall 1 is not among them.</p></li>
<li><span class="when">15 May–15 Aug 2027</span><p>EXPO 2027 at Surčin (${a('https://en.wikipedia.org/wiki/Expo_2027_(Belgrade,_Serbia)', 'overview')}; ${a('https://exponews.rs/sr/expo-beograd-datumi-lokacija-ulaznice-ocekivati', 'Exponews')}). Its halls are meant to become the new fairground afterwards, with the Fair operating there from 2028 (${a('https://n1info.rs/biznis/direktor-expo-2027-beogradski-sajam-od-2028-nastavlja-poslovanje-u-sedam-novih-hala-u-surcinu/', 'N1')}).</p></li>
</ol>
<p>Three of the five sites, the Fair, the Hippodrome and the Sugar Refinery, lie on this stretch of the Sava. The adopted plan runs “up to the refinery”, and the December 2025 decision uses the refinery and the Hippodrome as boundaries. Neither text places them inside the plan.</p>
</section>

<section class="sec prose" id="threads">
<span class="kicker">Reading across</span>
<h2>Threads that connect the sites</h2>
<div class="grid2">
<div class="card"><span class="kicker">Topovske šupe · Hala 1</span><h3>Two fairs, two camps</h3><p>The men held at Topovske šupe who survived the autumn of 1941 were moved to the camp at the old fairground, <i>Staro sajmište</i>. The Fair of 1957 was built on the opposite bank. A law of 2020 on the Staro Sajmište Memorial Centre also covers part of Topovske šupe, so far only nominally.</p></div>
<div class="card"><span class="kicker">Hipodrom · Šećerana · Hala 1</span><h3>One protected ensemble, one expanding plan</h3><p>The Hippodrome and the refinery lie inside the Topčider ensemble, protected since 1987. Since the 2025 decisions, the Belgrade Waterfront plan reaches their edges.</p></div>
<div class="card"><span class="kicker">Generalštab · Šećerana</span><h3>Protection is not a guarantee</h3><p>The Generalštab was a listed monument until the listing was removed in 2024. The refinery is still a listed monument, and was sold at auction the same year.</p></div>
<div class="card"><span class="kicker">Generalštab · Hala 1</span><h3>Decisions without competitions</h3><p>In both cases a use was announced before any open procedure. Professional bodies have asked for international competitions.</p></div>
</div>
</section>

<section class="sec prose" id="glossary">
<span class="kicker">Glossary</span>
<h2>Terms you will meet</h2>
<dl class="gloss">
<div><dt>Spomenik kulture</dt><dd>Cultural monument: a listed building or site. Categories rise from “cultural property” through “great importance” to “exceptional importance”.</dd></div>
<div><dt>Prostorna kulturno-istorijska celina</dt><dd>Spatial cultural-historical unit: a protected ensemble or area, such as Topčider.</dd></div>
<div><dt>Prethodna zaštita</dt><dd>Temporary protection while a listing is being considered. It is limited in time and can lapse.</dd></div>
<div><dt>Zavod za zaštitu spomenika kulture</dt><dd>Institute for the Protection of Cultural Monuments. There is one for the Republic and one for the City of Belgrade; their conditions and consent are needed for work on protected sites.</dd></div>
<div><dt>Lex specialis</dt><dd>A special law passed for one project or site, overriding general law. Used for Belgrade Waterfront, and in 2025 for the Generalštab block.</dd></div>
<div><dt>GUP, PGR, PDR</dt><dd>General urban plan, general regulation plan and detailed regulation plan: the three levels of city planning. A draft is not a plan in force.</dd></div>
<div><dt>Beograd na vodi</dt><dd>Belgrade Waterfront: a large development on the Sava riverbank by a company owned jointly by an investor from the United Arab Emirates and the Republic of Serbia.</dd></div>
<div><dt>SANU</dt><dd>Serbian Academy of Sciences and Arts (SASA in English).</dd></div>
<div><dt>IMS</dt><dd>Institute for Testing of Materials, Belgrade. Branko Žeželj designed the structure of Hall 1 there, and the Institute assessed the Fair’s halls in 2023.</dd></div>
<div><dt>KPGT</dt><dd>The theatre that has worked in the Old Sugar Refinery since 1995, now a city cultural institution.</dd></div>
<div><dt>Sajam / Staro sajmište</dt><dd>The Belgrade Fair of 1957, and the “old fairground” of 1937 across the river, which was a concentration camp during the Second World War. They are different places.</dd></div>
</dl>
</section>

<section class="sec prose" id="field">
<span class="kicker">In the field</span>
<h2>Working outdoors in December</h2>
<ul>
<li>The sun sets just before 16:00 in the first week of December and rises at about 07:00. For video and photogrammetry, plan to work between 10:00 and 15:00.</li>
<li>It is cold: the forecast for 2–4 December was between −5 and 3 °C, with smog on still days.</li>
<li>Stay on public ground unless a visit has been arranged. Two of the sites are wholly or partly private land, and the Generalštab is state property used by the Ministry of Defence.</li>
<li>Ask before photographing people, and do not photograph residents at Topovske šupe at all.</li>
<li>Each site page has its own notes under “Handle with care”.</li>
</ul>
</section>`
};

exports.workshop = {
  kicker: 'Workshop',
  title: 'Six days, five teams, four layers',
  lead: 'The OA2026 International Workshop “Heritage Conservation and Modern Adaptations”, Belgrade, 2–7 December 2026: what it asks for and how the week is built.',
  html: () => `
<section class="sec prose" id="frame">
<span class="kicker">Frame</span>
<h2>Who and what</h2>
<p>The workshop is part of the OA2026 conference. It is organised by Jeju National University with STRAND, supported by the Gallery of Science and Technology of SANU and the Institute for Philosophy and Social Theory, and coordinated with Union Nikola Tesla University and the University of Belgrade Faculty of Architecture. Its site theme is “Heritage in Dispute: Reimagining Belgrade”.</p>
<p>Thirty students take part: eight from Jeju National University (Spatial Design), nine from the University of Belgrade Faculty of Architecture, and thirteen from Union Nikola Tesla University (Urban Planning). They work in five mixed teams of six, one site for each team, in English.</p>
</section>

<section class="sec prose" id="questions">
<span class="kicker">Questions</span>
<h2>Three questions for the whole week</h2>
<ol class="whatif">
<li><p><b>What if I am…?</b>Design from the position of someone who lives in, uses or passes the place.</p></li>
<li><p><b>How can heritage live on in everyday life today?</b>Interpreting, experiencing and sharing a place, and adapting existing buildings for today’s uses.</p></li>
<li><p><b>What is the sustainable approach?</b>Across all four layers, not only the environmental one.</p></li>
</ol>
</section>

<section class="sec prose" id="method">
<span class="kicker">Method</span>
<h2>ASD and MsF</h2>
<div class="grid2">
<div class="card"><span class="kicker">Adaptive Speculative Design</span><h3>From observer to insider</h3><p>ASD builds on the “What if…?” of speculative design (Dunne and Raby, 2013) and turns it into “What if I am…?”. It is a mindset for designing from the user’s position, kept throughout the process, and it centres on people and what they do, not on space.</p></div>
<div class="card"><span class="kicker">Multisystemic Framework</span><h3>Four layers, one analysis</h3><p>Each team considers regional context, technology and materials, community and trauma-informed design, and environmental restoration, then decides where to place its emphasis. That choice is how the framework works against uniform, standard solutions.</p></div>
</div>
<p class="note" style="margin-top:1rem">Kim, H. (2025). Beyond architecture: a multisystemic framework for sustainable disaster recovery. STRAND, <i>On Architecture</i>, 264–286.</p>
</section>

<section class="sec" id="programme">
<span class="kicker">Programme</span>
<h2>The week, day by day</h2>
<div class="days">
<div class="day"><span class="when">Day 1 · Wed 2 Dec</span><h3>Kick-off and discover</h3><p>Introduction, lectures and team formation in the morning. Joint field exploration in the afternoon. Opening of the OA2026 exhibition in the evening.</p><p class="kq">What do these places mean to the people who live in, use or pass by them today?</p><p class="out">Output: field photos, sketches, observation notes</p></div>
<div class="day"><span class="when">Day 2 · Thu 3 Dec</span><h3>Analyse</h3><p>Team field research at the chosen sites.</p><p class="kq">What defines the chosen site across the four layers, and where are its potentials?</p><p class="out">Output: site selection and research notes</p></div>
<div class="day"><span class="when">Day 3 · Fri 4 Dec</span><h3>Define</h3><p>Panel on Adaptive Speculative Design in the afternoon. Evening session at the Gallery: the Layer 2 lecture, team briefings and feedback.</p><p class="kq">What insights emerge from the analysis, and what design concept responds to them?</p><p class="out">Output: analysis, key insights and design concept</p></div>
<div class="day"><span class="when">Day 4 · Sat 5 Dec</span><h3>Develop</h3><p>At the Gallery: a lecture, then design development with tutors.</p><p class="kq">How can the concept take form at the scale the team has chosen?</p><p class="out">Output: design drafts</p></div>
<div class="day"><span class="when">Day 5 · Sun 6 Dec</span><h3>Develop</h3><p>At Union Nikola Tesla University: design development, visualisation and models. 3D printers are available.</p><p class="kq">Does the design show everyday life in the proposal from within?</p><p class="out">Output: draft research poster and project poster</p></div>
<div class="day"><span class="when">Day 6 · Mon 7 Dec</span><h3>Deliver</h3><p>Rehearsal in the morning at Union Nikola Tesla University. Final presentations and critique in the afternoon at the Gallery.</p><p class="kq">How can these ideas speak to the city and the people who use it?</p><p class="out">Output: final posters and presentations</p></div>
</div>
<p class="note" style="margin-top:1.4rem">Programme, key questions and framework: Hyun Soo Kim, Jeju National University, as presented at the kick-off. Times and rooms can change, so follow the organisers’ announcements.</p>
</section>

<section class="sec prose" id="outputs">
<span class="kicker">Outputs</span>
<h2>What each team delivers</h2>
<ul>
<li><b>A framework poster</b> that analyses the site through the four layers.</li>
<li><b>A project poster</b> with detailed images and a master plan.</li>
<li><b>A sketch video</b> of about two minutes covering the whole workshop.</li>
<li><b>Optionally, physical models.</b> 3D printers are available at Union Nikola Tesla University on Sunday.</li>
</ul>
<p>Generative AI may be used in part. Follow research ethics and state where you used it.</p>
</section>

<section class="sec prose" id="layer2">
<span class="kicker">Layer 2</span>
<h2>Technology and materials at these five sites</h2>
<p>The Layer 2 lecture on Friday looks at digital fabrication in conservation, preservation and revitalisation. Every site page ends its four-layer section with one question for this layer. Read together, they follow a single line:</p>
<ol class="whatif">
<li><p><b>Document before it disappears.</b>Scanning and photogrammetry where no public record exists: the Generalštab, the sheds at Topovske šupe, the grandstand, the eighteen buildings of the refinery.</p></li>
<li><p><b>Repair without faking.</b>Kosjerić stone cut by machine and finished by hand; lime mortar and replica bricks for the refinery’s frieze; replacement segments for the dome cast in printed formwork.</p></li>
<li><p><b>Add without erasing.</b>A reversible timber roof over a burnt stand; a room inside a dome that carries its own weight; interpretation that can be read from the pavement at a site nobody may enter.</p></li>
</ol>
</section>`
};

exports.about = {
  kicker: 'Sources and credits',
  title: 'How this guide was made',
  lead: 'What the pages are based on, how far they were checked, and who made the photographs, the map and the typefaces.',
  html: ({ sites, photos, CHECKED }) => `
<section class="sec prose" id="how">
<span class="kicker">Method</span>
<h2>Research and its limits</h2>
<p>The five site pages were first researched from public web sources on 2 December 2026: official acts, institutional websites, professional bodies and the press, most of it in Serbian. The research was assembled with AI assistance.</p>
<p>The same material was then kept as a list of dated claims, one dossier per site, and checked in five rounds in which every cited source was opened and read. Many statements turned out to be narrower than first written, or wrongly dated. On ${CHECKED} the pages were aligned with those dossiers, which are published with their sources in the companion ${a('https://3esign.github.io/oa2026-studio/', 'OA2026 studio')}.</p>
<p>Where sources disagree, the page says so. Where something could not be confirmed, it is listed under “Not confirmed” on that page. Two of the five situations are changing from week to week, so treat every “as of” date literally.</p>
<p>This guide is a starting point for student work. For a poster or a paper, go to the sources and cite them, not this site.</p>
</section>

<section class="sec" id="photos">
<span class="kicker">Photographs</span>
<h2>Photo credits</h2>
<p class="note">All photographs come from Wikimedia Commons and keep their original licences. They are shown resized and otherwise unaltered.</p>
<div class="tablewrap"><table class="credits">
<thead><tr><th></th><th>File</th><th>Author</th><th>Licence</th></tr></thead>
<tbody>${Object.values(photos).map(p => `<tr><td><img src="assets/img/${p.file}" alt="" loading="lazy" width="${p.w}" height="${p.h}"></td><td><a href="${p.source}" rel="noopener">${p.commonsTitle.replace(/^File:/, '')}</a></td><td>${p.author}</td><td><a href="${p.licenseUrl}" rel="license noopener">${p.license}</a></td></tr>`).join('')}</tbody>
</table></div>
</section>

<section class="sec prose" id="software">
<span class="kicker">Map, type, code</span>
<h2>Other credits</h2>
<ul>
<li>Map data and tiles: © ${a('https://www.openstreetmap.org/copyright', 'OpenStreetMap')} contributors, Open Database Licence.</li>
<li>Map library: ${a('https://leafletjs.com/', 'Leaflet')} 1.9.4, BSD 2-Clause licence.</li>
<li>Typefaces: Fraunces and Inter, both under the SIL Open Font Licence 1.1.</li>
<li>Workshop framework, questions and programme: Hyun Soo Kim, Jeju National University.</li>
<li>The site is static HTML and CSS, generated by a small script with no dependencies. It sets no cookies and loads no trackers; the home page requests map tiles from OpenStreetMap.</li>
</ul>
</section>

<section class="sec" id="allsources">
<span class="kicker">All sources</span>
<h2>Sources by site</h2>
${sites.map(s => `<h3 style="font-family:var(--serif);font-size:1.5rem;margin:2rem 0 .6rem"><a href="${s.slug}.html">${s.n} ${s.name}</a></h3><ul class="sources">${s.sources.map(x => `<li><a href="${x.url}" rel="noopener">${x.t}</a><span class="d">${x.d}</span></li>`).join('')}</ul>`).join('')}
</section>`
};
