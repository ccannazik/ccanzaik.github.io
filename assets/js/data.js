const ERA_DEFINITIONS = [
  {
    id: "ancient",
    label: "Ancient Foundations (600 BCE – 700 CE)",
    description:
      "Pre-Islamic knowledge traditions in Anatolia that informed later Islamic science.",
    range: [-600, 700],
  },
  {
    id: "classical-islamic",
    label: "Classical Islamic Era (8th – 13th centuries)",
    description:
      "Translation movements and scholarly exchange during Abbasid and Seljuk patronage.",
    range: [700, 1300],
  },
  {
    id: "early-ottoman",
    label: "Early Ottoman Renaissance (14th – 16th centuries)",
    description:
      "Court-sponsored observatories, madrasas, and scientific patronage spanning Istanbul, Bursa, and Samarkand.",
    range: [1300, 1600],
  },
  {
    id: "late-ottoman",
    label: "Late Ottoman Modernisation (17th – 19th centuries)",
    description:
      "Institutional reforms, print culture, and encounters with European science.",
    range: [1600, 1900],
  },
  {
    id: "republic",
    label: "Republic & Global Impact (20th – 21st centuries)",
    description:
      "Modern Turkish Republic scientists contributing to global research networks.",
    range: [1900, 2100],
  },
];

const SCIENTISTS = [
  {
    id: "thales-of-miletus",
    name: "Thales of Miletus",
    birth: "c. 624 BCE",
    death: "c. 546 BCE",
    eraId: "ancient",
    location: "Miletus (Aydın, Türkiye)",
    disciplines: ["Astronomy", "Geometry", "Natural Philosophy"],
    summary:
      "Regarded as one of the first philosophers and mathematicians, Thales introduced deductive reasoning and astronomical prediction techniques later studied by Islamic scholars.",
    contributions: [
      "Used geometric reasoning to predict solar eclipses and measure pyramid heights.",
      "Posited water as a fundamental principle, encouraging naturalistic explanations.",
    ],
    keywords: ["Milesian school", "geometry", "eclipse prediction"],
    references: [
      {
        label: "Stanford Encyclopedia of Philosophy",
        url: "https://plato.stanford.edu/entries/thales/",
      },
    ],
  },
  {
    id: "hipparchus-of-nicaea",
    name: "Hipparchus of Nicaea",
    birth: "c. 190 BCE",
    death: "c. 120 BCE",
    eraId: "ancient",
    location: "Nicaea (İznik, Türkiye)",
    disciplines: ["Astronomy", "Mathematics", "Geography"],
    summary:
      "Developed trigonometric tables and precise star catalogues that influenced later Islamic astronomers and the Zij tradition.",
    contributions: [
      "Calculated the precession of the equinoxes with remarkable accuracy.",
      "Compiled one of the earliest known trigonometric chord tables.",
    ],
    keywords: ["trigonometry", "zij", "star catalogues"],
    references: [
      {
        label: "NASA: Hipparchus Biography",
        url: "https://solarsystem.nasa.gov/people/745/hipparchus/",
      },
    ],
  },
  {
    id: "al-farabi",
    name: "Abu Nasr al-Farabi",
    birth: "872",
    death: "950",
    eraId: "classical-islamic",
    location: "Farab (Otrar) & Aleppo",
    disciplines: ["Philosophy", "Logic", "Music Theory"],
    summary:
      "A polymath of Turkic origin bridging Aristotelian logic with Islamic theology, inspiring scientific curricula in Seljuk and Ottoman madrasas.",
    contributions: [
      "Systematised Aristotelian logic, laying groundwork for later scientific method debates.",
      "Authored 'The Great Book of Music', merging mathematical ratios with maqam theory.",
    ],
    keywords: ["logic", "maqam", "philosophy of science"],
    references: [
      {
        label: "Islamic Philosophy Online",
        url: "https://www.muslimphilosophy.com/ap/",
      },
    ],
  },
  {
    id: "qadi-zada-al-rumi",
    name: "Qadi Zada al-Rumi",
    birth: "1364",
    death: "1436",
    eraId: "early-ottoman",
    location: "Bursa & Samarkand",
    disciplines: ["Astronomy", "Mathematics"],
    summary:
      "Ottoman mathematician who taught at the Ulugh Beg Observatory and mentored a generation of Samarkand astronomers.",
    contributions: [
      "Refined astronomical tables within the Zij-i Sultani project.",
      "Solved advanced geometric problems that influenced Central Asian math curricula.",
    ],
    keywords: ["Ulugh Beg", "zij", "geometry"],
    references: [
      {
        label: "MacTutor Biography",
        url: "https://mathshistory.st-andrews.ac.uk/Biographies/Kadi_Rumi/",
      },
    ],
  },
  {
    id: "ali-qushji",
    name: "Ali Qushji",
    birth: "1403",
    death: "1474",
    eraId: "early-ottoman",
    location: "Samarkand & Istanbul",
    disciplines: ["Astronomy", "Mathematics", "Theology"],
    summary:
      "Instrumental in transferring Samarkand observational astronomy to Istanbul; advocated for mathematical independence from Aristotelian physics.",
    contributions: [
      "Authored 'Risala fi'l-Hay'a' proposing Earth's rotation independent of Aristotelian cosmology.",
      "Established the astronomy curriculum at the Fatih Mosque madrasa in Istanbul.",
    ],
    keywords: ["earth rotation", "observatory", "Fatih madrasa"],
    references: [
      {
        label: "Encyclopaedia of Islam",
        url: "https://referenceworks.brillonline.com/entries/encyclopaedia-of-islam-2/ali-kusci-SIM_0395",
      },
    ],
  },
  {
    id: "taqi-al-din",
    name: "Taqi al-Din Muhammad ibn Ma'ruf",
    birth: "1526",
    death: "1585",
    eraId: "early-ottoman",
    location: "Damascus, Cairo & Istanbul",
    disciplines: ["Astronomy", "Engineering", "Optics"],
    summary:
      "Ottoman polymath who founded the Constantinople observatory, wrote on steam power, and pioneered precision mechanical clocks.",
    contributions: [
      "Constructed astronomical instruments rivaling Tycho Brahe's contemporaneous observatory.",
      "Outlined steam turbine concepts in 'Al-Turuq al-Saniyya fi al-Alat al-Ruhaniyya'.",
    ],
    keywords: ["observatory", "mechanical clocks", "steam power"],
    references: [
      {
        label: "Muslim Heritage: Taqi al-Din",
        url: "https://muslimheritage.com/taqi-al-din/",
      },
    ],
  },
  {
    id: "katip-celebi",
    name: "Katip Çelebi",
    birth: "1609",
    death: "1657",
    eraId: "late-ottoman",
    location: "Istanbul",
    disciplines: ["Geography", "Bibliography", "Historiography"],
    summary:
      "Scholar and naval geographer who catalogued thousands of Ottoman-era scientific manuscripts, bridging Islamic and European cartography.",
    contributions: [
      "Compiled 'Kashf al-Zunun', a bibliographic encyclopedia of over 14,500 works.",
      "Produced 'Cihannüma', integrating European maps with Islamic geographic knowledge.",
    ],
    keywords: ["Cihannüma", "bibliography", "cartography"],
    references: [
      {
        label: "Istanbul Research Institute",
        url: "https://en.iae.org.tr/sergiler/the-encyclopedic-ambition-of-katip-celebi",
      },
    ],
  },
  {
    id: "ibrahim-muteferrika",
    name: "İbrahim Müteferrika",
    birth: "1674",
    death: "1745",
    eraId: "late-ottoman",
    location: "Istanbul",
    disciplines: ["Printing", "Diplomacy", "Geography"],
    summary:
      "Introduced the first Muslim-run printing press in Istanbul, accelerating the circulation of scientific and cartographic works.",
    contributions: [
      "Published Ottoman Turkish editions of Katip Çelebi's 'Cihannüma' and astronomical tables.",
      "Authored treatises advocating for scientific reform and European technical adoption.",
    ],
    keywords: ["printing press", "reform", "Cihannüma"],
    references: [
      {
        label: "Library of Congress",
        url: "https://www.loc.gov/item/2021667838/",
      },
    ],
  },
  {
    id: "cahit-arf",
    name: "Cahit Arf",
    birth: "1910",
    death: "1997",
    eraId: "republic",
    location: "İzmir & Istanbul",
    disciplines: ["Mathematics"],
    summary:
      "Leading Turkish mathematician whose work on algebraic number theory and quadratic forms is foundational in modern mathematics.",
    contributions: [
      "Defined the Arf invariant central to algebraic topology and knot theory.",
      "Advanced education reforms and founded TÜBİTAK, Türkiye's national research council.",
    ],
    keywords: ["Arf invariant", "algebraic number theory", "TÜBİTAK"],
    references: [
      {
        label: "Turkish Mathematical Society",
        url: "https://www.tmd.org.tr/cahit-arf",
      },
    ],
  },
  {
    id: "gazi-yasargil",
    name: "Gazi Yaşargil",
    birth: "1925",
    death: null,
    eraId: "republic",
    location: "Lice & Zurich",
    disciplines: ["Neurosurgery"],
    summary:
      "Pioneer of microneurosurgery whose techniques revolutionised brain aneurysm and epilepsy treatment.",
    contributions: [
      "Developed microsurgical tools and training methods adopted worldwide.",
      "Authored multi-volume 'Microneurosurgery' manuals integrating engineering and surgical practice.",
    ],
    keywords: ["microsurgery", "neuroscience", "medical innovation"],
    references: [
      {
        label: "World Federation of Neurosurgical Societies",
        url: "https://www.wfns.org/news/Gazi-Yasargil",
      },
    ],
  },
  {
    id: "aziz-sancar",
    name: "Aziz Sancar",
    birth: "1946",
    death: null,
    eraId: "republic",
    location: "Savur & Chapel Hill",
    disciplines: ["Molecular Biology", "Biochemistry"],
    summary:
      "Nobel laureate recognised for mapping nucleotide excision repair, explaining how cells fix UV-damaged DNA.",
    contributions: [
      "Discovered the photolyase and nucleotide excision repair mechanisms in bacteria and humans.",
      "Co-founded the Aziz & Gwen Sancar Foundation to support Turkish-American educational initiatives.",
    ],
    keywords: ["DNA repair", "Nobel Prize", "biochemistry"],
    references: [
      {
        label: "Nobel Prize Biography",
        url: "https://www.nobelprize.org/prizes/chemistry/2015/sancar/facts/",
      },
    ],
  },
  {
    id: "feryal-ozel",
    name: "Feryal Özel",
    birth: "1975",
    death: null,
    eraId: "republic",
    location: "Istanbul & Boston",
    disciplines: ["Astrophysics"],
    summary:
      "Astrophysicist specialising in neutron stars and black hole imaging; key scientist in the Event Horizon Telescope collaboration.",
    contributions: [
      "Modelled dense matter equations to interpret neutron star observations.",
      "Led theoretical work that supported the first direct image of a black hole (M87*).",
    ],
    keywords: ["astrophysics", "Event Horizon Telescope", "neutron stars"],
    references: [
      {
        label: "University of Arizona Faculty Profile",
        url: "https://www.as.arizona.edu/people/faculty/feryal-ozel",
      },
    ],
  },
];

const TIMELINE_EVENTS = [
  {
    id: "hipparchus-star-catalogue",
    year: -135,
    title: "Hipparchus compiles star catalogue",
    description:
      "Produced trigonometric tables and stellar coordinates that centuries later informed the Zij tradition of Islamic astronomy.",
    eraId: "ancient",
    scientistId: "hipparchus-of-nicaea",
  },
  {
    id: "bayt-al-hikma",
    year: 832,
    title: "House of Wisdom translation wave",
    description:
      "Turkic scholars participate in Baghdad's translation movement, transmitting Greek texts—including works from Anatolia—into Arabic.",
    eraId: "classical-islamic",
    scientistId: "al-farabi",
  },
  {
    id: "ulugh-beg-observatory",
    year: 1420,
    title: "Samarkand Observatory established",
    description:
      "Qadi Zada al-Rumi joins Ulugh Beg's observatory, mentoring students who later seed Ottoman astronomy.",
    eraId: "early-ottoman",
    scientistId: "qadi-zada-al-rumi",
  },
  {
    id: "ali-qushji-istanbul",
    year: 1473,
    title: "Ali Qushji arrives in Istanbul",
    description:
      "Invited by Mehmed II, Ali Qushji creates the Fatih Madrasa astronomy curriculum and debates Earth's rotation.",
    eraId: "early-ottoman",
    scientistId: "ali-qushji",
  },
  {
    id: "taqi-al-din-observatory",
    year: 1577,
    title: "Taqi al-Din opens Constantinople observatory",
    description:
      "Constructs advanced astronomical instruments and precision clocks, paralleling Tycho Brahe's European efforts.",
    eraId: "early-ottoman",
    scientistId: "taqi-al-din",
  },
  {
    id: "cihannuma-printing",
    year: 1732,
    title: "First printed Ottoman atlas",
    description:
      "İbrahim Müteferrika prints Katip Çelebi's 'Cihannüma', combining Islamic and European cartography in Turkish.",
    eraId: "late-ottoman",
    scientistId: "ibrahim-muteferrika",
  },
  {
    id: "tubitak-founded",
    year: 1963,
    title: "TÜBİTAK founded",
    description:
      "Cahit Arf helps establish Türkiye's national science foundation to coordinate research and innovation.",
    eraId: "republic",
    scientistId: "cahit-arf",
  },
  {
    id: "yasargil-microsurgery",
    year: 1967,
    title: "Microneurosurgery revolution",
    description:
      "Gazi Yaşargil unveils microsurgical techniques and instrumentation that redefine neurosurgery outcomes.",
    eraId: "republic",
    scientistId: "gazi-yasargil",
  },
  {
    id: "aziz-sancar-nobel",
    year: 2015,
    title: "Aziz Sancar awarded Nobel Prize in Chemistry",
    description:
      "Recognised for mapping DNA repair pathways, highlighting the global impact of Turkish scientists.",
    eraId: "republic",
    scientistId: "aziz-sancar",
  },
  {
    id: "event-horizon-image",
    year: 2019,
    title: "First black hole image released",
    description:
      "Feryal Özel's theoretical leadership enables the Event Horizon Telescope to image M87*, broadening public awareness of Turkish astrophysics.",
    eraId: "republic",
    scientistId: "feryal-ozel",
  },
];

const DISCOVERY_MISSIONS = [
  {
    id: "mission-earth-rotation",
    title: "Does Earth Move? Debating Ali Qushji",
    eraId: "early-ottoman",
    focusScientistId: "ali-qushji",
    gradeBand: "Grades 9–10",
    duration: "2 class periods",
    drivingQuestion:
      "How did Ali Qushji use mathematics to argue for Earth's rotation without telescopic proof?",
    launchActivity:
      "Timeline jigsaw: teams analyse pre- and post-Qushji entries to map how ideas about planetary motion changed.",
    makerTask:
      "Engineer a rotating-sphere demonstration that uses shadow studies or pendulum motion to visualise rotation.",
    showcase:
      "Host a \"Science Senate\" debate where students pitch their evidence to a fictional Ottoman court.",
    inquiryPrompts: [
      "Which observations could Qushji make without a telescope?",
      "How does mathematical modelling help defend a claim?",
      "What counterarguments would Aristotelian scholars raise?",
    ],
    takeHome:
      "Students publish an illustrated explainer translating Qushji's reasoning for a modern audience.",
  },
  {
    id: "mission-clockmakers",
    title: "Clockwork Innovators with Taqi al-Din",
    eraId: "early-ottoman",
    focusScientistId: "taqi-al-din",
    gradeBand: "Grades 10–11",
    duration: "3 class periods",
    drivingQuestion:
      "What problems did precision timekeeping solve for 16th-century observatories, and how can we prototype our own solution?",
    launchActivity:
      "Analyse observatory sketches and identify data-collection bottlenecks solved by mechanical clocks.",
    makerTask:
      "Design a cardboard gear or microcontroller-based timing device that can trigger an observation signal.",
    showcase:
      "Run a timed observation simulation where teams coordinate data capture using their prototypes.",
    inquiryPrompts: [
      "How did clock accuracy influence astronomical tables?",
      "What energy sources were available to Taqi al-Din?",
      "How can we redesign a mechanism using modern materials?",
    ],
    takeHome:
      "Teams produce a build log with labelled diagrams and a maintenance plan for their timing device.",
  },
  {
    id: "mission-cartographers",
    title: "Reimagine the World with Katip Çelebi",
    eraId: "late-ottoman",
    focusScientistId: "katip-celebi",
    gradeBand: "Grades 9–12",
    duration: "1–2 class periods",
    drivingQuestion:
      "How did Katip Çelebi blend Islamic and European mapping practices, and how might we map our community using similar methods?",
    launchActivity:
      "Gallery walk comparing manuscript maps with printed editions from the Müteferrika press.",
    makerTask:
      "Create a layered community atlas that fuses qualitative interviews with geographic data points.",
    showcase:
      "Stage a \"map reveal\" where students justify design choices to peers acting as 18th-century printers.",
    inquiryPrompts: [
      "What features signal European influence in Çelebi's maps?",
      "How can maps include both narrative and quantitative data?",
      "Which present-day communities could benefit from a hybrid atlas?",
    ],
    takeHome:
      "Students publish a short cartographic reflection connecting their map to contemporary civic issues.",
  },
  {
    id: "mission-dna-repair",
    title: "Genome Guardians with Aziz Sancar",
    eraId: "republic",
    focusScientistId: "aziz-sancar",
    gradeBand: "Grades 11–12",
    duration: "3–4 class periods",
    drivingQuestion:
      "How can we model DNA repair pathways to explain everyday impacts of molecular biology research?",
    launchActivity:
      "Interactive case study: students trace UV damage through a cell and identify intervention points.",
    makerTask:
      "Prototype an analog or digital visualization (stop-motion, AR, or interactive slide deck) of nucleotide excision repair.",
    showcase:
      "Host a \"Citizen Science Expo\" where students pitch applications of DNA repair knowledge to public health challenges.",
    inquiryPrompts: [
      "What questions guided Sancar's Nobel-winning experiments?",
      "How do different types of radiation affect DNA?",
      "Which careers connect to DNA repair research today?",
    ],
    takeHome:
      "Teams create a community-facing FAQ sheet translating their findings for families or partner schools.",
  },
  {
    id: "mission-black-hole",
    title: "Imaging the Invisible with Feryal Özel",
    eraId: "republic",
    focusScientistId: "feryal-ozel",
    gradeBand: "Grades 10–12",
    duration: "2 class periods",
    drivingQuestion:
      "What data collaboration strategies made the Event Horizon Telescope image possible, and how can we emulate them?",
    launchActivity:
      "Students role-play telescope nodes analysing sample radio telescope data snippets to assemble a composite image.",
    makerTask:
      "Prototype a data-sharing protocol or dashboard that helps global teams synchronise observations.",
    showcase:
      "Conduct a stand-up meeting simulation where teams iterate on their dashboard based on peer feedback.",
    inquiryPrompts: [
      "What constraints limit observing a black hole?",
      "How do scientists divide roles across an international collaboration?",
      "Where can amateur astronomers contribute to big data projects?",
    ],
    takeHome:
      "Students produce a retrospective reflecting on teamwork norms inspired by Özel's research groups.",
  },
];

const PROJECT_BLUEPRINTS = [
  {
    id: "blueprint-mechanical-math",
    title: "Mechanical Timekeeper Remix",
    duration: "3–4 weeks",
    theme: "Engineering & Astronomy",
    inspirationScientistIds: ["taqi-al-din", "qadi-zada-al-rumi"],
    overview:
      "Students design and fabricate a timing device that improves data accuracy for a school-based observation lab.",
    steps: [
      "Research historical timing tools from Samarkand and Istanbul observatories.",
      "Sketch multiple mechanisms and run quick cardboard or CAD prototypes.",
      "Build a functional model (physical or programmable) and test timing precision.",
      "Document iterations and compare accuracy to historical benchmarks.",
    ],
    output:
      "Operational timing device showcased alongside a lab protocol that explains calibration and data use cases.",
    successCriteria: [
      "Device maintains consistent intervals within ±5% error across three trials.",
      "Design journal references at least two historical sources.",
      "Presentation articulates how the tool would have supported Islamic-era astronomers.",
    ],
    techTips: ["Laser cutter or 3D printer optional", "Microcontroller (e.g., micro:bit) for digital timing"],
  },
  {
    id: "blueprint-cartography",
    title: "Community Atlas Studio",
    duration: "2–3 weeks",
    theme: "Geography & Civic Design",
    inspirationScientistIds: ["katip-celebi", "ibrahim-muteferrika"],
    overview:
      "Learners create a print-ready atlas page that combines qualitative interviews with GIS or hand-drawn mapping techniques.",
    steps: [
      "Survey Katip Çelebi's and Müteferrika's map features to identify storytelling elements.",
      "Gather community data (interviews, surveys, archival photos) to layer onto a base map.",
      "Prototype layouts digitally and through collage to merge narrative and geographic data.",
      "Finalize the atlas page and write an artist statement connecting history to present needs.",
    ],
    output:
      "Bound classroom atlas featuring student spreads plus a teacher's guide for integrating into social studies.",
    successCriteria: [
      "Atlas spread includes at least three data layers and sourced imagery.",
      "Artist statement reflects on cultural exchange in mapping.",
      "Peer critique feedback incorporated into final revision.",
    ],
    techTips: ["GIS or story map software", "Design platforms like Canva or Adobe Express"],
  },
  {
    id: "blueprint-dna",
    title: "DNA Repair Media Lab",
    duration: "4 weeks",
    theme: "Biology & Science Communication",
    inspirationScientistIds: ["aziz-sancar"],
    overview:
      "Teams translate complex molecular biology concepts into multimedia explainers for younger audiences.",
    steps: [
      "Explore Sancar's lab notes and Nobel lectures to map key stages of nucleotide excision repair.",
      "Storyboard an age-appropriate narrative (comic, animation, podcast).",
      "Produce the media artifact, incorporating analogies and accurate visuals.",
      "Run a user test with peers or partner classes and iterate based on feedback.",
    ],
    output:
      "Media explainer distributed to feeder schools alongside a facilitator mini-lesson.",
    successCriteria: [
      "Explainer defines three core vocabulary terms in student-friendly language.",
      "Includes at least one real-world application of DNA repair science.",
      "User feedback prompts a documented iteration.",
    ],
    techTips: ["Stop-motion kits", "Audio editing tools like Audacity", "Animation platforms"],
  },
  {
    id: "blueprint-space-collab",
    title: "Global Telescope Network Challenge",
    duration: "3 weeks",
    theme: "Astrophysics & Data Science",
    inspirationScientistIds: ["feryal-ozel", "hipparchus-of-nicaea"],
    overview:
      "Students simulate an international telescope network, designing collaboration tools that coordinate observations and data analysis.",
    steps: [
      "Audit Event Horizon Telescope collaboration strategies and Hipparchus' cataloguing methods.",
      "Define roles (data engineer, observer, communicator) and write operating procedures.",
      "Develop a shared data dashboard or protocol and test with asynchronous teams.",
      "Host a retrospective to evaluate collaboration effectiveness.",
    ],
    output:
      "Collaboration playbook with dashboard screenshots, operating agreements, and improvement recommendations.",
    successCriteria: [
      "Playbook outlines communication cadences and data standards.",
      "Prototype demonstrates how data from three nodes is combined.",
      "Reflection connects historical practices to modern STEM careers.",
    ],
    techTips: ["Spreadsheets or low-code dashboards", "Version control or shared document platforms"],
  },
];

const CHAT_STARTER_PROMPTS = [
  "Which mission can I launch for astronomy students?",
  "Suggest a project inspired by Aziz Sancar.",
  "How did Ali Qushji argue that Earth rotates?",
  "Give me a quick classroom hook question.",
];

window.ATLAS_DATA = {
  eras: ERA_DEFINITIONS,
  scientists: SCIENTISTS,
  timelineEvents: TIMELINE_EVENTS,
  discoveryMissions: DISCOVERY_MISSIONS,
  projectBlueprints: PROJECT_BLUEPRINTS,
  chatPrompts: CHAT_STARTER_PROMPTS,
};

