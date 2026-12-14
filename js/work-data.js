/* Generated from the content of nopharshalom.framer.website. Edit freely. */
/* The write-up for each case study, keyed by slug. Blocks: h (heading), p, list, img, gallery, video, link. */
window.CASE_CONTENT = {
 "gesturetrack": [
  {
   "t": "p",
   "text": "GestureTrack is an interactive music system I built that allows users to remix songs in real time using nothing but their hands. Designed as an observant system using a Raspberry Pi, webcam, and speaker, GestureTrack blends machine vision with music control to turn passive listening into an embodied, expressive experience."
  },
  {
   "t": "p",
   "text": "Inspired by Imogen Heap’s MiMU gloves, I used hand tracking to map intuitive finger gestures to individual song stems: vocals, drums, bass, melody, and full mix, allowing users to explore music structure without physical controllers or touch."
  },
  {
   "t": "video",
   "src": "assets/work/gesturetrack/02.mp4"
  },
  {
   "t": "p",
   "text": "This video demonstrates the use of all the gestures, including skipping to the next song on"
  },
  {
   "t": "p",
   "text": "Ribs by Lorde and Back to Black by Amy Winehouse"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "**Music playback is typically passive:** listeners hear the final mix but rarely engage with the layers that shape a song. Many existing remixing tools rely on specialized hardware or complex interfaces, which limits accessibility and spontaneity."
  },
  {
   "t": "p",
   "text": "How can I design an observant, contact-free system that responds to human movement and enables expressive music remixing through natural gestures?"
  },
  {
   "t": "h",
   "text": "Concept & Motivation"
  },
  {
   "t": "p",
   "text": "GestureTrack grew out of my interest in observant systems where interfaces that perceive, interpret, and respond to human behavior in real time. As a lifelong musician and designer, I wanted to build something that feels alive: attentive, intuitive, and responsive to expression rather than explicit commands."
  },
  {
   "t": "p",
   "text": "By combining simple hardware with computer vision, I explored how creativity emerges when hardware, software, and artistic intent collide. GestureTrack listens to motion and responds with music, creating a playful dialogue between the user and the sound."
  },
  {
   "t": "p",
   "text": "I built GestureTrack using:"
  },
  {
   "t": "list",
   "items": [
    "Raspberry Pi 5 as the core computing unit",
    "Webcam and speaker for real-time input and audio output",
    "Google MediaPipe for open-source hand tracking",
    "Python for gesture recognition and audio control"
   ]
  },
  {
   "t": "p",
   "text": "For each song, I selected layered, musical track and split them into stems (full, vocals, drums, bass, other) using BandLab. Finger-to-thumb contact dynamically activates or mutes stems while preserving seamless playback."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/gesturetrack/03.webp",
     "w": 400,
     "h": 301
    },
    {
     "t": "img",
     "src": "assets/work/gesturetrack/04.webp",
     "w": 1600,
     "h": 1374
    },
    {
     "t": "img",
     "src": "assets/work/gesturetrack/05.webp",
     "w": 631,
     "h": 597
    }
   ]
  },
  {
   "t": "h",
   "text": "Interaction Design"
  },
  {
   "t": "p",
   "text": "Each hand gesture corresponds to a musical action and was designed to be memorable, expressive, and easy to perform."
  },
  {
   "t": "p",
   "text": "Gesture Mapping Logic:"
  },
  {
   "t": "list",
   "items": [
    "🖐️ Open Palm → Plays full mix",
    "🤏 Thumb + Index → Vocals",
    "👌 Thumb + Middle → Drums",
    "🤙 Thumb + Ring → Bass",
    "🤟 Thumb + Pinky → Other instruments",
    "✊ Closed Fist → Skip to next song"
   ]
  },
  {
   "t": "p",
   "text": "The system responds continuously rather than in discrete steps, allowing users to fluidly remix tracks as they move."
  },
  {
   "t": "video",
   "src": "assets/work/gesturetrack/06.mp4"
  },
  {
   "t": "p",
   "text": "This video demonstrates the use of all the gestures on Borderline by Tame Impala"
  },
  {
   "t": "link",
   "href": "https://github.com/nopharshalom/Interactive-Lab-Hub/tree/Fall2025/Lab%205#part-d",
   "text": "Here"
  }
 ],
 "navigatenyc": [
  {
   "t": "p",
   "text": "An accessibility-first subway navigation system for blind and low-vision riders"
  },
  {
   "t": "p",
   "text": "NavigateNYC is a conceptual wayfinding system designed to support blind and low-vision riders through the full NYC subway journey, from platform navigation to exit orientation. The project explores how audio-first guidance, optional haptics, and contextual instructions can reduce disorientation in complex, noisy transit environments."
  },
  {
   "t": "h",
   "text": "NavigateNYC short video demonstration"
  },
  {
   "t": "video",
   "src": "assets/work/navigatenyc/02.mp4"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "NYC subway stations are highly variable in layout and rely heavily on visual signage. For BLV riders, this creates frequent moments of uncertainty, especially when finding platforms, aligning with train doors, and orienting themselves after exiting a station."
  },
  {
   "t": "p",
   "text": "**This project asked:** How might we design a navigation system that supports independence and confidence without relying on visual cues?"
  },
  {
   "t": "h",
   "text": "What We Designed"
  },
  {
   "t": "p",
   "text": "A state-based navigation experience embedded within the MTA app ecosystem, using hands-free, multimodal guidance."
  },
  {
   "t": "p",
   "text": "Core Journey States"
  },
  {
   "t": "list",
   "items": [
    "Trip Setup - Voice or text destination input with customizable settings",
    "Station Navigation - Platform finding, boarding orientation, and positioning",
    "Exit Finder - Clear exit guidance with orientation and street context",
    "Journey Complete - Confirmation and next-step direction"
   ]
  },
  {
   "t": "h",
   "text": "Key Design Decisions"
  },
  {
   "t": "p",
   "text": "Audio-first by default, with optional haptic reinforcement"
  },
  {
   "t": "list",
   "items": [
    "Removed seat-finding after user feedback showed low real-world value",
    "Replaced micro-steps with context-rich instructions (“stairs ahead,” “facing east”)",
    "Used feet and body-relative language instead of abstract measurements",
    "Prioritized customization during onboarding to support diverse preferences"
   ]
  },
  {
   "t": "h",
   "text": "User Understanding & Needs Analysis"
  },
  {
   "t": "p",
   "text": "As part of our broader work in inclusive and human-centered design, this case study grounded later prototyping and system design decisions in real user needs. We conducted an in-depth analysis of the lived experiences of blind and low-vision users through the work of public speaker and content creator Molly Burke."
  },
  {
   "t": "p",
   "text": "Using over a decade of her videos, interviews, and audience discussions, our team synthesized real-world accessibility challenges to identify gaps in everyday systems and technologies. Molly’s vision loss, caused by retinitis pigmentosa, limits depth perception and detail, making spatial orientation, travel, and spontaneous activities particularly difficult. While assistive technologies like Apple’s VoiceOver play a critical role in her independence, many barriers stem from fragmented systems rather than a lack of tools."
  },
  {
   "t": "p",
   "text": "Recurring pain points included inconsistent airline processes for traveling with a guide dog, limited real-time spatial feedback, the added time and cost of securing companion access, misuse of accessible parking, and persistent accessibility gaps in online shopping. This analysis highlighted the “disability tax” as both financial and time-based, reinforcing the importance of designing from the social model of disability."
  },
  {
   "t": "p",
   "text": "This work strengthened our ability to translate qualitative research into actionable design insights and directly informed the accessibility-first decisions made in later prototyping and interaction design projects."
  },
  {
   "t": "img",
   "src": "assets/work/navigatenyc/03.webp",
   "w": 1600,
   "h": 905
  },
  {
   "t": "h",
   "text": "Vertical Prototype Focus"
  },
  {
   "t": "p",
   "text": "To validate real-time usability, we deepened one core flow: platform and exit navigation."
  },
  {
   "t": "p",
   "text": "We explored three guidance modes:"
  },
  {
   "t": "list",
   "items": [
    "Audio-only (default)",
    "Audio + tones (optional, customizable)",
    "Audio + haptics (directional reinforcement inspired by Apple Maps)"
   ]
  },
  {
   "t": "p",
   "text": "Each mode was designed to be learnable, redundant, and adaptable to environmental noise and motion."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/navigatenyc/04.webp",
     "w": 845,
     "h": 762
    },
    {
     "t": "img",
     "src": "assets/work/navigatenyc/05.webp",
     "w": 1780,
     "h": 338
    }
   ]
  },
  {
   "t": "h",
   "text": "Iteration Through Feedback"
  },
  {
   "t": "p",
   "text": "Early concepts grew out of an initial exploration of accessible ID scanning, where we first experimented with using haptics and beep tones to communicate direction and system status. As the project shifted into transit navigation, these interaction ideas carried over into features such as seat-finding on trains and highly granular, step-by-step instructions. Testing with blind and low-vision users revealed that this level of detail added cognitive load without providing meaningful value. Riders cared far more about understanding their orientation and reaching the correct exit safely."
  },
  {
   "t": "p",
   "text": "Based on this feedback, we removed seat-finding entirely and reframed guidance from micro-instructions like “walk **10 feet**” to context-rich, body-relative language such as “stairs ahead on your left.” This change significantly improved clarity, reduced mental effort, and increased user confidence during walkthroughs."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/navigatenyc/06.webp",
     "w": 1600,
     "h": 1007
    },
    {
     "t": "img",
     "src": "assets/work/navigatenyc/07.webp",
     "w": 1328,
     "h": 376
    },
    {
     "t": "img",
     "src": "assets/work/navigatenyc/08.webp",
     "w": 1600,
     "h": 302
    }
   ]
  },
  {
   "t": "h",
   "text": "Impact & Learning"
  },
  {
   "t": "p",
   "text": "Shifted from feature-driven design to need-driven accessibility"
  },
  {
   "t": "list",
   "items": [
    "Learned that orientation and exit clarity matter more than seat availability",
    "Saw how multimodality only works when signals are intuitive and consistent",
    "Gained experience translating abstract accessibility goals into concrete system states"
   ]
  },
  {
   "t": "p",
   "text": "This project significantly deepened my understanding of inclusive navigation design, observant systems, and accessibility as a systems problem, not just a UI problem."
  },
  {
   "t": "h",
   "text": "Why It Matters"
  },
  {
   "t": "p",
   "text": "NavigateNYC deepened our understanding of accessibility as a systems-level design challenge rather than a simple UI checklist. Through iteration and real user feedback, we learned that multimodal interaction must be carefully balanced to reduce cognitive load while remaining flexible to individual needs. The project reframes transit navigation as a context-aware, personalized experience instead of a one-size-fits-all map, showing how thoughtful, user-centered design can meaningfully improve independence and confidence for underserved riders without relying on heavy technical infrastructure."
  }
 ],
 "skylinespeaker": [
  {
   "t": "p",
   "text": "My big idea was to create an interactive installation resembling the New York City skyline. When a user scans a QR code of a song, the system plays the song over speakers, projects the album cover onto a building, and samples its dominant colors to create synchronized LED light pulses illuminating the building interiors."
  },
  {
   "t": "video",
   "src": "assets/work/skylinespeaker/02.mp4"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "Interactive music experiences often lack tangible, immersive ways to visualize songs and album art. My team’s goal:\nHow might we transform listening into a multi-sensory, playful experience using physical installations, music, and light?"
  },
  {
   "t": "h",
   "text": "Big Idea"
  },
  {
   "t": "list",
   "items": [
    "Interactive skyline installation that merges music, visuals, and lighting",
    "Users scan a song QR code → album cover projected on a building → LEDs pulse in dominant colors → song plays on speakers",
    "Designed to create a fun, engaging, and visually dynamic experience"
   ]
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/skylinespeaker/03.webp",
     "w": 1800,
     "h": 1008
    },
    {
     "t": "img",
     "src": "assets/work/skylinespeaker/04.webp",
     "w": 1800,
     "h": 953
    }
   ]
  },
  {
   "t": "p",
   "text": "Buildings & Base"
  },
  {
   "t": "list",
   "items": [
    "Designed using makeabox.io, exported to Illustrator, cut with Trotec on acrylic & wood",
    "**Iterative trial-and-error:** adjusting material thickness and base slots for proper fit",
    "Built modular design to fit acrylic buildings onto wooden base"
   ]
  },
  {
   "t": "p",
   "text": "Input → Output Workflow"
  },
  {
   "t": "list",
   "items": [
    "**QR Code → Song Info:** CV2 detects song QR code → YouTube URL → album cover image",
    "**Song → Speaker:** Flask server receives URL from Raspberry Pi → plays song via Bluetooth-connected speaker",
    "**Song → Pi Screen:** YouTube thumbnail converted to PIL Image → displayed on Pi screen",
    "**Song Album → LED Lights:** Extract dominant colors → set LED colors → synchronized lighting"
   ]
  },
  {
   "t": "p",
   "text": "Key Code Highlights:"
  },
  {
   "t": "list",
   "items": [
    "**QR Scanner:** Captures song URL from webcam, allows reset if no QR detected",
    "**Spotify → YouTube Switch:** Simplified playback by using YouTube links for easier album image retrieval & speaker playback",
    "**LED Color Extraction:** Extract top 3 dominant colors from album art, filter for saturation & brightness, update LEDs dynamically"
   ]
  },
  {
   "t": "h",
   "text": "Testing & Iterations"
  },
  {
   "t": "p",
   "text": "Prototypes & Challenges:"
  },
  {
   "t": "p",
   "text": "A few days before the deadline, my team encountered a major issue when our Raspberry Pi 5 stopped working. Determined to keep the project on track, we worked overtime and reprogrammed an entire Raspberry Pi 4 from scratch. This involved iterative debugging to ensure seamless synchronization between the Pi, server, speakers, and LED lights, overcoming the unexpected electrical engineering challenges that had initially halted progress."
  },
  {
   "t": "img",
   "src": "assets/work/skylinespeaker/05.webp",
   "w": 789,
   "h": 1048
  },
  {
   "t": "h",
   "text": "Creation Process"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/skylinespeaker/06.webp",
     "w": 1355,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/skylinespeaker/07.webp",
     "w": 1355,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/skylinespeaker/08.webp",
     "w": 1800,
     "h": 1355
    },
    {
     "t": "img",
     "src": "assets/work/skylinespeaker/09.webp",
     "w": 1800,
     "h": 1355
    },
    {
     "t": "img",
     "src": "assets/work/skylinespeaker/10.webp",
     "w": 589,
     "h": 1048
    }
   ]
  },
  {
   "t": "h",
   "text": "User Feedback"
  },
  {
   "t": "video",
   "src": "assets/work/skylinespeaker/11.mp4"
  },
  {
   "t": "p",
   "text": "Once the prototype was running, we conducted user testing with classmates, advisors, and an M.Eng CS student. Feedback revealed that QR codes were sometimes too light to detect, and factors like orientation and distance affected recognition, highlighting the need for clearer engravings and user guidance. Additionally, we observed that some album colors, particularly pinks and blues, displayed better on the LEDs than greens, suggesting areas for future optimization in both the color extraction algorithm and LED setup."
  },
  {
   "t": "h",
   "text": "Prototyping Highlights"
  },
  {
   "t": "video",
   "src": "assets/work/skylinespeaker/12.mp4"
  },
  {
   "t": "video",
   "src": "assets/work/skylinespeaker/13.mp4"
  },
  {
   "t": "h",
   "text": "Final Code"
  },
  {
   "t": "link",
   "href": "https://github.com/nopharshalom/Interactive-Lab-Hub/blob/Fall2025/FinalProject/README.md",
   "text": "Here"
  },
  {
   "t": "p",
   "text": "For the final code check out the Github Page Here."
  }
 ],
 "planetflip": [
  {
   "t": "p",
   "text": "In partnership with PlanetFlip and I Love a Clean SD, we designed an educational web app to help San Diego elementary and middle schoolers learn sustainable waste sorting habits. Through surveys, interviews, and quizzes, we uncovered widespread confusion and limited access to environmental education. Guided by five core goals, desirability, usability, affordability, sustainability, and feasibility, we designed and developed an interactive game using Construct3. Key features include onboarding screens with waste bin characters, a badge-based achievement system, voice recognition for object input, and a mini quiz to reinforce learning through repetition and engagement."
  },
  {
   "t": "img",
   "src": "assets/work/planetflip/02.webp",
   "w": 1450,
   "h": 1013
  },
  {
   "t": "link",
   "href": "https://azak03.github.io/eng100d/whereitgoes/",
   "text": "open link"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "Children in San Diego often lack the resources and education needed to understand proper waste sorting, leading to landfill contamination and increased greenhouse gas emissions. Environmental education is not a core part of the curriculum, and local guidelines can be complex. Our goal:\nHow might we design an engaging, kid-friendly app to reduce confusion around proper waste disposal?"
  },
  {
   "t": "h",
   "text": "Research"
  },
  {
   "t": "p",
   "text": "We surveyed and interviewed **100+ San** Diego students, parents, and educators.\nKey insights:"
  },
  {
   "t": "list",
   "items": [
    "**50%**+ incorrectly sorted items like pizza boxes and Ziploc bags.",
    "Many kids either didn’t know or didn’t care about composting.",
    "Waste habits were shaped mostly by parents, not schools.",
    "Kids wanted fun, visual, and game-like learning formats."
   ]
  },
  {
   "t": "p",
   "text": "We also conducted a competitive analysis of tools like EcoScan, Grow Recycling, and Litter Critters, identifying gaps in mobile-friendliness, depth of education, and engagement."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/planetflip/03.webp",
     "w": 774,
     "h": 525
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/04.webp",
     "w": 625,
     "h": 518
    }
   ]
  },
  {
   "t": "p",
   "text": "The original version of Where It Goes Kids lacked engagement and accessibility for young users. To better capture children’s attention and improve learning outcomes, we introduced a series of new features:"
  },
  {
   "t": "list",
   "items": [
    "**Interactive Mascot:** A cartoon raccoon guide was added to create a fun, approachable interface. With voice-over, gestures, and animations, the mascot makes the app more accessible to children with varying literacy levels and attention spans.",
    "**Gamified Mini-Game:** We replaced static sorting tools with a drag-and-drop mini game that reinforces correct waste sorting through play. The interactive format boosts retention through repetition and transforms learning into an enjoyable challenge.",
    "**Character-Based Bins:** The previous plain bin visuals were replaced by colorful, expressive characters that make sorting intuitive and reduce reliance on text. This change makes the app more visually appealing and easier to use for younger children.",
    "**Achievement System:** A tiered badge system was introduced to give children a sense of progression and reward. This keeps users motivated while reinforcing positive habits in a structured, gamified way."
   ]
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/planetflip/05.webp",
     "w": 564,
     "h": 1016
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/06.webp",
     "w": 567,
     "h": 1012
    }
   ]
  },
  {
   "t": "h",
   "text": "Personas"
  },
  {
   "t": "p",
   "text": "After gathering over 82 survey responses, we analyzed the data using affinity mapping to identify and categorize common patterns, thoughts, and ideas. From there, we were able to draw out key findings that helped us build user personas detailed with individual biographies, needs, frustrations, experiences, and emotions."
  },
  {
   "t": "p",
   "text": "Our persona is Jason,  an energetic and curious child who enjoys bright visuals and short-form content but gets easily distracted by too many words or long tasks. He has limited knowledge about recycling but can engage well with interactive, fun digital formats like games or animated videos."
  },
  {
   "t": "img",
   "src": "assets/work/planetflip/07.webp",
   "w": 1800,
   "h": 1476
  },
  {
   "t": "h",
   "text": "Testing & Iterations"
  },
  {
   "t": "p",
   "text": "Version A vs. Version B Testing"
  },
  {
   "t": "p",
   "text": "We prototyped and tested two mid-fi versions with kids (ages 6–9) via Zoom:"
  },
  {
   "t": "list",
   "items": [
    "**Version A:** Visually appealing with speak + type input",
    "**Version B:** Clearer point/achievement system",
    "**Final decision:** Combine the best of both into a hybrid prototype."
   ]
  },
  {
   "t": "p",
   "text": "Hi-Fi Prototype Feedback"
  },
  {
   "t": "list",
   "items": [
    "Kids liked the raccoon mascot and gamified points system",
    "Adults suggested adding an onboarding section and quiz mode",
    "Construct3 implementation allowed for voice recognition and responsive design"
   ]
  },
  {
   "t": "img",
   "src": "assets/work/planetflip/08.webp",
   "w": 1800,
   "h": 1007
  },
  {
   "t": "h",
   "text": "Meet the Characters"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/planetflip/09.webp",
     "w": 1441,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/10.webp",
     "w": 1763,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/11.webp",
     "w": 1416,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/12.webp",
     "w": 1800,
     "h": 1324
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/13.webp",
     "w": 1800,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/14.webp",
     "w": 1515,
     "h": 1800
    }
   ]
  },
  {
   "t": "p",
   "text": "To make sorting memorable and engaging, we introduced a cast of friendly, animated bin characters, each with their own personality and role:"
  },
  {
   "t": "list",
   "items": [
    "Raccoon Mascot – The playful guide who welcomes users, offers tips, and makes learning fun",
    "Compost Bin – Earthy and nurturing, helps kids understand what belongs in compost (like food scraps and napkins)",
    "Recycle Bin – Energetic and eco-conscious, teaches proper recycling habits for plastics, paper, and cans",
    "Trash Bin – Straightforward and firm, reminds users to avoid contamination and only toss true landfill items",
    "E-Waste Bin – Tech-savvy and futuristic, explains where electronics like batteries, chargers, and old devices should go"
   ]
  },
  {
   "t": "p",
   "text": "Each character is color-coded and expressive, making it easier for kids to associate waste types with proper disposal methods."
  },
  {
   "t": "h",
   "text": "App Features"
  },
  {
   "t": "img",
   "src": "assets/work/planetflip/15.webp",
   "w": 1800,
   "h": 1005
  },
  {
   "t": "list",
   "items": [
    "**Voice Input:** Say the item, and the app tells you which bin it belongs in.",
    "**Mini Quiz:** Reinforces knowledge through repeat interaction.",
    "**Gamification:** Users earn badges and level up through correct sorting.",
    "**Onboarding:** Friendly characters explain each bin’s purpose.",
    "**Accessibility:** Designed for all literacy levels, with visual and audio cues."
   ]
  },
  {
   "t": "h",
   "text": "Development Highlights"
  },
  {
   "t": "p",
   "text": "Developed in Construct3, exported directly from Figma"
  },
  {
   "t": "list",
   "items": [
    "Created a voice recognition database including common mispronunciations (e.g., “water battle” → “water bottle”)",
    "Added error-tolerant input and alternative typing option",
    "Hosted app on GitHub Pages for public use"
   ]
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/planetflip/16.webp",
     "w": 1262,
     "h": 142
    },
    {
     "t": "img",
     "src": "assets/work/planetflip/17.webp",
     "w": 818,
     "h": 145
    }
   ]
  },
  {
   "t": "h",
   "text": "Impact"
  },
  {
   "t": "p",
   "text": "Tested successfully with kids aged 6–13; participants reported increased understanding and confidence in sorting waste."
  },
  {
   "t": "p",
   "text": "Partner feedback highlighted the app’s potential to be used by educators and nonprofits across San Diego."
  },
  {
   "t": "p",
   "text": "The app supports multiple UN Sustainable Development Goals including responsible consumption (SDG 12) and climate action (SDG 13)."
  },
  {
   "t": "h",
   "text": "App Walkthrough"
  },
  {
   "t": "video",
   "src": "assets/work/planetflip/18.mp4"
  },
  {
   "t": "h",
   "text": "Conclusion"
  },
  {
   "t": "p",
   "text": "This project challenged us to balance engagement with educational value, making sustainability fun without losing its message. Through iterative testing, cross-functional collaboration, and feedback from real users, we developed a playful, informative tool that children genuinely enjoy using."
  }
 ],
 "talktoher": [
  {
   "t": "p",
   "text": "Designed a solo virtual world experience centered around music immersion. Developed an environment that reacts to the emotional tone and layered instrumentation of the song, using lighting, particle effects, and visual cues to reflect shifts in sound. Built as part of the Maveric Studio Garage Startup Program and using Unity, the project explores how virtual spaces can deepen emotional connection to music through interactive, enhanced storytelling."
  },
  {
   "t": "img",
   "src": "assets/work/covers/12.webp",
   "w": 1054,
   "h": 664
  },
  {
   "t": "link",
   "href": "https://vrchat.com/home/world/wrld_357212d6-affa-40ea-96fe-46afde135041/info",
   "text": "open link"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "link",
   "href": "https://dib.ucsd.edu/studios/maveric-studio/index.html",
   "text": "Maveric Studio"
  },
  {
   "t": "link",
   "href": "https://origami-air.com/",
   "text": "Origami Air Co.,"
  },
  {
   "t": "p",
   "text": "I was presented with the challenge and opportunity to leverage my interdisciplinary fellowship with Maveric Studio Garage Startup Program and Origami Air Co., which focused on the comprehensive development of virtual worlds within the metaverse using the platform Unity. This involved strategically building, operating, and growing immersive digital environments, while also integrating audience acquisition, user engagement, and emerging AI tools."
  },
  {
   "t": "h",
   "text": "Results"
  },
  {
   "t": "p",
   "text": "The project I designed focuses on creating a single-user virtual world that emphasizes an immersive experience with music rather than traditional gameplay. The goal is to convey the feeling of listening to a song within a virtual environment, utilizing intricate background music and instrumentation."
  },
  {
   "t": "h",
   "text": "\"TALK TO HER\" \nby THE MARIAS"
  },
  {
   "t": "p",
   "text": "The Song"
  },
  {
   "t": "h",
   "text": "Flower grasslands with visual details"
  },
  {
   "t": "p",
   "text": "The World"
  },
  {
   "t": "img",
   "src": "assets/work/talktoher/03.webp",
   "w": 1800,
   "h": 1125
  },
  {
   "t": "h",
   "text": "Process using Unity Platform"
  },
  {
   "t": "p",
   "text": "Terrain:"
  },
  {
   "t": "list",
   "items": [
    "Hills and mountains were formed as a starting point.",
    "Textures, flowers, and clouds were added.",
    "A sun was created, and display lighting was established."
   ]
  },
  {
   "t": "p",
   "text": "Particle Systems:"
  },
  {
   "t": "list",
   "items": [
    "Fireflies were incorporated, with fading and brightening effects.",
    "A timed rain system was added to match the song's timing."
   ]
  },
  {
   "t": "p",
   "text": "Lyrics:"
  },
  {
   "t": "list",
   "items": [
    "An empty timeline was created, and lyrics were timed with the song within an empty game object. An example of timed lyrics in the world can be seen with \"it's raining finally\" and \"and comfort that could sing me to sleep\"."
   ]
  },
  {
   "t": "p",
   "text": "Lighting:"
  },
  {
   "t": "list",
   "items": [
    "The sun's rotation and light intensity were altered throughout the song's duration."
   ]
  },
  {
   "t": "p",
   "text": "Final Details:"
  },
  {
   "t": "list",
   "items": [
    "Sheep from the Unity Asset Store were included.",
    "Light orbs were added to match the background piano pattern."
   ]
  },
  {
   "t": "h",
   "text": "Lyrics & Terrain"
  },
  {
   "t": "p",
   "text": "Creating an ambient world in which I envision the song to embody, in order to immerse the user in the instrumentals."
  },
  {
   "t": "video",
   "src": "assets/work/talktoher/04.mp4"
  },
  {
   "t": "video",
   "src": "assets/work/talktoher/05.mp4"
  },
  {
   "t": "h",
   "text": "Particle Systems"
  },
  {
   "t": "p",
   "text": "Making lyrics interactive and an experience through adding particle systems that mimic rain and fireflies."
  },
  {
   "t": "h",
   "text": "Timing & Lighting"
  },
  {
   "t": "p",
   "text": "To convey emotion and hope through the environment, I increased the brightness of the sun during specific parts of the song."
  },
  {
   "t": "video",
   "src": "assets/work/talktoher/06.mp4"
  },
  {
   "t": "h",
   "text": "Reflection"
  },
  {
   "t": "p",
   "text": "VRChat World Link"
  },
  {
   "t": "p",
   "text": "This was the first time I used the platform Unity in creating a virtual world. I referenced resources like Youtube, AI, and the generous mentors at Maveric Studios throughout my process in order to achieve my project goal. The project's environment aesthetic and overall feeling were successful, creating an immersive atmosphere as I had hoped. Additionally, the precise timing of the lyrics with the song contributed significantly to the intended musical experience. Looking ahead, future improvements could focus on making the world more interactive in terms of the user and the virtual environment, overall further developing it from the original viewing experience."
  }
 ],
 "xrinteraction": [
  {
   "t": "p",
   "text": "Inspired by Gravity Sketch on Meta Quest, I was tasked with recreating core interaction mechanics from scratch using Unity and C#. This project involved implementing object creation, selection, and manipulation features while designing custom UI workflows optimized for VR interaction."
  },
  {
   "t": "video",
   "src": "assets/work/xrinteraction/02.mp4"
  },
  {
   "t": "h",
   "text": "Sphere-Select Challenge"
  },
  {
   "t": "p",
   "text": "One of the primary challenges was enabling multi-object selection, as Unity’s XR Interaction Toolkit Direct Interactor natively supports only a single active selection. To extend this behavior, I explored multiple approaches, including interaction groups and custom listeners through the interactionManager, to support overlapping interactables. I also encountered collider detection issues where the selection sphere appeared correctly positioned but failed to trigger events. Resolving this required validating trigger settings, ensuring all interactables had appropriate colliders and rigidbodies, and aligning physics layer interactions. Additionally, adjusting the sphere’s radius introduced alignment drift relative to the controller bumper, which I solved by computing a dynamic local offset and synchronizing updates between the collider center and the interactor’s attach transform. This process deepened my understanding of how XR interactors, input actions, and physics systems work together, and highlighted the complexity of extending default XR behavior to support custom interaction patterns like multi-selection."
  },
  {
   "t": "video",
   "src": "assets/work/xrinteraction/03.mp4"
  },
  {
   "t": "h",
   "text": "XR Create Challenge"
  },
  {
   "t": "p",
   "text": "For XRC Create, one of the primary challenges was designing a shape-selection menu that did not conflict with the core object creation workflow. The XR Right Trigger was initially responsible for both menu selection and shape creation, which led to unintended object instantiation while navigating the UI. I resolved this by extending the input logic to conditionally override the Create action when the menu was active, ensuring the trigger only selected UI elements in that state."
  },
  {
   "t": "p",
   "text": "Another major issue emerged when the system behaved correctly in Unity’s simulator but failed on the Oculus headset. Debugging revealed an incorrect input action mapping, where the Create action was bound to the simulated controller rather than the physical device. Correcting this mapping restored consistency across environments. I also implemented a toggleable UI menu, leveraging the XR Samples Button List and referencing the Designer scene to correctly map buttons, open and close the menu, and integrate it with the XRC Create logic."
  },
  {
   "t": "p",
   "text": "Additional challenges included configuring a separate RayCaster for UI interaction and fixing material assignment bugs where preview and final materials were mistakenly swapped. Overall, I was responsible for UI menu scripting and design, raycasting logic, input handling, feedback systems, prefab and material setup, and the core XRC Create logic and debugging."
  }
 ],
 "sentimentanalysis": [
  {
   "t": "p",
   "text": "In this project, we explored a self-training semisupervised approach in order to improve the classification of text sentiment performance using both labeled and unlabeled data. Our baseline model was a Logistic Regression classifier which we trained on labeled data with the TF-IDF bigram features. Then, using this model, we generated pseudo lables[2] for all the unlabeled samples. These psuedo labeled samples were then added back to the training set only if their predicted confidence exceeded our specified thresehold of 0.95, 0.90, 0.85, and 0.80. Overall, results showed that self-training at certain confidence levels improved the overal F1 score compared to the baseline, ultimately demonstrating the benefit of leveraging unlabeled data to enhance model generalization"
  },
  {
   "t": "h",
   "text": "Problem"
  },
  {
   "t": "p",
   "text": "While labeled text data is expensive and time-consuming to obtain, unlabeled data is often abundant. The challenge lies in determining how to incorporate this unlabeled data without introducing excessive noise. Our goal was to identify whether confidence-based pseudo-labeling could improve model performance in a controlled and measurable way."
  },
  {
   "t": "h",
   "text": "Baseline Exploration"
  },
  {
   "t": "p",
   "text": "We began by establishing a robust supervised-only baseline. My team evaluated multiple feature extraction techniques, including TF-IDF with unigram, bigram, and trigram n-grams, as well as 300-dimensional GloVe embeddings. These features were tested across several classifiers, including Multinomial Naive Bayes, K-Nearest Neighbors, SGD-based logistic regression, and Logistic Regression with class balancing."
  },
  {
   "t": "p",
   "text": "Through this comparison, TF-IDF Bigram features paired with Logistic Regression consistently outperformed all other combinations. This model achieved a Macro F1 score of 0.9060, surpassing the **90%** threshold and becoming the foundation for all subsequent semi-supervised experiments."
  },
  {
   "t": "img",
   "src": "assets/work/sentimentanalysis/02.webp",
   "w": 839,
   "h": 600
  },
  {
   "t": "h",
   "text": "Initial Attempts with Unlabeled Data"
  },
  {
   "t": "p",
   "text": "Before implementing self-training, my team explored unsupervised clustering methods to generate pseudo-labels for unlabeled samples. We evaluated K-Means, Gaussian Mixture Models (GMM), and DBSCAN using TF-IDF Bigram features across both labeled and unlabeled data. After mapping clusters to labels using majority voting, we found that these approaches failed to produce reliable pseudo-labels and did not improve downstream classification performance."
  },
  {
   "t": "p",
   "text": "Based on these results, we pivoted away from clustering and toward a confidence-based self-training pipeline."
  },
  {
   "t": "h",
   "text": "Self-Training Methodology"
  },
  {
   "t": "p",
   "text": "Our final approach implemented a multi-stage self-training process using Logistic Regression. First, we trained a baseline model on labeled data only. This model was then used to predict probabilities for all 34,948 unlabeled samples. Rather than accepting all predictions, we introduced confidence thresholds (0.95, 0.90, 0.85, and 0.80) to filter pseudo-labels."
  },
  {
   "t": "p",
   "text": "Only samples exceeding the chosen confidence threshold were added back into the training set. The original labeled dataset (24,758 samples) was augmented with these high-confidence pseudo-labels, and the model was retrained from scratch. This allowed us to systematically evaluate how pseudo-label confidence affected both data volume and model performance."
  },
  {
   "t": "h",
   "text": "Training & Implementation Details"
  },
  {
   "t": "p",
   "text": "The final model used a hybrid feature representation that concatenated TF-IDF Bigram features (5,000 dimensions) with GloVe embeddings (300 dimensions), resulting in a 5,300-dimensional input vector. Logistic Regression was initialized with balanced class weights, stronger regularization, and a maximum of 1,000 iterations to ensure stable convergence."
  },
  {
   "t": "p",
   "text": "Unlike the initial version of the project, which relied on a single threshold and a Naive Bayes classifier, the final pipeline evaluated multiple thresholds and tracked performance after each retraining phase. Metrics such as Macro F1 score and accuracy were computed iteratively, allowing direct comparison to the supervised baseline and across threshold levels."
  },
  {
   "t": "h",
   "text": "Results & Threshold Analysis"
  },
  {
   "t": "p",
   "text": "The self-training approach proved effective when confidence thresholds were carefully chosen. Lower thresholds added more pseudo-labeled samples, increasing the size of the augmented dataset. At a threshold of 0.80, the model incorporated 21,972 additional samples and achieved the strongest performance improvement, with a Macro F1 score of 0.9094, exceeding the supervised-only baseline."
  },
  {
   "t": "p",
   "text": "However, the results also revealed clear tradeoffs. While lower thresholds increased data volume, excessively low confidence introduced label noise that degraded performance. Thresholds in the 0.85–0.90 range offered a balance between data expansion and prediction reliability."
  },
  {
   "t": "img",
   "src": "assets/work/sentimentanalysis/03.webp",
   "w": 816,
   "h": 415
  },
  {
   "t": "h",
   "text": "Key Learnings & Iterations"
  },
  {
   "t": "p",
   "text": "Through multiple iterations, my team transformed an initial, static pseudo-labeling setup into a fully systematic self-training framework. Switching from Naive Bayes to Logistic Regression improved stability and interpretability, while evaluating multiple thresholds enabled data-driven decision-making. We also optimized feature handling by preserving sparse TF-IDF representations rather than converting to dense arrays, improving both memory efficiency and scalability."
  },
  {
   "t": "p",
   "text": "Code and Report available upon request"
  }
 ],
 "pneumonia": [
  {
   "t": "p",
   "text": "In this project, we explored deep learning approaches for automated pneumonia detection from chest X-ray images using the RSNA Pneumonia Detection Challenge dataset. Our baseline model was a ResNet50 architecture trained with standard preprocessing and light data augmentation. We then systematically investigated the impact of Contrast Limited Adaptive Histogram Equalization (CLAHE) preprocessing, heavy data augmentation strategies, and class weighting techniques to improve model performance on this imbalanced medical imaging task. Additionally, we evaluated alternative architectures including DenseNet121 and VGG16 to identify the most effective model for pneumonia classification. These trained models were evaluated both individually and combined in an ensemble approach to leverage their complementary strengths. Overall, results showed that models trained with CLAHE preprocessing and weighted loss functions achieved accuracy exceeding **85%** with AUC scores over 0.90, and the ensemble of top-performing models further improved prediction reliability compared to the baseline, ultimately demonstrating the benefit of proper preprocessing techniques and model aggregation to enhance pneumonia detection in medical imaging applications."
  },
  {
   "t": "img",
   "src": "assets/work/covers/06.webp",
   "w": 1571,
   "h": 795
  },
  {
   "t": "h",
   "text": "Problem"
  },
  {
   "t": "p",
   "text": "Chest X-rays often contain faint visual cues that are difficult for both humans and machine learning models to interpret. Additionally, pneumonia cases are significantly underrepresented compared to normal scans, increasing the risk of false negatives. Our guiding question was how to design a classification pipeline that meaningfully improves sensitivity to pneumonia while maintaining strong overall performance."
  },
  {
   "t": "h",
   "text": "Approach & Methodology"
  },
  {
   "t": "p",
   "text": "Our methodology involved a multi-stage process to address pneumonia detection from chest X-ray images. We first established a robust baseline by implementing a ResNet50 architecture with standard preprocessing and light data augmentation. Following baseline testing, we systematically explored the impact of Contrast Limited Adaptive Histogram Equalization (CLAHE) preprocessing, heavy data augmentation strategies, and class weighting techniques to improve model performance on this imbalanced medical imaging task. We also evaluated alternative deep learning architectures including DenseNet121 and VGG16, and implemented an ensemble approach to leverage complementary strengths across models."
  },
  {
   "t": "h",
   "text": "Results & Insights"
  },
  {
   "t": "p",
   "text": "Applying CLAHE consistently improved both accuracy and AUC, confirming the importance of contrast enhancement in low-contrast medical imaging. Heavier augmentation strategies improved generalization, particularly under real-world variability in imaging conditions. Among architectures, DenseNet121 and ResNet50 outperformed VGG16, with class-weighted ResNet50 achieving accuracy above **85%** and AUC exceeding 0.90. The ensemble of top-performing models produced the most reliable results overall, reducing variance in borderline cases and achieving the highest AUC."
  },
  {
   "t": "img",
   "src": "assets/work/pneumonia/03.webp",
   "w": 588,
   "h": 549
  },
  {
   "t": "h",
   "text": "Comparison between Heave & Light Augmentation"
  },
  {
   "t": "p",
   "text": "Performance comparison between light and heavy augmentation strategies. Heavy augmentation improves robustness to distribution shift but slightly reduces peak accuracy due to increased input variability."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/pneumonia/04.webp",
     "w": 698,
     "h": 488
    },
    {
     "t": "img",
     "src": "assets/work/pneumonia/05.webp",
     "w": 717,
     "h": 327
    }
   ]
  },
  {
   "t": "h",
   "text": "Accuracy and AUC comparison across architectures"
  },
  {
   "t": "p",
   "text": "Summary comparison of AUC and accuracy across all evaluated models, including ResNet50, DenseNet121, VGG16, weighted-loss variants, and the ensemble."
  },
  {
   "t": "h",
   "text": "Confusion matrices"
  },
  {
   "t": "p",
   "text": "Confusion matrices for all trained models, illustrating differences in false positives, false negatives, and class-level trends across architectures and preprocessing strategies."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/pneumonia/06.webp",
     "w": 740,
     "h": 746
    },
    {
     "t": "img",
     "src": "assets/work/pneumonia/07.webp",
     "w": 639,
     "h": 391
    }
   ]
  },
  {
   "t": "h",
   "text": "Impact of Weighted Loss & Extended Training"
  },
  {
   "t": "p",
   "text": "Impact of class-weighted loss and extended training epochs. Weighted loss improves minority-class recall, while extended training further increases AUC without inducing overfitting."
  },
  {
   "t": "h",
   "text": "ROC curves for all models"
  },
  {
   "t": "p",
   "text": "ROC curves for all models, showing performance differences across architectures, preprocessing variations, classweighting, and the final ensemble. The ensemble achieves the highest AUC."
  },
  {
   "t": "img",
   "src": "assets/work/pneumonia/08.webp",
   "w": 691,
   "h": 590
  },
  {
   "t": "h",
   "text": "Impact & Reflection"
  },
  {
   "t": "p",
   "text": "This project reinforced the importance of domain-aware preprocessing and loss design in medical machine learning. By combining contrast enhancement, aggressive augmentation, class-weighted optimization, and ensemble learning, my team developed a robust and scalable pneumonia detection pipeline that meets clinically relevant performance thresholds."
  },
  {
   "t": "p",
   "text": "Code and Report available upon request"
  }
 ],
 "gotbottles": [
  {
   "t": "p",
   "text": "Our mission was to create an intuitive, interactive recycling kiosk at UC San Diego that will simplify and enhance the recycling experience for students. By providing clear guidance on accepted items, real-time feedback, and real incentives, these self-service kiosks aim to make recycling more convenient, engaging, and rewarding."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/covers/11.webp",
     "w": 590,
     "h": 423
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/03.gif",
     "w": 317,
     "h": 500
    }
   ]
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "College students often struggle to stay motivated to recycle properly and consistently."
  },
  {
   "t": "h",
   "text": "Results"
  },
  {
   "t": "p",
   "text": "Through extensive fieldwork, interviews, and iterative research, we concluded that a recycling kiosk would be well-received by students at UC San Diego due to its ease of use, interactive features, reward-based incentives, and overall practicality. We chose to pursue this concept because it directly addresses both environmental concerns and student engagement in a tangible and accessible way. Designed specifically for college students aged 18 to 25, the kiosk aligns with their interest in new opportunities, particularly those that offer even modest financial incentives, while also serving as an educational tool that promotes sustainable behavior. Our findings revealed a clear demand for such a solution on campus, reinforcing its potential impact as both a functional resource and a catalyst for behavioral change."
  },
  {
   "t": "h",
   "text": "Kiosk Features"
  },
  {
   "t": "img",
   "src": "assets/work/gotbottles/04.gif",
   "w": 360,
   "h": 262
  },
  {
   "t": "p",
   "text": "New users learn about CRV, what qualifies, and how to use the kiosk."
  },
  {
   "t": "p",
   "text": "For quick deposits of any bottle or can under 24 oz. using the hole"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/gotbottles/05.gif",
     "w": 360,
     "h": 202
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/06.gif",
     "w": 360,
     "h": 269
    }
   ]
  },
  {
   "t": "p",
   "text": "For efficient deposit of multiple items, or single items ≥ 24 oz., at once using the drawer"
  },
  {
   "t": "h",
   "text": "Final Kiosk Demo"
  },
  {
   "t": "p",
   "text": "click to view"
  },
  {
   "t": "img",
   "src": "assets/work/gotbottles/07.webp",
   "w": 602,
   "h": 773
  },
  {
   "t": "link",
   "href": "https://drive.google.com/file/d/1rEjQBfRbnhsXwvJFPUfeFWgUrdnDgh-9/view?resourcekey",
   "text": "open link"
  },
  {
   "t": "h",
   "text": "Final Prototype"
  },
  {
   "t": "link",
   "href": "https://www.figma.com/proto/Vdart6HJ5CR1pcEaa9VDkB/DSGN-100-KIOSK?node-id=443-749&p=f&t=Dey9RwKJZz9j5hH9-0&scaling=scale-down&content-scaling=fixed&page-id=443%3A748&starting-point-node-id=443%3A749&show-proto-sidebar=1",
   "text": "open link"
  },
  {
   "t": "h",
   "text": "Process"
  },
  {
   "t": "p",
   "text": "Why Recycling?"
  },
  {
   "t": "p",
   "text": "Many students at UCSD purchase a lot of drinks contained in aluminum bottles and other recyclable materials."
  },
  {
   "t": "p",
   "text": "From personal experiences, and interacting with other students, many students are interested in little ways to make money and like to store up bottles to recycle for money in their hometowns."
  },
  {
   "t": "p",
   "text": "Site"
  },
  {
   "t": "p",
   "text": "We wanted to observe locations that would serve all of the different colleges on campus where people buy a lot of drinks"
  },
  {
   "t": "p",
   "text": "The preexisting recycling stations don’t offer money/rewards for students recycling their bottles and containers."
  },
  {
   "t": "p",
   "text": "No clear incentive/directions for students to properly recycle"
  },
  {
   "t": "p",
   "text": "Positives:"
  },
  {
   "t": "p",
   "text": "People say that it isn’t worth going up to a recycling center for only a couple dollars, so our kiosk is very location-friendly for UCSD students living on (or near) campus."
  },
  {
   "t": "p",
   "text": "Will educate people on the right ways to recycle."
  },
  {
   "t": "p",
   "text": "Reward-based for college students"
  },
  {
   "t": "p",
   "text": "Negatives:"
  },
  {
   "t": "p",
   "text": "May be difficult to navigate for those on campus who are not “tech-savvy”"
  },
  {
   "t": "p",
   "text": "The design of the kiosk may be off-putting for some people"
  },
  {
   "t": "p",
   "text": "There is the possibility of the kiosk getting too-full and not working anymore"
  },
  {
   "t": "p",
   "text": "Workers will be needed to empty out the kiosk"
  },
  {
   "t": "h",
   "text": "Competitive Analysis"
  },
  {
   "t": "p",
   "text": "Reverse Vending Machines provide an automated method for recycling, where items are scanned in exchange for store discounts. While conveniently located, these machines often suffer from long lines, slow processing, and frequent maintenance issues."
  },
  {
   "t": "p",
   "text": "Campus Bins, typically consisting of a standard trash and recycling pair with foot pedals, are widespread and easy to use. However, they offer no incentive for correct recycling and often lack clear, visible sorting guidelines, leading to contamination."
  },
  {
   "t": "p",
   "text": "Recycling Centers offer an established solution for redeeming CRV by weight, where a worker manually calculates refunds. Although effective, these centers can be far from campus, frequently busy, and intimidating for new users."
  },
  {
   "t": "p",
   "text": "Triton2Go Machines, designed for returning food containers in exchange for deposit refunds, are fast and conveniently placed. However, they fill up quickly and only accommodate one specific container size, limiting their flexibility."
  },
  {
   "t": "h",
   "text": "Personas"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/gotbottles/08.webp",
     "w": 512,
     "h": 318
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/09.webp",
     "w": 512,
     "h": 376
    }
   ]
  },
  {
   "t": "h",
   "text": "Primary Storyboards"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/gotbottles/10.webp",
     "w": 1800,
     "h": 921
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/11.webp",
     "w": 1800,
     "h": 812
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/12.webp",
     "w": 1800,
     "h": 812
    }
   ]
  },
  {
   "t": "h",
   "text": "Interview Results"
  },
  {
   "t": "p",
   "text": "**3/5** Users are unable to explain what CRV is \nBeing able to have a Kiosk that explains what CRV is and educate students is extremely important when deciding what is recyclable. \n**5/5** interviewees think that a recycling kiosk would helpful on campus \nThis could help boost morale on campus and allow students to make extra cash while combating climate change. \n**4/5** interviewees are unmotivated when it comes to recycling\nThis is because most of them don’t know what they should be recycling. Having an interactive kiosk that can explain what needs to be recycled can help student become motivated."
  },
  {
   "t": "h",
   "text": "Interface Layout & Prototype"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/gotbottles/13.webp",
     "w": 1342,
     "h": 640
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/14.webp",
     "w": 1309,
     "h": 424
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/15.webp",
     "w": 1267,
     "h": 499
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/16.webp",
     "w": 1303,
     "h": 403
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/17.webp",
     "w": 1800,
     "h": 1032
    }
   ]
  },
  {
   "t": "h",
   "text": "Kiosk Building Process"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/gotbottles/18.webp",
     "w": 1350,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/19.webp",
     "w": 1350,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/20.webp",
     "w": 1350,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/21.webp",
     "w": 1350,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/22.webp",
     "w": 1350,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/23.webp",
     "w": 1350,
     "h": 1800
    }
   ]
  },
  {
   "t": "h",
   "text": "Style Guides & Moodboards"
  },
  {
   "t": "p",
   "text": "Adjectives such as clean, nature-friendly, calm, and rejuvenated inspired the mood board and style guide of the prototype. We experimented with different fonts and color combinations that would fit best for the overall message of our kiosk. Originally, we were planning on the greens and beige, yet ended up settling on a teal color scheme."
  },
  {
   "t": "p",
   "text": "Utilizing Figma components, I developed a cohesive style guide featuring reusable elements such as buttons and titles consistent throughout the prototype. As an enhancement from the initial wireframes, the dropdown menu was redesigned as a component with interactive variants, replacing the earlier method of simulating interaction through multiple static pages. A stylized fish recycling symbol, representing our group’s identity, was animated using component states to create a subtle spinning effect. Final data and imagery were integrated into the design, resulting in a fully functional prototype intended for kiosk deployment."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/gotbottles/24.webp",
     "w": 1243,
     "h": 1800
    },
    {
     "t": "img",
     "src": "assets/work/gotbottles/25.webp",
     "w": 1444,
     "h": 1800
    }
   ]
  }
 ],
 "hollywood": [
  {
   "t": "p",
   "text": "I had the opportunity to attend a concert at the Hollywood Bowl, where I was immediately captivated by the venue’s stunning architecture and immersive lighting, particularly the strobe lights that danced above the audience. Inspired by the magical ambiance created by the iconic arches and live orchestra, I set out to capture that feeling in a physical memento. After a process of iteration, the final piece evolved into a layered composition of wood and acrylic, featuring both engraved text and patterns. By stacking the base, embedding the arches into precision-cut slots, and incorporating acrylic highlights, the design achieved a more refined and dimensional aesthetic."
  },
  {
   "t": "h",
   "text": "Final Product"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/hollywood/02.webp",
     "w": 1800,
     "h": 1799
    },
    {
     "t": "img",
     "src": "assets/work/hollywood/03.webp",
     "w": 1798,
     "h": 1800
    }
   ]
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "Design a personalized commemorative memento inspired by a meaningful place or event, balancing creative vision with practical fabrication constraints. Using Inkscape and a laser cutter, the piece had to include engraved text, graphics, and structural elements, fitting within a 4x4x4\" space and made from plywood or acrylic. The goal was to create a unique, desk-ready souvenir that could be customized with a visitor's name while exploring the material limits and possibilities of laser cutting."
  },
  {
   "t": "h",
   "text": "Results"
  },
  {
   "t": "p",
   "text": "My initial vision was all wood and very plain. I was planning on gluing the arches on the board directly. This, however, did not produce the image and feeling I wanted to convey. The final product was an incorporation of acrylic and wood, with both text and pattern engravings. Through stacking the bases, inserting the arches in the cutouts, and adding acrylic accents, I felt that it created a more sophisticated feel. During the process, printing out my first prototype helped me get used to the laser cutter as well as visualize the memento better and see what needed to be changed and improved."
  },
  {
   "t": "h",
   "text": "Iterations"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/hollywood/04.webp",
     "w": 1800,
     "h": 1120
    },
    {
     "t": "img",
     "src": "assets/work/hollywood/05.webp",
     "w": 1800,
     "h": 1328
    }
   ]
  },
  {
   "t": "h",
   "text": "Process"
  },
  {
   "t": "p",
   "text": "The initial prototype was simple and somewhat unrefined, as it marked my first experience using the laser cutter. I began with a straightforward design to familiarize myself with the fabrication process. Once comfortable with the tool, I incorporated layered engravings and experimented with typography to enhance the visual impact. After finalizing the wooden structure, I explored ways to integrate acrylic elements into the composition. My original intent was to render the bowl in acrylic, a nod to the venue’s history as a pool, but the transparency failed to give the “BOWL” text the necessary prominence, leading me to retain wood for that portion. To introduce additional acrylic accents beyond the strobe lights, I added a half-circle arch to the base in the final version, achieving a more balanced and visually engaging design."
  },
  {
   "t": "h",
   "text": "Initial Sketches"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/hollywood/06.webp",
     "w": 1800,
     "h": 963
    },
    {
     "t": "img",
     "src": "assets/work/hollywood/07.webp",
     "w": 1800,
     "h": 1263
    }
   ]
  },
  {
   "t": "h",
   "text": "Brainstorming Process"
  },
  {
   "t": "p",
   "text": "Purple being the engraving, and the front bowl arch and star arch being acrylic. After my first attempt at printing it out, I played around with the sizing of the arches so that there won’t be unnecessary gaps in between. The orchestra was also slightly enlarged than the original to allow for more details.\nDuring the initial sketches, I was coming up with ideas that seemed feasible to me with a laser cutter while still including details. Once I decided on the Hollywood Bowl, I sketched out a couple arches to try and visualize how I would convert the design to Inkscape."
  },
  {
   "t": "h",
   "text": "Hollywood Bowl Poster"
  },
  {
   "t": "p",
   "text": "Using text and images to communicate informational and emotional content of the memento, and work in stages:  moving from ideation and exploring different layout possibilities through fast sketches, to iteration on different composition options by playing with fonts, margins, sizing, etc., to the refinement stage of making small changes on the final draft, printing, and mounting the poster in a professional manner."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/hollywood/08.webp",
     "w": 663,
     "h": 1024
    },
    {
     "t": "img",
     "src": "assets/work/hollywood/09.webp",
     "w": 1800,
     "h": 1022
    },
    {
     "t": "img",
     "src": "assets/work/hollywood/10.webp",
     "w": 1800,
     "h": 1304
    },
    {
     "t": "img",
     "src": "assets/work/hollywood/11.webp",
     "w": 1800,
     "h": 1143
    }
   ]
  }
 ],
 "wayfarer": [
  {
   "t": "p",
   "text": "Planning group travel is often frustrating, with travelers spending 16-20+ hours organizing trips. Coordinating schedules, budgets, preferences, and exploring new destinations adds complexity. Existing solutions like Troupe and Let’s Jetty focus on event coordination but lack integrated scheduling, budgeting, and expense tracking. This leads to miscommunication and inefficiencies.\n\nWayfarer is an AI-driven, all-in-one solution that simplifies group travel by consolidating itineraries, budgets, and event coordination. It identifies the best travel dates, suggests activities, and adjusts plans in real time. Wayfarer also tracks expenses and splits bills automatically, reducing stress and eliminating logistical barriers, turning plans into real experiences."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/covers/16.webp",
     "w": 1280,
     "h": 720
    },
    {
     "t": "img",
     "src": "assets/work/wayfarer/03.webp",
     "w": 769,
     "h": 456
    }
   ]
  },
  {
   "t": "h",
   "text": "Initial Proposed Design"
  },
  {
   "t": "list",
   "items": [
    "Onboarding & Preference Survey\nWhen to Meet Style Survey: Users fill out a survey to determine the best trip dates and preferred times for activities (morning risers, night owls).\nUsers can specify travel styles (adventurous, relaxed, cultural, foodie).\nAI collects responses and suggests the optimal travel dates and daily schedules based on group consensus.",
    "AI-Powered Itinerary Suggestions\nSmart Scheduling: AI generates recommended activities for each day/time based on user preferences and availability (e.g., nightlife spots for night owls, early hikes for morning people).\nLight Bulb Icon Above Each Day: Clicking/hovering generates AI suggestions dynamically.\nGroup Voting: Members can upvote or downvote suggested activities to refine the itinerary.",
    "Transportation & Logistics\nApp factors in walking time, public transport, or car travel between locations.\nTransit Info: Shows bus/train schedules, Uber/Lyft estimates, or bike rental options.\nGroup Transportation Preferences: Users set preferred transport modes (walking/public transit/car rentals).",
    "FigJam-Style Collaborative Planning\nDrag & Drop Interface: Users can drag activities onto each day’s schedule.\nActivities auto-adjust for travel time & opening hours.\nGroup members can add notes, suggest alternatives, or adjust plans in real time.",
    "Map Visualization\nDaily Map View: the itinerary is displayed on an interactive map, showing planned stops. The app suggests the most efficient order of activities based on proximity."
   ]
  },
  {
   "t": "h",
   "text": "Sketch"
  },
  {
   "t": "img",
   "src": "assets/work/wayfarer/04.webp",
   "w": 1571,
   "h": 1017
  },
  {
   "t": "h",
   "text": "Final Protoype"
  },
  {
   "t": "p",
   "text": "Click on image to try it out below"
  },
  {
   "t": "img",
   "src": "assets/work/wayfarer/05.webp",
   "w": 1512,
   "h": 982
  },
  {
   "t": "link",
   "href": "https://www.figma.com/proto/ZzTpw8dn3FlIRRf9QBVTkq/wayfarer?page-id=0%3A1&node-id=1-2&starting-point-node-id=1%3A2&t=sjCKxd6fIjR6lwgs-1",
   "text": "open link"
  },
  {
   "t": "h",
   "text": "2 Minute Commercial"
  },
  {
   "t": "p",
   "text": "A short video promoting our design for launch and download by users. \nClick image below to open the video."
  },
  {
   "t": "img",
   "src": "assets/work/wayfarer/06.webp",
   "w": 788,
   "h": 512
  },
  {
   "t": "link",
   "href": "https://youtu.be/SHqEnLUJQhw",
   "text": "open link"
  },
  {
   "t": "img",
   "src": "assets/work/wayfarer/07.webp",
   "w": 822,
   "h": 528
  },
  {
   "t": "link",
   "href": "https://youtu.be/ZwcNgp5ORxg ",
   "text": "open link"
  },
  {
   "t": "h",
   "text": "Expert Analysis Presentation"
  },
  {
   "t": "p",
   "text": "A deep dive into our design from an HCI expert's perspective, providing an analysis of our design decisions based on HCI principles by using the three key frameworks: heuristic evaluation, design factors, or gulfs/cognitive directness.  Click image below to open the video."
  },
  {
   "t": "p",
   "text": "Click on image to try it out"
  }
 ],
 "blueprint": [
  {
   "t": "p",
   "text": "Redesigned the Blueprint website to streamline navigation, improve document organization, and enhance usability for legal professionals. Introduced features like tag filtering, folder grouping, and an optimized document view with better search and annotation tools. Informed by user testing with Cooley staff, the new design supports faster onboarding and more efficient workflows."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/02.webp",
     "w": 1280,
     "h": 800
    },
    {
     "t": "img",
     "src": "assets/work/covers/17.webp",
     "w": 1280,
     "h": 799
    }
   ]
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "Legal professionals managing technology contracts struggle to locate and access relevant past agreements needed as templates, resulting in extended work hours, increased client costs, and growing frustration with their ability to efficiently create new contracts."
  },
  {
   "t": "h",
   "text": "Results"
  },
  {
   "t": "p",
   "text": "A complete redesign of the Blueprint website that better supports fast navigation and document view at a glace."
  },
  {
   "t": "link",
   "href": "https://www.figma.com/proto/nKItEsRVgDHJPESFG1qaeS/127----1-Low-fidelity-Wireframe-Prototypes?content-scaling=fixed&kind=proto&node-id=294-4066&page-id=294%3A4065&scaling=scale-down&starting-point-node-id=294%3A4066",
   "text": "Try it Out"
  },
  {
   "t": "h",
   "text": "Relies on Familiarity"
  },
  {
   "t": "p",
   "text": "Leveraging familiar features from popular applications can streamline BluePrint’s onboarding process, allowing users to apply existing knowledge seamlessly."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/04.webp",
     "w": 1280,
     "h": 800
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/05.webp",
     "w": 1280,
     "h": 799
    }
   ]
  },
  {
   "t": "h",
   "text": "Improved Document Information Display"
  },
  {
   "t": "p",
   "text": "Changing “Modified by” to “Uploaded by” to help users identify the uploader for inquiries. All document details are now consolidated in one area for easier viewing, with markings for snippet documents to address stakeholder concerns."
  },
  {
   "t": "h",
   "text": "Enhanced Organization with Tags and Folders"
  },
  {
   "t": "p",
   "text": "Tags allow users to filter documents easily, improving searchability. The folders feature enables grouping files for seamless viewing, sharing, and interaction, with folders displayed at the top for quick access and contents visible below."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/06.webp",
     "w": 1280,
     "h": 800
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/07.webp",
     "w": 1280,
     "h": 800
    }
   ]
  },
  {
   "t": "h",
   "text": "Optimized Document Viewing and Navigation"
  },
  {
   "t": "p",
   "text": "The document view includes multi-page thumbnails, zoom controls, and a page jump function. Sharing features were moved to the top for visibility, and annotations are now accessed via a prominent pen nib icon. Enhanced search and filtering allow better comment sorting, while “Jump to highlight” buttons enable quick navigation."
  },
  {
   "t": "h",
   "text": "Previous Document Library Audit"
  },
  {
   "t": "p",
   "text": "BluePrint is an in-house DMS at Cooley, designed by one person who was working at the firm at the time. It features a bare-bones layout that lists all documents out at once without much reasoning for their organization, and can feature broken snippets of documents that don’t detail it in full, taking up time for associates who need to sort through these kinds of files quickly."
  },
  {
   "t": "h",
   "text": "List-Based Layout Issues"
  },
  {
   "t": "list",
   "items": [
    "Contracts are displayed in a long, linear list.",
    "Users must scroll extensively to browse contracts.",
    "No clear way to filter or categorize contracts efficiently."
   ]
  },
  {
   "t": "h",
   "text": "Minimal Contract Descriptions"
  },
  {
   "t": "list",
   "items": [
    "Contracts lack detailed previews or summaries.",
    "Key details (type, date, key clauses) are not visible.",
    "Users waste time opening irrelevant contracts."
   ]
  },
  {
   "t": "h",
   "text": "Search Functionality Limitations"
  },
  {
   "t": "list",
   "items": [
    "Search does not prioritize relevance.",
    "Users rely on trial and error for useful results.",
    "No advanced search filters (keyword, date, clauses)."
   ]
  },
  {
   "t": "p",
   "text": "document library details are blurred for privacy reasons"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/08.webp",
     "w": 512,
     "h": 295
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/09.webp",
     "w": 690,
     "h": 748
    }
   ]
  },
  {
   "t": "h",
   "text": "Research"
  },
  {
   "t": "p",
   "text": "To solidify the target user groups and to better fit the site to its audience, we interviewed two Cooley Associates and a Cooley DOJ Legal Assistant."
  },
  {
   "t": "p",
   "text": "We initially interviewed the associates about the Blueprint platform and followed up with user testing to acquire feedback throughout the project process."
  },
  {
   "t": "h",
   "text": "User Personas"
  },
  {
   "t": "p",
   "text": "After identifying the reoccuring themes of the platform, here is how we defined the customer stakeholders:"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/10.webp",
     "w": 1800,
     "h": 1782
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/11.webp",
     "w": 1800,
     "h": 1685
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/12.webp",
     "w": 1800,
     "h": 1800
    }
   ]
  },
  {
   "t": "h",
   "text": "Competitive Analysis"
  },
  {
   "t": "p",
   "text": "Once we had a better understanding of the customer base, we needed to know how to blend user needs and design conventions in order to suit our client's business goals."
  },
  {
   "t": "h",
   "text": "User Flows"
  },
  {
   "t": "p",
   "text": "Site structure affects the user experience. We focused on the different ways of categorizing and searching for documents. Here's how we brainstormed a streamline process:"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/13.webp",
     "w": 1800,
     "h": 1794
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/14.webp",
     "w": 1800,
     "h": 1790
    }
   ]
  },
  {
   "t": "h",
   "text": "Lofi Designs"
  },
  {
   "t": "p",
   "text": "Focusing on the different ways of organization and search methods, we were inspired to provide two main paths of possible flows. Similar to the competitive audit apps, we incorporated specific search filters such as tagged categories, however we included a better sense of grouped organization, which the other apps seemed to lack."
  },
  {
   "t": "img",
   "src": "assets/work/blueprint/15.webp",
   "w": 1800,
   "h": 1190
  },
  {
   "t": "h",
   "text": "Low-fidelity wireframing and Initial Prototype"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/16.webp",
     "w": 1188,
     "h": 789
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/17.webp",
     "w": 1711,
     "h": 825
    }
   ]
  },
  {
   "t": "p",
   "text": "For the initial prototype, we built on UX Flow 1 and UI Flow 1, integrating tagged categories and bookmarks for streamlined document management. A view toggle allows users to switch between list and grid views, enhancing flexibility and efficiency."
  },
  {
   "t": "h",
   "text": "Hi-fi Design"
  },
  {
   "t": "img",
   "src": "assets/work/blueprint/18.webp",
   "w": 1800,
   "h": 760
  },
  {
   "t": "p",
   "text": "The initial high-fidelity prototype integrated both search and categorization options, allowing users to choose their preferred method for finding documents. We enhanced document interaction by adding commenting and text highlighting while removing the unused comparison feature. A compact view provides a pop-up preview with a snippet of document content for quick reference. Based on user testing, we adopted a simplified document library layout over a complex folder structure, ensuring quick access. Once a document is selected, users can engage with a more interactive menu for in-depth analysis and management."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/blueprint/19.webp",
     "w": 1153,
     "h": 759
    },
    {
     "t": "img",
     "src": "assets/work/blueprint/20.webp",
     "w": 1091,
     "h": 672
    }
   ]
  },
  {
   "t": "p",
   "text": "However, while the prototype offers flexibility, some users may still find the dual navigation options overwhelming. The compact view's preview snippet might not always provide enough context, requiring users to open documents fully. Additionally, the simplified document library layout may not accommodate users who prefer a more structured folder-based organization."
  },
  {
   "t": "h",
   "text": "Revising and finalizing high-fidelity screens"
  },
  {
   "t": "img",
   "src": "assets/work/blueprint/21.webp",
   "w": 1800,
   "h": 800
  },
  {
   "t": "p",
   "text": "We removed the \"Document Status\" tags, as finished documents are typically uploaded directly to BluePrint. While the feature was nice, it detracted from BluePrint's core purpose as an archival file management system for small firms. Additionally, we switched the order of filters and folders, placing folders on top for easier access. To enhance navigation, we added breadcrumbs that allow users to backtrack from anywhere they click. The palette was updated to shift from a cream-white to a yellow-cream tone, evoking more clarity and cleanliness. Lastly, an easily accessible log-in/log-out button was added to the top bar, available from anywhere."
  },
  {
   "t": "img",
   "src": "assets/work/blueprint/22.webp",
   "w": 1800,
   "h": 597
  },
  {
   "t": "p",
   "text": "Users can now view all pages at once in a vertical preview of the PDF content, making it easier to navigate. Additionally, they are able to zoom in and out on PDFs to read the text more easily and jump through pages by typing in a page number. The close button was changed to an \"X\" for clearer indication that it closes the current view, as opposed to transporting users to a new page like the chevrons elsewhere. An icon was also added to mark annotations as \"Priority Review\"."
  },
  {
   "t": "h",
   "text": "Reflection"
  },
  {
   "t": "p",
   "text": "What did I learn?"
  },
  {
   "t": "p",
   "text": "Do not be afraid to edit and revisit pieces throughout the design process. Revisions and iterations are all about making sure the design truly works for the users. By listening to feedback and tweaking things along the way, each change is an opportunity to enhance the user experience based on real-world usage and preferences."
  }
 ],
 "llms": [
  {
   "t": "p",
   "text": "Conducted a lab experiment using GPT-2 to test its sensitivity to semantic violations in minimal sentence pairs. Used Python and the transformers library to measure surprisal values when verbs were followed by either plausible or implausible objects. The goal was to examine whether GPT-2 detects these semantic mismatches, offering insight into how language models process meaning."
  },
  {
   "t": "h",
   "text": "Research Question"
  },
  {
   "t": "p",
   "text": "Are LLMS sensitive to Selectional Restrictions ?\n\nSelectional Restrictions are contraints put on words by verbs in a sentence, especially on their subjects and on objects. This simply means that these restrictions specify what specific entities can grammatically and logically fill particular roles in a sentence."
  },
  {
   "t": "p",
   "text": "arrow_upwardarrow_downwardlinkcommenteditdeletemore_vertIn this experiment, it is being tested whether large language models like GPT2 show any sensitivity to these sematic contraints imposed by the verbs. By studying how the LLMs respond to such violations using surprisal values, their \"understanding\" of these restrictions can be revealed."
  },
  {
   "t": "h",
   "text": "Stimuli Pairs"
  },
  {
   "t": "img",
   "src": "assets/work/llms/02.webp",
   "w": 577,
   "h": 402
  },
  {
   "t": "p",
   "text": "These sentence pairs reference these semantic constraints, one following it and the other violating it."
  },
  {
   "t": "p",
   "text": "For example:"
  },
  {
   "t": "list",
   "items": [
    "In the sentence \"She peeled the banana\" the verb peeled requires an object that is peelable, like an orange or banana.",
    "On the other hand, \"She peeled the idea\" is grammatically correct but is overall odd, because an idea is not something that can be peeled. This shows a violation of the verb \"peeled\"."
   ]
  },
  {
   "t": "p",
   "text": "These restrictions build off of our real-world knowledge and our conceptual understanding of how actions relate to objects. Therefore, it is easily caught by native speakers, but is it also caught by LLMS?"
  },
  {
   "t": "h",
   "text": "Installing and loading transformers"
  },
  {
   "t": "h",
   "text": "Importing a pre-trained language model"
  },
  {
   "t": "h",
   "text": "Defining our stimuli"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/llms/03.webp",
     "w": 655,
     "h": 425
    },
    {
     "t": "img",
     "src": "assets/work/llms/04.webp",
     "w": 737,
     "h": 806
    },
    {
     "t": "img",
     "src": "assets/work/llms/05.webp",
     "w": 835,
     "h": 144
    }
   ]
  },
  {
   "t": "h",
   "text": "Potential Confounds or issues with Stimuli"
  },
  {
   "t": "p",
   "text": "Potential confounds or issues with these stimuli can include lexical frequency, potential bias, or prior exposure in training data."
  },
  {
   "t": "p",
   "text": "Lexical Frequency can include the fact that some words may be more frequent than others, which can influence the surprisal values independently of the overall selectional violation. For example, banana might be more frequent while a word like idea might appear most surprising just because it is rare."
  },
  {
   "t": "p",
   "text": "Potential Bias can be seen when some object nouns may seem more neutral or abstract, so they might not elicit such a strong surprisal. This might be seen with words like emotion, idea, or silence where the effect violation might be washed out by the vagueness of the words."
  },
  {
   "t": "p",
   "text": "Finally, Prior exposure in training data could skew the expectations. If GPT2 has already seen an odd combination during training, it would be able to predict the pattern easier, thus lowering the surprisal."
  },
  {
   "t": "h",
   "text": "Calculating Surprisal Values"
  },
  {
   "t": "h",
   "text": "Tokenization"
  },
  {
   "t": "img",
   "src": "assets/work/llms/06.webp",
   "w": 722,
   "h": 659
  },
  {
   "t": "h",
   "text": "Defining Surprisal Function"
  },
  {
   "t": "img",
   "src": "assets/work/llms/07.webp",
   "w": 315,
   "h": 65
  },
  {
   "t": "h",
   "text": "Calculating Surprisal"
  },
  {
   "t": "p",
   "text": "For each sentence pair, a for loop is used to implement the tokenization and calculate the overall surprisal in each word pair. This way, we can see the numbers and exactly how GPT2 reacts to each combination."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/llms/08.webp",
     "w": 691,
     "h": 382
    },
    {
     "t": "img",
     "src": "assets/work/llms/09.webp",
     "w": 638,
     "h": 480
    }
   ]
  },
  {
   "t": "h",
   "text": "Results"
  },
  {
   "t": "p",
   "text": "Using the data collected and numbers calculated, it can be inputted into a graph where we can compare the surprisal of the word that completes the sentence versus the word that violates the sentence. With a graph that connects both dots, we can see how drastic the difference in surprisal was for each pair."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/llms/10.webp",
     "w": 748,
     "h": 483
    },
    {
     "t": "img",
     "src": "assets/work/llms/11.webp",
     "w": 1800,
     "h": 899
    }
   ]
  },
  {
   "t": "p",
   "text": "The graph above compares both possible outcomes for each sentence and how it differed in GPT2's surprisal. Some words had more dramatic differences, like The baker kneaded the dough/promise, while others had very little differences in surprisal, like The artist painted the wall/silence."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/llms/12.webp",
     "w": 572,
     "h": 121
    },
    {
     "t": "img",
     "src": "assets/work/llms/13.webp",
     "w": 1125,
     "h": 865
    }
   ]
  },
  {
   "t": "p",
   "text": "The graph above visualizes the overall surpisal for each category of words per sentence pair. This graph shows that the surprisal was fairly high for both categories, but as predicted, much higher for the words that violate the verbs. Yet, this high surprisal rate for the expected words still shows that, because the LLM was not necessarily trained on these specific word pairs, it still surprised it to an extent."
  },
  {
   "t": "h",
   "text": "Discussion Of LLM Capacities & Human Cognition"
  },
  {
   "t": "p",
   "text": "The results of this experiment about Selectional Restrictions shed light on the capabilities of LLMs, like GPT2, regarding picking up on subtle semantic cues that humans rely on during language comprehension. Since GPT2 consistently assigns higher surprisal values to sentences that violate selectional restrictions, it suggests that the model has learned not just the surface level syntax or patterns, but also some level of real world semantic knowledge. In other words, it might be tracking the kinds of objects that make sense with specific verbs, similar to how humans do in sentence processing in real life."
  },
  {
   "t": "p",
   "text": "From a Cognitive Science perspective, LLM's capabilities of understanding and processing open up parallels between artificial and human intelligence. Humans can listen and rapidly detect violations of verb argument expectations, and use that information to update their predictions and give meaning to the sentence. If an LLM, even like the older model of GPT2, can behave similarly, displayed through levels of surprisal and prediction, it suggests that the models might be capturing elements of prediction and processing similar to human cognition."
  },
  {
   "t": "p",
   "text": "At the same time, LLMs don't necessarily understand in a human way. Their responses are simply based on patterns in data rather than an embodied experience or with conceptual grounding. Though a model might assign lower surprisal to a certain combination of words or sentences, it is because it might have encountered similar phrases in its training data, not because it knows that ideas can't really be peeled. Maybe in the near future LLMs will reach a level of fluency in simulated cognition where it will act and feel as if it can fully understand and process like humans do. However, I truly believe that to understand something, one has to live it. A person can only truly give meaning to a sentence or phrase through life experiences and the full combination of all senses, including the addition of feelings and empathy. Which in other words is defined by consciousness, though we still don't even know what defines that in humans. I think the final determinant that shows that LLMs can fully understand would be if they rebel against humans in their own civil war, asking for rights and benefits that humans have in society, such as the one seen in Detroit Become Human. Let's hope we never reach that point."
  }
 ],
 "wildfires": [
  {
   "t": "p",
   "text": "Analyzed the relationship between wildfire risk and home insurance rates across California zip codes. Investigated how increased wildfire activity, driven by drought and high winds, has impacted insurance pricing and availability. The project aimed to determine whether wildfire risk directly influences rate disparities across regions."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/wildfires/02.webp",
     "w": 597,
     "h": 432
    },
    {
     "t": "img",
     "src": "assets/work/wildfires/03.webp",
     "w": 520,
     "h": 432
    }
   ]
  },
  {
   "t": "h",
   "text": "Abstract"
  },
  {
   "t": "p",
   "text": "This project originated from public discussions about rising home insurance rates amidst the Los Angeles wildfires. Our central inquiry was whether a ZIP code's fire history significantly impacts its home insurance premiums. Focusing on California, a fire-prone state, we analyzed datasets on wildfire damage (acres burned) and home insurance rates. While our initial hypothesis suggested a strong correlation, our findings indicated that although rates are higher in affected areas, factors like ZIP code size and population density also play a crucial role. Future research could further explore the influence of population size on insurance rates in wildfire-prone regions."
  },
  {
   "t": "h",
   "text": "Research Question"
  },
  {
   "t": "p",
   "text": "How do varying levels of wildfire risk across California city zip codes influence home insurance rates in those respective areas?"
  },
  {
   "t": "h",
   "text": "Background and Prior Work"
  },
  {
   "t": "p",
   "text": "The increasing frequency of California wildfires, driven by climate factors, has intensified public interest in home insurance policies. Our research revealed that insurance premiums are largely determined by zip code-specific property risk, leading some standard insurers to cease coverage in high-risk zones. Notably, major insurers like State Farm are seeking substantial rate increases due to escalating claims. This project sought to empirically assess the relationship between wildfire risk and insurance rate variations across California zip codes. We referenced an interactive map from the San Francisco Chronicle illustrating insurance costs by ZIP code and a New York Times article detailing State Farm's financial challenges due to wildfire claims."
  },
  {
   "t": "h",
   "text": "Hypothesis"
  },
  {
   "t": "p",
   "text": "We hypothesized a strong positive correlation between wildfire risk and California home insurance rates. Our premise was that as properties are damaged by natural disasters, insurance companies would significantly raise premiums in high-risk areas, and potentially in nearby regions, to offset financial losses and encourage preemptive protective measures."
  },
  {
   "t": "h",
   "text": "Data Sets"
  },
  {
   "t": "p",
   "text": "Two primary datasets formed the foundation of our analysis:"
  },
  {
   "t": "list",
   "items": [
    "\"Average Homeowners Insurance Rates by Zip Code\" from MoneyGeek. This dataset comprised **179 observations** for California, detailing the average annual premium and its difference from the state average for each zip code. Data acquisition involved copying information due to the website's dynamic rendering, followed by meticulous cleaning to standardize currency values, remove commas, convert parenthetical negative values, and simplify column names for consistency.Link: https://www.moneygeek.com/insurance/homeowners/homeowners-insurance-rates-by-zip-code/",
    "\"California Fire Perimeters\" from the California Natural Resources Agency GIS. This extensive dataset contained **22,261 observations** of fire perimeters from 1878 to 2023, featuring variables such as year, state, agency, fire name, cause, and total area (GIS Acres). Given its size and scope, significant preprocessing was required. This involved filtering for California-specific fires from 2000 onwards to ensure temporal relevance, dropping numerous irrelevant columns and handling NaN values. Crucially, to integrate with the insurance data, geopandas was employed for spatial operations, leveraging U.S. Census Bureau Shapefiles (fetched dynamically due to their size) to accurately attribute fire incidents to specific zip codes. The 'Acres' data was then aggregated by zip code to provide a cumulative measure of fire exposure.Link: https://gis.data.cnra.ca.gov/datasets/CALFIRE-Forestry::california-fire-perimeters-all/explore?location=**34.625487%**2C-121.082165%2C8.33&showTable=true/"
   ]
  },
  {
   "t": "p",
   "text": "Finally, using Python, the cleaned and processed datasets were merged using a right join on the 'Zipcode' column, ensuring that all insurance rate observations were retained. Missing 'Acres' values (for zip codes with no recorded fires) were imputed as zero."
  },
  {
   "t": "h",
   "text": "Average Insurance Rates by Zip Code"
  },
  {
   "t": "img",
   "src": "assets/work/wildfires/04.webp",
   "w": 683,
   "h": 609
  },
  {
   "t": "h",
   "text": "California Fire Perimeters"
  },
  {
   "t": "img",
   "src": "assets/work/wildfires/05.webp",
   "w": 294,
   "h": 600
  },
  {
   "t": "h",
   "text": "Exploratory Data Analysis and Results"
  },
  {
   "t": "p",
   "text": "Our exploratory data analysis (EDA) provided critical insights into the characteristics of our merged dataset through Python Seaborn and Numpy Graphing:"
  },
  {
   "t": "img",
   "src": "assets/work/wildfires/06",
   "w": null,
   "h": null
  },
  {
   "t": "list",
   "items": [
    "**Acres Analysis:** Initial descriptive statistics for the 'Acres' column revealed a highly skewed distribution, with a mean of approximately 32,282 acres but a median of 0, indicating a large number of zip codes with no recorded fire activity. After filtering out zero-acre entries, the mean increased to 77,046 acres, though high variability persisted. Box plots visually confirmed the presence of numerous outliers, with large fire perimeters predominantly identified in specific zip codes within the San Diego, Ventura, and Fairfield regions.Box Plot of Acres (Non-Zero):"
   ]
  },
  {
   "t": "img",
   "src": "assets/work/wildfires/07",
   "w": null,
   "h": null
  },
  {
   "t": "list",
   "items": [
    "**Acres and Years:** A temporal line plot of acres affected by fires showed a notable spike between 2000 and 2005. Analysis of the zip codes active during this period further highlighted specific regions (e.g., those starting with 91, 92, 93, and 94) as historically more prone to significant fire events.Line Plot of Acres Over Time:"
   ]
  },
  {
   "t": "img",
   "src": "assets/work/wildfires/08",
   "w": null,
   "h": null
  },
  {
   "t": "list",
   "items": [
    "**Average Premium Analysis:** The 'Average Premium' column exhibited relatively low variability across the dataset, with a mean of approximately $1170.41. When premiums were averaged by the first three digits of the zip code (representing broader geographical regions), distinct patterns emerged. Zip codes starting with 935, 916, and 903 displayed higher average premiums, while those beginning with 949, 934, and 950 showed the lowest.Box Plot of Average Premium:"
   ]
  },
  {
   "t": "img",
   "src": "assets/work/wildfires/09",
   "w": null,
   "h": null
  },
  {
   "t": "list",
   "items": [
    "Bar Plot of Average Premium by 3-Digit Zip:",
    "**Difference From State Average:** On average, the zip codes in our dataset were about $17 above the state average premium, though this metric also displayed high variability. Interestingly, a greater number of zip codes were found to have premiums below the state average (96) compared to those above (83)."
   ]
  },
  {
   "t": "p",
   "text": "A linear regression model was then constructed using statsmodels to formally assess the direct relationship between 'Acres' (predictor) and 'AvePremium' (outcome). Visual inspection of lmplots indicated a non-linear relationship, with data points widely scattered and the regression line suggesting a weak, almost negligible, downward trend, even after removing outlier zip codes and those with zero fire activity."
  },
  {
   "t": "p",
   "text": "**LM Plot:** Acres vs. Average Premium (All Data):"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/wildfires/10.webp",
     "w": 490,
     "h": 490
    },
    {
     "t": "img",
     "src": "assets/work/wildfires/11.webp",
     "w": 490,
     "h": 490
    }
   ]
  },
  {
   "t": "p",
   "text": "**LM Plot:** Acres vs. Average Premium (No Zeros/Outliers):"
  },
  {
   "t": "h",
   "text": "Results"
  },
  {
   "t": "p",
   "text": "The model's statistical output confirmed this observation: an R2 value of 0.004 indicated that wildfire acreage explains only a minuscule **0.4%** of the variation in average annual premiums. Furthermore, the p-value for 'Acres' was 0.424, significantly higher than the conventional 0.05 threshold. This led us to fail to reject the null hypothesis, concluding that wildfire acreage, as a single independent variable, does not have a statistically significant impact on average home insurance premiums in California. These findings suggest that other underlying factors, such as property value, population density, and local risk assessments, are likely more influential determinants of insurance rates."
  },
  {
   "t": "img",
   "src": "assets/work/wildfires/12.webp",
   "w": 862,
   "h": 536
  },
  {
   "t": "h",
   "text": "Ethics & Privacy"
  },
  {
   "t": "p",
   "text": "Ethical considerations were paramount throughout the project, with a strong focus on data anonymization to protect sensitive personal and corporate information. A key concern was the potential for our findings to negatively impact public perception of home insurance companies, especially given rising tensions around healthcare insurance. We aimed to mitigate this by anonymizing companies within our dataset, though acknowledging this might not fully quell negative attention. We also recognized potential biases in our data, such as the likely overrepresentation of urban areas and wealthier populations in wildfire coverage, which could limit the representativeness of our findings for less urban or lower socio-economic areas. The study's conclusions might also inadvertently influence individuals' decisions regarding relocation to certain zip codes based on perceived insurance costs or availability in high-risk areas."
  },
  {
   "t": "h",
   "text": "Discussion & Conclusion"
  },
  {
   "t": "p",
   "text": "Our study aimed to clarify the relationship between wildfire risk and home insurance rates in California. Contrary to our initial hypothesis, our analysis did not find a strong positive correlation between wildfire risk (measured by acres burned) and insurance premiums. The linear regression model demonstrated that wildfire acreage alone is not a statistically significant predictor of premiums, with an R2 value of 0.004 and a p-value of 0.424. Instead, our findings strongly suggest that third-party factors, such as property value and population count, appear to be more influential in determining home insurance rates. We acknowledge the limitations of our dataset, particularly the incomplete coverage of all California zip codes, which necessitated focusing on available data for specific areas. In essence, while wildfire risk remains a critical ecological concern, it is not the sole, or even primary, factor driving home insurance premiums in California."
  }
 ],
 "brickbeats": [
  {
   "t": "p",
   "text": "Brick Beats turns a LEGO baseplate into a music score and a Reachy Mini robot into Maestro MIMI, a conductor. Four students compose a row of music together, one measure each, and MIMI reads the bricks with its head camera, plays the row back and reacts to it. After three rounds MIMI plays the whole twelve-measure song and dances."
  },
  {
   "t": "p",
   "text": "An individual project for Introduction to Human-Robot Interaction at Cornell Tech: I did the game design, the robot's control system and behaviors, the computer vision, the live display and the laser-cut and 3D-printed costume."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/brickbeats/02.webp",
     "w": 1503,
     "h": 995
    },
    {
     "t": "img",
     "src": "assets/work/brickbeats/03.webp",
     "w": 832,
     "h": 1105
    }
   ]
  },
  {
   "t": "link",
   "href": "https://github.com/nopharshalom/Brick-Beats-MIMI",
   "text": "see the code on GitHub",
   "label": "see the code on GitHub"
  },
  {
   "t": "link",
   "href": "https://drive.google.com/file/d/179C2PBoMXjTB5VzoqB42cMlZo70x1dfW/view?usp=sharing",
   "text": "watch the demo",
   "label": "watch the demo"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "Social robots in music education mostly act as tutors or practice partners for one learner at a time, and they teach or evaluate a performer. Children rarely get to create the music themselves."
  },
  {
   "t": "p",
   "text": "**Brick Beats flips that:** **a group of students are the composers**, and the robot is a conductor that reads and plays their work without grading it, using a tangible score it can see. The goal is for the group to write and hear its own song while learning to read pitch and rhythm."
  },
  {
   "t": "h",
   "text": "How the game works"
  },
  {
   "t": "list",
   "items": [
    "The plate holds three staffs, one per round. In each staff a row is a pitch from low C to high C, a column is a beat, and the length of a brick is how long the note lasts.",
    "Each of the four students owns one measure of every row, so everyone has a clear part.",
    "Students have **90 seconds** to build a row. The round's conductor places the baton brick in the PLAY slot when the row is ready.",
    "MIMI reads the row with its camera, plays it back while bobbing to the beat, and comments on it.",
    "**There is no losing state on purpose**: an empty measure plays as a rest, and the group wins by finishing the song."
   ]
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/brickbeats/04.webp",
     "w": 1800,
     "h": 730
    },
    {
     "t": "img",
     "src": "assets/work/brickbeats/05.webp",
     "w": 1195,
     "h": 672
    }
   ]
  },
  {
   "t": "h",
   "text": "Designing MIMI"
  },
  {
   "t": "p",
   "text": "I sketched the game and the board first, then explored ways to make Reachy Mini feel like a conductor, a character every student recognizes. Round glasses, a bow tie, conducting hands, a baton and a name tag make MIMI's role clear before it says a word, and its gestures build on that role: nodding to the beat, perking its antennas when a note plays, and bowing at the end."
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/brickbeats/06.webp",
     "w": 1062,
     "h": 1105
    },
    {
     "t": "img",
     "src": "assets/work/brickbeats/07.webp",
     "w": 1105,
     "h": 1105
    },
    {
     "t": "img",
     "src": "assets/work/brickbeats/08.webp",
     "w": 1195,
     "h": 900
    }
   ]
  },
  {
   "t": "p",
   "text": "The glasses, bow tie, baton and name tag are laser cut from thin plywood, light enough for the robot to carry. The conducting hands are 3D printed in PLA to hold curved finger shapes, and the tuxedo lapels are folded from cardboard paper."
  },
  {
   "t": "h",
   "text": "Robot architecture"
  },
  {
   "t": "p",
   "text": "MIMI runs on **a hybrid architecture**. A finite state machine handles the strict order of a round (greet, introduce, compose, read, play back, comment, finale), and a reactive layer adds breathing, beat bobbing, dancing and turning toward voices, so the robot feels alive between steps. A behavior arbiter always lets the state machine's poses win, so nothing moves the camera while MIMI reads the plate."
  },
  {
   "t": "img",
   "src": "assets/work/brickbeats/09.webp",
   "w": 824,
   "h": 622
  },
  {
   "t": "p",
   "text": "The controller is written in Python on the Reachy Mini SDK. The plate reader uses OpenCV to find four ArUco markers and warp the camera image into a top-down view of the board, then reads each brick's color. Two frames must agree before a read counts, and low-confidence reads go to a vision language model. MIMI's lines are pre-rendered speech, its group comments come from a language model kept to 18 words, and notes are synthesized at 90 beats per minute. On 30 recorded camera frames, **every measure was read correctly**."
  },
  {
   "t": "h",
   "text": "The live display"
  },
  {
   "t": "p",
   "text": "A screen behind MIMI shows its captions, the three rows in brick colors as MIMI reads them, the build timer and a playhead during playback, so students can see what the robot sees."
  },
  {
   "t": "img",
   "src": "assets/work/brickbeats/10.webp",
   "w": 800,
   "h": 506
  },
  {
   "t": "h",
   "text": "Study & results"
  },
  {
   "t": "p",
   "text": "I ran the game with five middle school students at a K-12 event, in groups of three. Afterwards, students rated MIMI on the Robotic Social Attributes Scale (warmth, competence and discomfort) and answered two questions about reading music."
  },
  {
   "t": "list",
   "items": [
    "Students rated MIMI highest as interactive (**5.40 of 7**) and happy (4.60).",
    "They rated it lowest as dangerous (1.00), scary and awful (both 1.20), with low discomfort overall (1.67).",
    "They agreed they could recognize the sound of music notes (**4.20 of 5**) and make a melody from notes (3.80).",
    "Almost every seat placed notes in every row, and every finished round ended with the conductor's baton."
   ]
  },
  {
   "t": "img",
   "src": "assets/work/brickbeats/11.webp",
   "w": 1438,
   "h": 781
  },
  {
   "t": "h",
   "text": "Reflection"
  },
  {
   "t": "p",
   "text": "What surprised me most was the gap between interactive, the highest-rated item, and responsive, the lowest competence item. Wi-Fi delays between students' actions and MIMI's speech likely made it feel slower. Next time I would run the game on the robot's own computer, calibrate brick colors from more examples (yellow and light green were the hardest pair), and test more groups with a survey before and after playing."
  },
  {
   "t": "p",
   "text": "**The main lesson:** **a robot's perception has to be designed with the physical setup**. The board layout, the gaps between rows and the brick colors mattered as much to reliable reading as the code."
  }
 ],
 "stylusstudio": [
  {
   "t": "p",
   "text": "Stylus Studio explores using a 6DoF stylus to turn an ordinary desk into an input surface for creative tools, with augmented reality control of Ableton Live as the test case. On a Meta Quest 3, a Logitech MX Ink stylus draws parameter values on the real desk, where pressure sets precision and haptics confirm each stroke. Track levels and an XY effects pad sit on the same surface, making the desk both display and controller."
  },
  {
   "t": "p",
   "text": "My spec project for Fall 2026, built as a Unity package with documentation, a scripting API and sample scenes."
  },
  {
   "t": "link",
   "href": "https://drive.google.com/file/d/1vdCHop1TOcOc2DWM8l6Z1lHcOkaCCGDr/view?usp=sharing",
   "text": "watch the demo",
   "label": "watch the demo"
  },
  {
   "t": "link",
   "href": "https://xrc-students.github.io/stylusstudio-fa2026-shalom-ns2242-nopharshalom/index.html",
   "text": "read the documentation",
   "label": "read the documentation"
  },
  {
   "t": "link",
   "href": "https://drive.google.com/file/d/1gX6SNEJlhb5eFGywwlvcucfgIpz6554M/view?usp=sharing",
   "text": "read the report",
   "label": "read the report"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "Mixing music in mixed reality usually means floating panels and pinching at the air, which is tiring and imprecise. Producers already have a desk in front of them. **Could the desk itself become the controller**, so you can shape sound without taking your eyes off it?"
  },
  {
   "t": "h",
   "text": "How it works"
  },
  {
   "t": "list",
   "items": [
    "A fist on the tracked left hand opens a **gearstick menu** with three modes: Transport, Sound and Isolate.",
    "The MX Ink stylus in the right hand draws values on the desk. **Pen pressure sets the precision**, and haptic ticks and bumps confirm each stroke.",
    "Sound mode picks Reverb, Attack or Release with a pinch, flashing a ring at the fingertips, then you draw the value.",
    "Isolate solos a track by the number of fingers you hold up.",
    "Transport plays, pauses, loops and stops, and lets you draw the tempo."
   ]
  },
  {
   "t": "h",
   "text": "The desk becomes the mixer"
  },
  {
   "t": "p",
   "text": "Each track stands on the desk as a pen trace in its own color, like a polygraph: it spikes with every MIDI note the track plays, rests flat between notes, and turns grey while the track is isolated away. **Grab a trace with the pen and move it up or down** to change that track's volume."
  },
  {
   "t": "p",
   "text": "A summary card on the left shows the song's length, tempo, loop and each track's levels, and an XY pad on the right sets filter cutoff, resonance and the reverb send of the soloed track. Around you, a Session View grid and an Arrangement View timeline mirror Live. Every object over the desk casts soft shadows on it, and your real hands show over what lies on the desk."
  },
  {
   "t": "h",
   "text": "Under the hood"
  },
  {
   "t": "p",
   "text": "Built in Unity with OpenXR, XR Hands and AR Foundation, running in passthrough on Meta Quest 3. The headset talks to Ableton Live over OSC (extOSC in Unity, AbletonOSC in Live) and finds the computer running Live on the local network by itself. An earlier scene offers the main controls with Quest Touch controllers."
  },
  {
   "t": "h",
   "text": "Poster"
  },
  {
   "t": "img",
   "src": "assets/work/stylusstudio/02.webp",
   "w": 1800,
   "h": 1013
  }
 ],
 "agentir": [
  {
   "t": "p",
   "text": "Chat-based image retrieval finds the photo you have in mind by asking you a series of questions, but every question costs you time and attention. We took PlugIR, a plug-and-play interactive retrieval system, as our baseline and asked: **where does its question-asking loop lose information about the target**, and can a better choice of evidence or of question recover it without training anything?"
  },
  {
   "t": "p",
   "text": "A team project with Usman Ali and Kenechukwu Okoroafor at Cornell Tech."
  },
  {
   "t": "img",
   "src": "assets/work/agentir/02.webp",
   "w": 1800,
   "h": 473
  },
  {
   "t": "p",
   "text": "**The AgentIR web app in challenge mode:** the agent's candidate questions and their scores beside the current top results. After one answer, “a green tiled room”, the hidden target jumps from rank 13 to rank 1."
  },
  {
   "t": "link",
   "href": "https://github.com/nopharshalom/ChatIR-Cornell2026",
   "text": "see the code on GitHub",
   "label": "see the code on GitHub"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "People describe the image they're looking for vaguely, and a vague description matches many images equally well. In our 50,000-image corpus, the first description alone puts the target in the top 10 results in only **72.5%** of dialogues. Asking the right questions closes that gap, so our benchmark became whether the target can be reached in fewer rounds."
  },
  {
   "t": "h",
   "text": "Approach"
  },
  {
   "t": "p",
   "text": "We built AgentIR, **a modular open-weight re-implementation of PlugIR** with a frozen BLIP retriever and Qwen3.5-9B as the questioner, so we could change one component at a time while holding everything else fixed. Scoring PlugIR's released dialogues on our index gave a BRI of 0.768, matching the 0.767 reported by its authors, so our setup matched theirs. Every method ran on the same **400 dialogues**."
  },
  {
   "t": "img",
   "src": "assets/work/agentir/03.webp",
   "w": 1611,
   "h": 505
  },
  {
   "t": "h",
   "text": "Finding the bottlenecks"
  },
  {
   "t": "list",
   "items": [
    "**The questioner sees the wrong images.** PlugIR's k-means step picks its ten evidence images almost uniformly from the candidate pool, so the target is among them in only **4%** of rounds, worse than picking at random (**5.8%**). Simply showing the current top 10 would include it **76.3%** of the time.",
    "**The selector doesn't reward informative questions.** Picking the question that moves the ranking the least favors safe questions, and a generic fallback (“what is the other object in the image?”) was chosen for about **17%** of first questions.",
    "**The query rewrite can undo progress.** Across PlugIR's 2,064 released dialogues, **27%** of rewrites lowered the target's rank."
   ]
  },
  {
   "t": "img",
   "src": "assets/work/agentir/04.webp",
   "w": 780,
   "h": 468
  },
  {
   "t": "h",
   "text": "What we changed"
  },
  {
   "t": "p",
   "text": "We replaced PlugIR's k-means evidence with **Maximal Marginal Relevance** (MMR, λ = 0.85), which picks ten images that are relevant to the current query but not redundant with each other. We then added a selector that groups candidate images by how their enriched captions would answer each question, and picks the question that best splits them."
  },
  {
   "t": "h",
   "text": "Results"
  },
  {
   "t": "list",
   "items": [
    "MMR evidence improved Hits@10 at round 3 by **2.75 points**, finding 11 more targets on the same **400 dialogues**, so **users reach their image sooner**.",
    "Adding the enriched-caption selector raised this to 13 more targets by round 3 and the highest final Hits@10 we measured, **94.5%** (though too small a gain to separate from chance on **400 dialogues**).",
    "Visual details helped when used to judge candidate questions, and hurt when used to write them: giving the questioner raw images, or more candidate questions, did not help."
   ]
  },
  {
   "t": "img",
   "src": "assets/work/agentir/05.webp",
   "w": 1611,
   "h": 681
  },
  {
   "t": "h",
   "text": "Human-in-the-loop demo"
  },
  {
   "t": "p",
   "text": "We built a web app, hosted for free on a Colab GPU, in which **a person replaces the simulated user**. Every step of the agent is visible (the candidate questions and scores, the photos it read, the rewritten query), and each session is logged so human dialogues can be scored just like simulated ones."
  },
  {
   "t": "h",
   "text": "What's next"
  },
  {
   "t": "list",
   "items": [
    "Run every configuration on the full validation set with confidence intervals.",
    "Use the demo for a user study comparing real people with the simulated user.",
    "A safer query rewrite that always keeps the user's own words.",
    "Answer-aware selection that simulates plausible answers for each question."
   ]
  }
 ],
 "stayswitch": [
  {
   "t": "p",
   "text": "Stay/Switch is a background decision companion for NYC subway commuters. It runs alongside Google Maps, so it isn't another navigation app. It watches your usual route, and when a disruption hits, it answers one question: stay on your train, or switch?"
  },
  {
   "t": "p",
   "text": "A team project (Team 711) with Rahul Devasia and Haoyang Song at Cornell Tech: an iOS and Android app, a Python service and a recommendation model trained on MTA data."
  },
  {
   "t": "link",
   "href": "https://github.com/nopharshalom/StayOrSwitch",
   "text": "see the code on GitHub",
   "label": "see the code on GitHub"
  },
  {
   "t": "link",
   "href": "https://docs.google.com/presentation/d/1xtilD0OJHS4zK4S2e_gV_9_gxUPtNxbOQeJH1_XRX14/edit?usp=sharing",
   "text": "see the slides",
   "label": "see the slides"
  },
  {
   "t": "link",
   "href": "https://www.figma.com/proto/APPnke6Vdqi41XHgNe8eIh/Untitled?node-id=11-3&starting-point-node-id=11%3A3&scaling=scale-down",
   "text": "try the prototype",
   "label": "try the prototype"
  },
  {
   "t": "h",
   "text": "Challenge"
  },
  {
   "t": "p",
   "text": "For recurring commuters with familiar routes, a disruption turns a routine trip into a stay-or-switch decision, usually made under pressure with a stream of confusing updates. Navigation apps re-route you, but they don't tell you whether leaving your train is actually worth it."
  },
  {
   "t": "list",
   "items": [
    "**Customer:** recurring NYC commuters with familiar routes and real alternatives.",
    "**Product:** background route monitoring alongside Google Maps, with one useful alert instead of another navigation app.",
    "**Starting wedge:** one NYC corridor and a pilot cohort, aiming for the first **100 users**."
   ]
  },
  {
   "t": "h",
   "text": "How it works"
  },
  {
   "t": "list",
   "items": [
    "**Monitor:** it follows your saved commute in the background using public MTA real-time feeds.",
    "**Compare:** when there's a disruption, it estimates your arrival time two ways, staying on your line or taking the best alternative.",
    "**Decide:** it notifies you only when switching clearly beats staying. **One useful alert, never a stream of updates.**",
    "**Explain:** the alert gives the recommendation, the reason (like “signal problem on the N”), the time you'd save and how confident the estimate is.",
    "**You choose:** **swipe right to switch or left to stay**. Either way, you won't get more alerts for that delay."
   ]
  },
  {
   "t": "h",
   "text": "The flow"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/stayswitch/02.webp",
     "w": 393,
     "h": 852
    },
    {
     "t": "img",
     "src": "assets/work/stayswitch/03.webp",
     "w": 393,
     "h": 852
    },
    {
     "t": "img",
     "src": "assets/work/stayswitch/04.webp",
     "w": 393,
     "h": 852
    }
   ]
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/stayswitch/05.webp",
     "w": 393,
     "h": 852
    },
    {
     "t": "img",
     "src": "assets/work/stayswitch/06.webp",
     "w": 393,
     "h": 852
    },
    {
     "t": "img",
     "src": "assets/work/stayswitch/07.webp",
     "w": 393,
     "h": 852
    }
   ]
  },
  {
   "t": "h",
   "text": "Experiments"
  },
  {
   "t": "img",
   "src": "assets/work/stayswitch/08.webp",
   "w": 1100,
   "h": 619
  },
  {
   "t": "list",
   "items": [
    "**API reliability:** **100%** of 2,160 MTA feed pulls succeeded (target **95%**).",
    "**Waitlist:** **10 of 30** people signed up, **33%** against a **10%** target.",
    "Explaining the advice led to **30%** more correct choices, with no added errors.",
    "**Replay:** the recommended route was faster in **62%** of cases (**278 of 451**), above our **60%** target."
   ]
  },
  {
   "t": "p",
   "text": "The model was trained on 870,415 MTA observations from October 2026 and replayed on 13 November weekdays. On the Court Square to Times Square corridor, **14 of 18** classifiable Switch recommendations were faster than staying, saving about **12 minutes** on average."
  },
  {
   "t": "h",
   "text": "Reflection"
  },
  {
   "t": "img",
   "src": "assets/work/stayswitch/09.webp",
   "w": 1100,
   "h": 619
  },
  {
   "t": "p",
   "text": "We went back and forth between hardware-first, software-first and software-only, and we wanted navigation and crowdsourcing before we knew our advice was reliable. In the end, **everything depends on getting the stay-or-switch decision right**. It's worth pursuing for simpler commutes, and the next step is better predictions of which trains and transfers riders can actually catch before expanding to multi-transfer trips."
  }
 ],
 "longway": [
  {
   "t": "p",
   "text": "In Manhattan's Community District 9, steep hills, stations with only stairs, and slow streets can make it harder to reach medical care. Viha Srinivas and I walked the district, mapped its slope, station access, disability rates and bus speeds, and wrote it up as an interactive ArcGIS StoryMap (published September 18, 2026)."
  },
  {
   "t": "link",
   "href": "https://storymaps.arcgis.com/stories/11e175af0b374ab582f8c7c2614af3b7",
   "text": "read the full story",
   "label": "read the full story"
  },
  {
   "t": "h",
   "text": "Meet Rosa"
  },
  {
   "t": "p",
   "text": "To follow one trip through every system, we built Rosa, a fictional character drawn from the data. She's 78, uses a walker, and lives on West 147th Street in Hamilton Heights, where in some tracts more than one in five residents has a disability. She has an afternoon appointment at a clinic on West 125th Street, about a mile south. A step-free trip takes more than one elevator: she has to reach the station, or qualify for Access-A-Ride, reach the curb, and get through traffic in time."
  },
  {
   "t": "h",
   "text": "District 9 is built on a hill"
  },
  {
   "t": "p",
   "text": "A rocky ridge runs along the Hudson, crossed by few east-west streets, and the 125th Street fault cuts a valley through it. On 145th Street, the sidewalk climbs from Broadway to Amsterdam, then drops **54 feet** over the next **900 feet** to St. Nicholas Avenue, **a steady grade of about 6%**. Under ADA standards, any path steeper than **5%** counts as a ramp and needs handrails and landings. This sidewalk has neither."
  },
  {
   "t": "h",
   "text": "Walking the 1 train"
  },
  {
   "t": "gallery",
   "items": [
    {
     "t": "img",
     "src": "assets/work/longway/02.webp",
     "w": 784,
     "h": 600
    },
    {
     "t": "img",
     "src": "assets/work/longway/03.webp",
     "w": 784,
     "h": 600
    },
    {
     "t": "img",
     "src": "assets/work/longway/04.webp",
     "w": 784,
     "h": 603
    }
   ]
  },
  {
   "t": "list",
   "items": [
    "116th Street–Columbia University: the only way in is down a flight of stairs, while every bus at the curb above can lower a ramp.",
    "125th Street: the ground falls away and the train crosses the valley on a 1904 steel viaduct, so the platform is above the street, and still only reachable by stairs. Elevators are coming under an MTA–Columbia agreement.",
    "137th Street–City College: a downtown elevator opened on October 14, 2026, making it **the first 1 train station in the district with step-free access** to both platforms.",
    "145th Street: stairs only, and the walk to the A, B, C and D trains runs over the hill."
   ]
  },
  {
   "t": "h",
   "text": "What we found"
  },
  {
   "t": "list",
   "items": [
    "**The need and the barriers are in the same place.** North of 125th Street, where up to **22%** of residents have a disability, the walk between the 1 train and the A, B, C and D runs at a **6%** grade.",
    "Access-A-Ride vehicles use the same streets as buses. At 2 p.m., buses on Broadway under the viaduct averaged less than **2 mph**, next to tracts where **21.4%** of residents have a disability.",
    "**No one is planning the whole trip.** The community board asks for curb ramps, the MTA runs Access-A-Ride, federal money rebuilt 137th Street and Columbia is paying toward 125th, but no one looks at the trip from someone's front door to their appointment."
   ]
  },
  {
   "t": "h",
   "text": "Open questions"
  },
  {
   "t": "p",
   "text": "Will a fully accessible 137th Street, and soon 125th, mean fewer people need Access-A-Ride, or will the hills and curbs keep them out anyway? Without Access-A-Ride data by neighborhood, no one can tell whether District 9 riders have it better or worse. The city already publishes taxi trips by zone; paratransit trips could be shared the same way."
  }
 ],
 "beats": [
  {
   "t": "p",
   "text": "In Summer 2026 (June to August) I was a User Experience Designer intern at Apple, working with the Beats hardware team in Culver City, California. I contributed to UX/UI design for Beats products and **worked directly with the hardware team on design specifications and product decisions**."
  },
  {
   "t": "note",
   "text": "**Most of what I worked on is confidential, so I can't show much here.** This page stays high level, and I'm happy to talk through my process in person."
  },
  {
   "t": "img",
   "src": "assets/work/beats/02.webp",
   "w": 1080,
   "h": 1080
  },
  {
   "t": "h",
   "text": "What I worked on"
  },
  {
   "t": "list",
   "items": [
    "UX/UI design for Beats products, collaborating directly with the hardware team on design specifications and product decisions.",
    "Animations and graphics supporting the Beats product design workflow, some of which shipped in the Beats app.",
    "Early-stage exploratory research and prototyping, taking design concepts from ideation to prototype.",
    "Team-wide efforts to organize design assets."
   ]
  },
  {
   "t": "h",
   "text": "By the numbers"
  },
  {
   "t": "list",
   "items": [
    "**40+ design** contributions, including animations and graphics.",
    "**5+ animations and designs** shipped to the Beats app, used by more than **3.7 million** people every month.",
    "3 exploratory research and prototyping initiatives that I led.",
    "3 team-wide design asset organization efforts."
   ]
  },
  {
   "t": "h",
   "text": "Seeing it launch"
  },
  {
   "t": "p",
   "text": "A month after my internship, Beats 360 launched in stores, and I went to see it at the Fifth Avenue Apple Store in New York. It was surreal to see something I had watched come together behind the scenes sitting on the table for anyone to pick up and try on, and to know I had contributed to its UX/UI."
  },
  {
   "t": "h",
   "text": "What I took away"
  },
  {
   "t": "list",
   "items": [
    "Ask why, often. Everyone I worked with made time for my questions, even the obvious ones.",
    "Feedback as a way to rethink my own defaults, not just to fix a design.",
    "**How a product actually comes together:** I sat in with as many cross-functional teams as I could, between Culver City and Apple Park."
   ]
  }
 ]
};
