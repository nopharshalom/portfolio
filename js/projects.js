/* =========================================================
   YOUR PROJECTS: edit this file to change the whole site.
   - Entries with featured: true become the records on the home page (in this order).
   - Every entry appears on the Case Studies page, grouped by category.
   - Entries with placeholder: true are empty slots for new case studies:
     fill in the text, remove "placeholder: true", and add the write-up
     to js/work-data.js under the same slug.
   - color = sleeve, label = record label, ink = text on the sleeve,
     art = doodle on the sleeve (see window.ART below).
   ========================================================= */
window.PROJECTS = [
  {
    slug: "brickbeats",
    num: "01",
    title: "Brick Beats",
    fullTitle: "Brick Beats with Maestro MIMI",
    subtitle: "a LEGO music game led by a robot conductor",
    summary: "A tangible LEGO music game where middle school students compose together, and Maestro MIMI, a Reachy Mini robot dressed as a conductor, reads their bricks, plays them back and reacts.",
    category: "Newest · 2026",
    tags: ["newest · 2026"],
    color: "#4A6FA5",
    label: "#FFFFFF",
    ink: "#FFFFFF",
    art: "robot",
    cover: "assets/work/brickbeats/01.webp",
    featured: true,
    blurb: "Brick Beats turns **a LEGO baseplate into a music score** and a Reachy Mini robot into **Maestro MIMI, a conductor**. Four students compose a row of music together, one measure each, and MIMI reads the bricks with its head camera, plays the row back and reacts to it. After three rounds MIMI plays the whole twelve-measure song and dances. I designed and built everything, from the game and the robot's behavior to the laser-cut costume, and tested it with middle school students at a K-12 event."
  },
  {
    slug: "stylusstudio",
    num: "02",
    title: "Stylus Studio",
    fullTitle: "Stylus Studio: Surface-based Interaction in AR for Music Mixing",
    subtitle: "drawing music controls on a real desk in AR",
    summary: "On a Meta Quest 3, a Logitech MX Ink stylus turns an ordinary desk into a controller for Ableton Live: pressure sets precision, haptics confirm each stroke, and the desk becomes both display and mixer.",
    category: "Newest · 2026",
    tags: ["newest · 2026"],
    color: "#5C3A21",
    label: "#D9C3A0",
    ink: "#F4EDE1",
    art: "pen",
    cover: "assets/work/stylusstudio/01.webp",
    featured: true,
    blurb: "Stylus Studio explores using a 6DoF stylus to turn **an ordinary desk into an input surface** for creative tools, with augmented reality control of Ableton Live as the test case. On a Meta Quest 3, an MX Ink stylus draws parameter values on the real desk, where **pressure sets precision and haptics confirm each stroke**. Track levels and an XY effects pad sit on the same surface, making the desk both display and controller."
  },
  {
    slug: "agentir",
    num: "03",
    title: "AgentIR",
    fullTitle: "AgentIR: Asking Better Questions to Find a Photo",
    subtitle: "chat-based image search that finds your photo sooner",
    summary: "With Usman Ali and Kenechukwu Okoroafor, I rebuilt a chat-based image retrieval system with open-weight models, found where its question loop loses the target, and got users to their image sooner.",
    category: "Newest · 2026",
    tags: ["newest · 2026"],
    color: "#FFFFFF",
    label: "#4A6FA5",
    ink: "#3B2618",
    art: "chart",
    cover: "assets/work/agentir/01.webp",
    featured: true,
    blurb: "Chat-based image retrieval finds the photo you have in mind by asking you questions, but every question costs time and attention. We rebuilt PlugIR as AgentIR, a modular open-weight system that lets us change one part at a time, found the three places where its question loop loses information about the target, and showed that choosing better evidence images reaches the target sooner."
  },
  {
    slug: "stayswitch",
    num: "04",
    title: "Stay/Switch",
    fullTitle: "Stay/Switch",
    subtitle: "**stay on your train, or switch?**",
    summary: "With Rahul Devasia and Haoyang Song, a background decision companion for NYC subway commuters: when a disruption hits, one alert tells you whether to stay on your train or switch.",
    category: "Newest · 2026",
    tags: ["newest · 2026"],
    color: "#D9C3A0",
    label: "#5C3A21",
    ink: "#3B2618",
    art: "subway",
    cover: "assets/work/stayswitch/01.webp",
    featured: true,
    blurb: "Stay/Switch runs alongside Google Maps, so it isn't another navigation app. It watches your usual subway route, and when a disruption hits, it answers one question: stay on your train, or switch? It only alerts you when switching clearly beats staying, explains why and how much time you'd save, and lets you decide with a swipe."
  },
  {
    slug: "longway",
    num: "05",
    title: "The Long Way",
    fullTitle: "The Long Way to the Doctor",
    subtitle: "a data story about reaching care uptown",
    summary: "A StoryMap with Viha Srinivas on how steep hills, stair-only subway stations and slow streets make it harder to reach medical care in Manhattan's Community District 9.",
    category: "Newest · 2026",
    tags: ["newest · 2026"],
    color: "#2F4C78",
    label: "#9DB4D3",
    ink: "#FFFFFF",
    art: "pin",
    cover: "assets/work/longway/01.webp",
    featured: true,
    blurb: "In Manhattan's Community District 9, **steep hills, stations with only stairs, and slow streets** can make it harder to reach medical care. We walked the district, mapped slope, station access, disability rates and bus speeds, and followed one fictional rider's trip to an appointment to show where the system breaks down."
  },
  {
    slug: "beats",
    num: "06",
    title: "Beats at Apple",
    fullTitle: "UX/UI Design at Beats, Apple",
    subtitle: "a summer with the Beats hardware team",
    summary: "User Experience Designer intern at Apple, Summer 2026: UX/UI design for Beats products alongside the Beats hardware team in Culver City.",
    category: "Newest · 2026",
    tags: ["newest · 2026"],
    color: "#4A6FA5",
    label: "#FFFFFF",
    ink: "#FFFFFF",
    art: "headphones",
    cover: "assets/work/beats/01.webp",
    featured: true,
    blurb: "In Summer 2026 I was a User Experience Designer intern at Apple, working with the Beats hardware team in Culver City, California. I contributed to UX/UI design for Beats products, from animations and graphics in the Beats app to early-stage research and prototypes. Most of the work is confidential, so this case study stays high level."
  },
  {
    slug: "gesturetrack",
    num: "07",
    title: "GestureTrack",
    fullTitle: "GestureTrack",
    subtitle: "music through hand-based interaction",
    summary: "Designed GestureTrack, a hand-gesture controlled music system inspired by Imogen Heap’s MiMU glove, enabling real-time remixing of song stems through intuitive, contactless interaction.",
    category: "Computer Vision / Virtual Reality",
    tags: ["computer vision / virtual reality"],
    color: "#4A6FA5",
    label: "#FFFFFF",
    ink: "#FFFFFF",
    art: "hand",
    cover: "assets/work/covers/02.webp",
    featured: false,
    blurb: "Inspired by Imogen Heap’s MiMU glove, I created GestureTrack, a gesture-controlled music system that lets users remix songs in real time using hand movements. By mapping thumb-to-finger touches to different audio stems, users can explore the layered structure of songs in an intuitive, performative way. The project focuses on expressive, contactless interaction, offering a glimpse into how music is built."
  },
  {
    slug: "navigatenyc",
    num: "08",
    title: "NavigateNYC",
    fullTitle: "NavigateNYC",
    subtitle: "audio-first subway wayfinding",
    summary: "Developed NavigateNYC, an accessibility-focused subway navigation concept that delivers audio-first guidance with optional haptics to support blind and low-vision riders throughout the subway journey.",
    category: "Implemented Interfaces",
    tags: ["implemented interfaces"],
    color: "#2F4C78",
    label: "#9DB4D3",
    ink: "#FFFFFF",
    art: "subway",
    cover: "assets/work/covers/08.webp",
    featured: false,
    blurb: "Developed NavigateNYC, a multimodal subway navigation concept focused on improving orientation and wayfinding for blind and low-vision riders. The system provides step-by-step, contextual audio guidance with optional haptic support to help users find platforms, board trains, and exit stations with confidence. Through iterative prototyping and mentor feedback, the project prioritizes audio-first navigation, personalization, and reduced cognitive load in complex transit environments."
  },
  {
    slug: "skylinespeaker",
    num: "09",
    title: "Skyline Speaker",
    fullTitle: "Skyline Speaker: Interactive Music Installation",
    subtitle: "music you can see",
    summary: "Designed an interactive NYC skyline installation that plays songs from QR codes while projecting album art and translating its dominant colors into synchronized LED lighting effects.",
    category: "3D Prototyping",
    tags: ["3d prototyping"],
    color: "#D9C3A0",
    label: "#5C3A21",
    ink: "#3B2618",
    art: "skyline",
    cover: "assets/work/covers/13.webp",
    featured: false,
    blurb: "Prototyped an interactive installation inspired by the NYC skyline that transforms music into a multisensory experience. Built with laser-cut acrylic and wood structures, computer vision, Raspberry Pi, and real-time color extraction, the project explores how sound, light, and physical space can merge into a cohesive, playful musical interaction."
  },
  {
    slug: "planetflip",
    num: "10",
    title: "PlanetFlip",
    fullTitle: "WhereItGoes kids App",
    subtitle: "where it goes: a waste-sorting app",
    summary: "Collaborated with two San Diego nonprofits to design an educational web app that teaches proper waste sorting to K–8 students, promoting sustainability in underserved communities.",
    category: "Implemented Interfaces",
    tags: ["implemented interfaces"],
    color: "#4A6FA5",
    label: "#FFFFFF",
    ink: "#FFFFFF",
    art: "recycle",
    cover: "assets/work/covers/10.webp",
    featured: false,
    blurb: "Collaborated with two San Diego-based environmental nonprofits, PlanetFlip and I Love a Clean San Diego, to create an educational web application that teaches elementary and middle school students about proper waste sorting. The goal was to promote sustainability through an engaging and accessible learning tool, especially for communities with limited access to environmental education."
  },
  {
    slug: "talktoher",
    num: "11",
    title: "Talk to Her",
    fullTitle: "Talk to Her - Virtual Reality Song Visualizer",
    subtitle: "a VR song visualizer",
    summary: "Designed a solo virtual world in Unity that responds to music’s instrumental layers, deepening immersion through reactive visuals and storytelling.",
    category: "Implemented Interfaces",
    tags: ["implemented interfaces"],
    color: "#FFFFFF",
    label: "#4A6FA5",
    ink: "#3B2618",
    art: "headset",
    cover: "assets/work/covers/12.webp",
    featured: false,
    blurb: "Designed a solo virtual world experience centered around music immersion. Developed an environment that reacts to the emotional tone and layered instrumentation of the song, using lighting, particle effects, and visual cues to reflect shifts in sound. Built as part of the Maveric Studio Garage Startup Program and using Unity, the project explores how virtual spaces can deepen emotional connection to music through interactive, enhanced storytelling."
  },
  {
    slug: "xrinteraction",
    num: "12",
    title: "XR Interaction",
    fullTitle: "H-Simple-Create & H-Sphere-Select (XR Interaction Prototypes)",
    subtitle: "XR creation & selection prototypes",
    summary: "Created two Unity XR prototypes for object creation and multi-selection. H-Create handles shape instantiation and menu logic, while H-Sphere-Select enables multi-object selection with custom collider and controller alignment adjustments.",
    category: "Computer Vision / Virtual Reality",
    tags: ["computer vision / virtual reality"],
    color: "#5C3A21",
    label: "#D9C3A0",
    ink: "#F4EDE1",
    art: "headset",
    cover: "assets/work/covers/03.webp",
    featured: false,
    blurb: "Built two Unity XR prototypes exploring object creation and selection workflows inspired by Gravity Sketch. H-Create introduces shape creation, duplication, and deletion, overcoming challenges in menu integration and trigger conflict resolution. H-Sphere-Select extends XR Interaction Toolkit to support multi-object selection with a spherical interactor, addressing collider detection and controller alignment for precise interaction."
  },
  {
    slug: "sentimentanalysis",
    num: "13",
    title: "Sentiment Analysis",
    fullTitle: "Semi-Supervised Sentiment Analysis",
    subtitle: "semi-supervised text classification",
    summary: "Implemented a semi-supervised sentiment classification pipeline using confidence-based self-training to improve F1 performance by leveraging unlabeled text data.",
    category: "Machine Learning",
    tags: ["machine learning"],
    color: "#FFFFFF",
    label: "#4A6FA5",
    ink: "#3B2618",
    art: "chart",
    cover: "assets/work/covers/04.webp",
    featured: false,
    blurb: "Implemented a semi-supervised sentiment classification pipeline that using self-training to improve model performance using both labeled and unlabeled text data. Established supervised baselines with TF-IDF and GloVe features, evaluated multiple classifiers, and iteratively applied confidence-based pseudo-labeling with Logistic Regression. The approach demonstrated measurable F1-score improvements by selectively incorporating high-confidence unlabeled samples."
  },
  {
    slug: "pneumonia",
    num: "14",
    title: "Pneumonia Detection",
    fullTitle: "Pneumonia Detection from Chest X-Ray Images",
    subtitle: "CNNs for chest X-rays",
    summary: "Built a CNN-based pneumonia detection system for chest X-rays, achieving over 0.90 AUC through contrast enhancement, class-weighted training, and model ensembling on an imbalanced dataset.",
    category: "Machine Learning",
    tags: ["machine learning"],
    color: "#D9C3A0",
    label: "#5C3A21",
    ink: "#3B2618",
    art: "chart",
    cover: "assets/work/covers/06.webp",
    featured: false,
    blurb: "Developed a deep learning pipeline for pneumonia detection from chest X-ray images using the RSNA dataset. Evaluated the impact of CLAHE preprocessing, data augmentation, class-weighted loss, and multiple CNN architectures (ResNet50, DenseNet121, VGG16). Achieved over 85% accuracy and 0.90 AUC, with an ensemble of top models improving prediction stability and reliability on this imbalanced medical imaging task."
  },
  {
    slug: "gotbottles",
    num: "15",
    title: "Got Bottles?",
    fullTitle: "Got Bottles? Interactive Kiosk",
    subtitle: "an interactive recycling kiosk",
    summary: "Developed an interactive recycling kiosk at UC San Diego to promote sustainable habits through an intuitive and engaging user experience.",
    category: "Implemented Interfaces",
    tags: ["implemented interfaces"],
    color: "#5C3A21",
    label: "#D9C3A0",
    ink: "#F4EDE1",
    art: "recycle",
    cover: "assets/work/covers/11.webp",
    featured: false,
    blurb: "Developed an interactive recycling kiosk aimed at promoting environmental responsibility among UC San Diego students by making recycling more engaging, intuitive, and convenient. The project focused on improving recycling habits by creating a positive and motivating experience, encouraging students to return to the kiosk and embrace sustainable behaviors."
  },
  {
    slug: "hollywood",
    num: "16",
    title: "Hollywood Bowl",
    fullTitle: "Hollywood Bowl Memento",
    subtitle: "a laser-cut concert memento",
    summary: "Designed a layered wood and acrylic memento inspired by the Hollywood Bowl, using laser-cut prototypes to capture the venue’s arches, lighting, and the emotional impact of the live concert experience.",
    category: "3D Prototyping",
    tags: ["3d prototyping"],
    color: "#2F4C78",
    label: "#9DB4D3",
    ink: "#FFFFFF",
    art: "arches",
    cover: "assets/work/covers/15.webp",
    featured: false,
    blurb: "Created a layered wood and acrylic memento inspired by a live concert at the Hollywood Bowl, capturing the venue’s iconic arches and dynamic lighting. Iterated from an initial flat wood design to a more dimensional structure with engraved text and patterns, using laser-cut prototypes to refine form and feel. The final piece aimed to evoke the architectural elegance and emotional impact of the live orchestra experience."
  },
  {
    slug: "wayfarer",
    num: "17",
    title: "Wayfarer",
    fullTitle: "Wayfarer Travel App",
    subtitle: "group travel made easy",
    summary: "Designed Wayfarer, an AI-driven platform that simplifies group travel by integrating scheduling, budgeting, and real-time itinerary planning into one seamless experience.",
    category: "UI Re/Design",
    tags: ["ui re/design"],
    color: "#4A6FA5",
    label: "#FFFFFF",
    ink: "#FFFFFF",
    art: "plane",
    cover: "assets/work/covers/16.webp",
    featured: false,
    blurb: "Designed Wayfarer, an AI-powered platform that streamlines group travel by integrating scheduling, budgeting, and itinerary planning into one cohesive tool. Addressed common challenges such as coordinating preferences and managing expenses. Wayfarer suggests optimal travel dates, recommends activities, and automatically tracks and splits costs to reduce stress and enhance the travel experience."
  },
  {
    slug: "blueprint",
    num: "18",
    title: "BluePrint",
    fullTitle: "BluePrint Website Redesign",
    subtitle: "lawyer library UI redesign",
    summary: "Redesigned the Blueprint website to enhance document navigation, searchability, and usability through user-informed features like tags, folders, and annotation tools.",
    category: "UI Re/Design",
    tags: ["ui re/design"],
    color: "#5C3A21",
    label: "#D9C3A0",
    ink: "#F4EDE1",
    art: "doc",
    cover: "assets/work/covers/17.webp",
    featured: false,
    blurb: "Redesigned the Blueprint website to streamline navigation, improve document organization, and enhance usability for legal professionals. Introduced features like tag filtering, folder grouping, and an optimized document view with better search and annotation tools. Informed by user testing with Cooley staff, the new design supports faster onboarding and more efficient workflows."
  },
  {
    slug: "llms",
    num: "19",
    title: "LLMs & Meaning",
    fullTitle: "Are LLMS sensitive to Selectional Restrictions ?",
    subtitle: "do LLMs notice when meaning breaks?",
    summary: "Tested GPT-2’s sensitivity to semantic mismatches using surprisal analysis to explore how language models process meaning in minimal sentence pairs.",
    category: "Data Visualization",
    tags: ["data visualization"],
    color: "#FFFFFF",
    label: "#4A6FA5",
    ink: "#3B2618",
    art: "chart",
    cover: "assets/work/covers/18.webp",
    featured: false,
    blurb: "Conducted a lab experiment using GPT-2 to test its sensitivity to semantic violations in minimal sentence pairs. Used Python and the transformers library to measure surprisal values when verbs were followed by either plausible or implausible objects. The goal was to examine whether GPT-2 detects these semantic mismatches, offering insight into how language models process meaning."
  },
  {
    slug: "wildfires",
    num: "20",
    title: "Wildfire Risk",
    fullTitle: "Wildfire Risk Vs. Home Insurance Rates Across California Zip Codes",
    subtitle: "wildfire risk vs. home insurance",
    summary: "Analyzed how wildfire risk affects home insurance rates across California, revealing pricing disparities and coverage gaps in high-risk zip codes.",
    category: "Data Visualization",
    tags: ["data visualization"],
    color: "#D9C3A0",
    label: "#5C3A21",
    ink: "#3B2618",
    art: "chart",
    cover: "assets/work/covers/19.webp",
    featured: false,
    blurb: "Analyzed the relationship between wildfire risk and home insurance rates across California zip codes. Investigated how increased wildfire activity, driven by drought and high winds, has impacted insurance pricing and availability. The project aimed to determine whether wildfire risk directly influences rate disparities across regions."
  }
];

/* Little doodles printed on each record sleeve (viewBox 0 0 100 100). */
window.ART = {
  hand: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M32 92V58q0-8 7-8V27q0-6 5-6t5 6v20V19q0-6 5-6t5 6v28V23q0-6 5-6t5 6v29V36q0-6 5-6t5 6v28q0 28-24 28z"/><path d="M12 30q-6 10 0 20M5 24q-10 16 0 32"/><path d="M88 14q8 8 4 18"/></svg>`,
  subway: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 72h84M8 80h84"/><rect x="22" y="26" width="56" height="40" rx="9"/><path d="M22 46h56"/><circle cx="35" cy="57" r="3"/><circle cx="65" cy="57" r="3"/><path d="M30 34h16M54 34h16"/><path d="M84 18q6 6 0 12M90 13q10 11 0 22"/></svg>`,
  skyline: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 88h88"/><path d="M12 88V54h14v34M26 88V38h12v50M38 88V20l7-10 7 10v68M52 88V46h16v42M68 88V58h20v30"/><path d="M44 30v4M44 44v4M44 58v4M31 50v3M58 56v3"/><path d="M76 20v14a4 4 0 1 1-3-4M88 14v14a4 4 0 1 1-3-4M76 20l12-6"/></svg>`,
  recycle: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M26 34h48l-5 54H31z"/><path d="M20 34h60M40 34v-8h20v8"/><path d="M42 46v32M58 46v32"/><path d="M70 22q14-14 22 4-10 6-22-4z"/><path d="M82 20q-8 4-14 3"/></svg>`,
  headset: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 40q0-8 8-8h60q8 0 8 8v18q0 8-8 8H64l-8-9h-12l-8 9H20q-8 0-8-8z"/><path d="M12 46H6M88 46h6"/><path d="M28 24q22-14 44 0"/><path d="M30 80q20 10 40 0M38 88q12 5 24 0"/></svg>`,
  chart: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 10v78h80"/><path d="M24 74V56M40 74V40M56 74V48M72 74V26"/><path d="M20 46l18-14 16 8 22-22"/><path d="M68 16h9v9"/></svg>`,
  arches: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 84q42-74 84 0"/><path d="M20 84q30-52 60 0"/><path d="M32 84q18-30 36 0"/><path d="M4 88h92"/><path d="M50 12v8M30 18l4 7M70 18l-4 7"/></svg>`,
  plane: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 52l78-30-22 62-14-24-24 10 6-16z"/><path d="M52 60l36-38"/><path d="M8 82q14-10 28-2t30 0"/><circle cx="20" cy="22" r="4"/><circle cx="34" cy="16" r="3"/></svg>`,
  doc: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10h40l18 18v62H22z"/><path d="M62 10v18h18"/><path d="M32 44h36M32 56h36M32 68h22"/><circle cx="70" cy="74" r="9"/><path d="M77 81l9 9"/></svg>`,
  robot: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M30 34q20-14 40 0v22q-20 10-40 0z"/><circle cx="41" cy="44" r="6"/><circle cx="59" cy="44" r="6"/><path d="M47 44h6"/><path d="M38 18l6 14M62 18l-6 14"/><path d="M28 64q22 12 44 0l4 24H24z"/><path d="M44 70l6 5 6-5-6-4z"/><path d="M80 60l12-22"/></svg>`,
  pen: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M66 10l14 14-44 44-18 4 4-18z"/><path d="M58 18l14 14"/><path d="M8 88q10-10 20-2t20-2 20 2 24-4"/><path d="M12 72v6M20 66v12M28 70v8"/></svg>`,
  pin: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M50 82Q24 52 24 36a26 26 0 0 1 52 0q0 16-26 46z"/><circle cx="50" cy="36" r="9"/><path d="M10 90q20-8 40 0t40 0"/><path d="M14 70l14-6M72 64l14 6"/></svg>`,
  headphones: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 62V50a30 30 0 0 1 60 0v12"/><rect x="14" y="56" width="16" height="28" rx="7"/><rect x="70" y="56" width="16" height="28" rx="7"/><path d="M40 70q10 8 20 0"/><path d="M8 30l8 4M92 30l-8 4M50 6v8"/></svg>`,
  star: `<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M50 8l11 26 28 3-21 18 7 28-25-15-25 15 7-28-21-18 28-3z"/><path d="M41 52q9 8 18 0"/><circle cx="42" cy="44" r="1.5"/><circle cx="58" cy="44" r="1.5"/></svg>`
};

/* Builds one record (sleeve + vinyl) as HTML. Used on several pages.
   opts.photo: use the project's cover photo, shrink-wrapped, instead of the doodle sleeve. */
window.recordMarkup = function (p, opts) {
  opts = opts || {};
  return `
    <span class="disc"><span class="disc-inner"></span></span>
    ${opts.photo && p.cover ? `
    <span class="sleeve sketch has-photo">
      <span class="sleeve-photo" style="background-image:url('${p.cover}')"></span>
      <span class="sleeve-sticker">${p.num} · ${p.title}</span>
      <span class="shrink-wrap"></span>
    </span>` : `
    <span class="sleeve sketch">
      <span class="sleeve-num">${p.num}</span>
      <span class="sleeve-art">${window.ART[p.art] || ""}</span>
      <span class="sleeve-title">${p.title}</span>
    </span>`}
    ${opts.caption ? `<span class="record-caption">${p.title}<small>${p.subtitle}</small></span>` : ""}`;
};

window.styleRecord = function (el, p) {
  el.style.setProperty("--c", p.color);
  el.style.setProperty("--lc", p.label);
  el.style.setProperty("--tc", p.ink);
};
