import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import '../styles/ProjectDetailPage.css';
import websiteCover from "../images/projectmedia/website-project-cover.png"
import iPermitWorkbook from "../images/projectmedia/iPermit-Workbook.pdf";
import TVInColor from "../images/projectmedia/TigerVerse-In-Color.png";
import VIEPaper from "../images/projectmedia/VIE-CHI-Paper.pdf";
import PerfectPitchSlides from "../images/projectmedia/Perfect-Pitch-Slides.pdf";
import REUPoster from "../images/projectmedia/NSFREU26Poster-OliviaFranken.png"

function ProjectDetailPage() {
  const { projectId } = useParams();
  const [hoveredVideo, setHoveredVideo] = useState(null);
  // Per-video start time set by clicking a timestamp: { [videoIndex]: { seconds, nonce } }
  const [videoStarts, setVideoStarts] = useState({});

  const seekVideo = (videoIndex, seconds) => {
    setVideoStarts(prev => ({ ...prev, [videoIndex]: { seconds, nonce: Date.now() } }));
    const el = document.getElementById(`project-video-${videoIndex}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  // Project data for all your projects
  const projectData = {
    'oops': {
      title: 'Oops!',
      description: 'Looks like there might not be a specific project to show for this skill. It was likely obtained through a specific course.',
      date: null,
      status: null,
      videoUrl: null,
      imageUrl: null,
      caption: '',
      content: {
        sections: [
          {
            heading: '',
            text: ''
          }
        ]
      }
    },
    'xr-cleanroom': {
      title: 'XR Cleanroom Semiconductor Fabrication Simulator',
      description: 'Virtual reality application for the Meta Quest headsets designed in collaboration with electrical computer engineering faculty to aid in semiconductor education.',
      date: 'July 2025',
      status: 'Ongoing',
      // Newest video first. Neither reflects the current state of the project.
      videos: [
        {
          url: 'https://www.youtube.com/embed/tx2KC6Tj7iE',
          caption: "This demo video was recorded in Fall 2025. It provides a fuller look at the project's functionality, development, and design choices, including side-by-side comparisons of specific simulation steps and their real-world counterparts. Please note that this video does not reflect the current state of the project: additional training modules and design changes have been added since the time of recording."
        },
        {
          url: 'https://www.youtube.com/embed/AS8h9n8L7sw',
          caption: "Full demo of the photolithography module from Spring 2025. Please note that this video not only predates the Capitol video, but many recent training modules and design changes as well. Together, these two videos show the transition from handheld iPads to a more modern information center in the simulation."
        }
      ],
      imageUrl: null,
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: 'This is an ongoing virtual reality project built for the Meta Quest headsets using the Unity Game Engine and UltimateXR for accurate hand interactions. The intent is to impose a 3-part system that introduces the user to various parts of the semiconductor fabrication process in an accurate cleanroom environment. This includes step-by-step instruction on how to operate the digital twin version of expensive fabrication equipment that can only be used in a specialized environment. When complete it will feature tutorial, practice, and test modes as well as a PPE (personal protective equipment) section.'
          },
          {
            heading: 'What is a cleanroom?',
            text: 'A cleanroom is a controlled environment used in electronics manufacturing designed to maintain extremely low levels of airborne particles, contaminants, and pollutants such as dust, microbes, and chemical vapors. This environment is maintained to prevent defects throughout a delicate fabrication process.'
          },
          {
            heading: 'How is this VR simulation structured?',
            text: 'Although it is still a work in progress, it is likely that the final version will function more or less like a hallway with different doors to the different modules, where the user can specify how they want to complete that section. Are they new to the equipment and procedures? They should complete the tutorial mode. Are they somewhat experienced but not extremely confident? They should complete the practice mode. Are they ready to show off what they have learned? They are ready for testing mode. Regardless of which mode they choose, PPE will be a requirement every time they enter the simulation.'
          },
          {
            heading: 'What are the different sections and what are their development statuses?',
            bulletPoints: [
              'Photolithography Module: Complete',
              'Reactive Ion Etching (RIE) Module: Complete',
              'Sputtering Module: Work In Progress, upcoming user testing in Spring 2027',
              'PPE Module: Not Started',
            ],
            text: 'Note: We are focused on completing the tutorial modes first since the other versions will simply disable certain features'
          },
          {
            heading: 'Key Features',
            text: 'Modern education requires modern solutions.',
            bulletPoints: [
              'Step-by-step tutorial videos',
              'Highlighted objects for easy first-time navigation',
              'Score-based system enhanced with visual and audio feedback',
              'AI companion, NOVA, for adaptive learning support',
              'Accurate and optimized model assets create an immersive user experience',
              'Intuitive information center ready to assist with any setting changes or needs for module completion'
            ]
          },
          {
            text: 'Want to know more? Feel free to reach out!'
          }
        ]
      }
    },
    'xr-nature': {
      title: 'XR Nature Immersion Studies',
      description: 'This project is a continuation of the research I conducted for my NSF REU in Human Centered Computing in Summer 2026.',
      date: 'Summer 2026',
      status: 'Ongoing',
      videoUrl: null,
      imageUrl: REUPoster,
      squareImage: true,
      caption: 'Poster for this project detailing various study designs, presented at the end-of-summer University of Minnesota Summer Undergraduate Research Expo (SURE).',
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: 'This project consists of a 3-study research design suite, each with a unique purpose when it comes to understanding human perception of virtualized natural features. In the summer of 2026, we laid the groundwork for the design of these studies, and we hope to run the first in the fall of 2026 through interdisciplinary collaboration across University of Minnesota, Mizzou, and Colorado State.'
          },
          {
            heading: 'Importance',
            text: 'Once these studies are eventually run, their results could have serious implications for stress-reduction therapies in clinical settings, as well as everyday wellness as XR technology becomes more accessible to the average consumer. They will provide meanginful insights to behavioral psychologists, and design recommendations for XR developers.',
          },
          {
            heading: 'Can you briefly explain each study?',
            bulletPoints: [
              'Study 1: Virtual Nature Preference Survey | Online Prolific survey consisting of 2D screenshots of curated virtual nature environments across a range of biomes. The goal is to see if certain landscapes or nature features are universally restorative, and/or if demographics play a role in nature preference.',
              'Study 2: Immersive Follow-Up Study | This study will build off the results from Study 1, where we will select certain highly or lowly rated environments to be tested for stress reduction effects immersively. The goal is to see if people were able to accurately predict which nature features would be more restorative (i.e. provide greater stress reducing benefits) in 3D, just based on the 2D photograph.',
              'Study 3: Mixed Reality Workspace Study | This study will leverage the Apple Vision Pro to deliver mixed reality plant stimuli around a series of stress-inducing tasks. Users will be asked to complete a variety of additional tasks in MR to measure their creativity and attention levels. The goal is to determine whether virtual plants in an office can provide similar cognitive benefits to real physical plants, and to measure the user\'s perception of visual realism.',
            ]
          },
          {
            heading: 'Please note...',
            text: '...that this is active and ongoing research. If you\'d like to collaborate or learn more, feel free to reach out!'
          }

        ]
      }
    },
    'vie-pipeline': {
      title: 'VIE VR Immersive Eye Tracking',
      description: 'VIE (VR Immersive Eye Tracking) is an open-source, five-module framework that takes VR eye tracking research from scene preparation and gaze collection through hypothesis testing and 3D visualization.',
      date: 'June 2026',
      status: 'Ongoing',
      // Multiple videos: list in display order, each with its own caption.
      videos: [
        {
          url: 'https://www.youtube.com/embed/sr8Iic0bnMs',
          caption: 'Video 1: a walkthrough of the configuration options in GazeStats, VIE\'s analysis module. This video covers GazeStats only. The other four modules are not shown here.'
        },
        {
          url: 'https://www.youtube.com/embed/OgrUMcTd0kg',
          caption: 'Video 2: the video figure from our CHI resubmission, showing real RIE student user testing data and Varjo XR-4 calibration accuracy data being run through GazeStats. This video also focuses on GazeStats; the other four modules are not demonstrated here.'
        }
      ],
      imageUrl: null,
      // Optional: paper embedded at the very bottom, above the back button
      paperUrl: VIEPaper,
      paperCaption: 'Our CHI paper describing all five VIE modules and both evaluations. I am the first author. Sadly, this paper has been rejected twice, so it remains an unpublished draft we aim to improve further for VRST 2027.',
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: 'VIE is an open-source framework for researchers who use eye tracking in VR studies. Gaze research in practice usually means stitching together separate tools for scene preparation, gaze recording, validation, statistics, and visualization. VIE brings this workflow together in five interoperable modules that can be used independently or in combination, and it is the subject of a paper we have submitted to CHI.'
          },
          {
            heading: 'The five modules',
            text: 'VIE covers the whole path from setting up a scene to presenting results:',
            bulletPoints: [
              'SceneProbe: a Unity utility that scans a scene and flags objects with missing colliders or tags, so gaze targets are set up correctly before any data is collected.',
              'GazeLog: records object-level gaze dwell events and training-step progression during a VR session, outputting CSV files.',
              'GazeReplay: lets a researcher review recorded gaze directly in the Unity editor, as heatplots or scantrails, to quickly check data quality.',
              'GazeStats: a Python application with a locally hosted GUI that computes attention metrics, integrates survey and task data, and runs hypothesis tests.',
              'GazeMap: a Blender add-on that produces publication-quality heatmaps and scanpaths on top of your 3D scene.'
            ]
          },
          {
            heading: 'What the videos show',
            text: 'Both videos below are about GazeStats, the analysis module. If you are curious about the other 4 (SceneProbe, GazeLog, GazeReplay, and GazeMap) please take a look at the paper draft.'
          },
          {
            heading: 'Video 1: Adaptability (GazeStats configuration)',
            videoIndex: 0, // timestamps in this list seek videos[0]
            bulletPoints: [
              '[1:38] Data source toggles (gaze, training log, sessions, surveys) and minimum dwell-event duration filter',
              '[3:58] Adapting to alternate data folder structures',
              '[4:59] CSV column mapping that adapts to different collection formats',
              '[5:30] Defining object of interest categories to clean up messy eye tracking collider data',
              '[0:00] Temporal granularity settings',
              '[6:18] Configuring how to score your pre/post survey data points',
              '[7:24] Hypothesis table and multiple-comparison correction',
              '[9:00] Integrated results file browser',
            ]
          },
          {
            heading: 'Video 2: Running Real Data',
            videoIndex: 1, // timestamps in this list seek videos[1]
            bulletPoints: [
              '[0:20] RIE student user testing: 10 participants, Meta Quest Pro',
              '[2:50] Attention metrics and hypothesis results',
              '[3:04] Varjo XR-4 calibration accuracy data: 3 participants',
              '[4:00] Expected 25 targets recovered, no analysis code changes'
            ]
          },
          {
            heading: 'What\'s next?',
            text: 'I am actively working on adding more sophisticated fixation classification algorithms to GazeStats, as well as a headset calibration accuracy module that will become VIE\'s sixth module. In spring 2027, I plan to conduct usability testing with education, learning technology, IT, and computer science researchers, using student user testing data freshly collected during the photolithography training round I helped administer in September 2026.'
          },
          {
            text: 'Want to collaborate, try the toolkit, or learn more? Feel free to reach out!'
          }
        ]
      }
    },
    'raven-tamagotchi': {
      title: 'Raven Tamagotchi',
      description: "A tamagotchi raven that lives in the corner of Raven Prism glasses and reacts to how you use your phone. A winning project from the Raven Prism mini hack at Immerse the Bay 2026.",
      date: null,
      status: 'Complete',
      videos: [
        {
          url: 'https://www.youtube.com/embed/6lmOFtocQfU',
          caption: "Demo video for Raven Tamagotchi, recorded within the same hour as the rest of the project."
        }
      ],
      imageUrl: null,
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: "A pixel-art raven (inspired by Raven Resonance's adorable mascot plushie) lives in the corner of your Raven Prism glasses and reacts to how you use your phone. Doomscroll and it gets hurt. Answer email, go for a walk, or put the phone down and it thrives. Look at it and it showers you with hearts. Our team was one of four projects recognized out of 55 at the Raven Prism mini hack."
          },
          {
            heading: 'The one-hour mini hack',
            text: "The mini hack was originally supposed to last just one hour on the Saturday of the hackathon. The organizers extended it to two hours, but we stayed true to the original one-hour guidelines so we wouldn't fall behind on our main project. The entire project and its demo video took us under an hour."
          },
          {
            heading: 'What does it do?',
            bulletPoints: [
              "Four stats: health, food, energy, and play, shown as a pixel HUD",
              "Doomscrolling apps like Instagram, TikTok, X, and Facebook hurt the raven, while email and Canvas feed it and walking or Zoom calls keep it playful",
              "Looking at the raven for about half a second triggers hearts, so eye tracking is the interaction to pet the raven instead of buttons",
              "The raven goes dizzy, groggy, and eventually dies as health drops, puts on sunglasses in sunlight, and throws a disco party when every stat is maxed"
            ]
          },
          {
            heading: 'How did we build it?',
            text: "The glasses app is written in Python with the Raven Framework, and every animation is procedural: no sprite sheets, just a raven, shading, wings, particles, and a disco ball generated in code each frame. A small Kotlin Android companion app tracks the foreground app, screen state, step count, and light sensor, and sends them to the glasses over HTTP. It works end to end on a real Pixel 9 and the Raven simulator."
          },
          {
            heading: 'Recognition from Raven',
            text: "Raven's team was at Immerse the Bay and recognized the winning mini hack projects. Check out the LinkedIn post highlighting the winners and Raven's presence at the event:",
            link: { url: 'https://lnkd.in/p/gKWnsM-z', label: 'Raven Prism mini hack winners on LinkedIn' }
          },
          {
            heading: 'Source code',
            text: "The full code, setup instructions, and animation previews are on GitHub:",
            link: { url: 'https://github.com/ofranken/RavenPrismTamagotchi', label: 'RavenPrismTamagotchi on GitHub' }
          }
        ]
      }
    },
    'scrapp': {
      title: 'Scrapp',
      description: "Smart glasses and mobile app that turn real-world objects into digital stickers for collages, 3D models, social AR viewing, and scavenger hunts. Built at Immerse the Bay 2026.",
      date: null,
      status: 'Complete',
      videos: [
        {
          url: 'https://www.youtube.com/embed/r3MHX57AOso',
          caption: "Project video for Scrapp."
        }
      ],
      imageUrl: null,
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: "Scrapp brings traditional scrapbooking and the junk journaling trend into the digital space, making it easier to share your creations and collaborate with friends. Put on a pair of smart glasses, say \"Scrapp that,\" and any object in the real world becomes a virtual sticker."
          },
          {
            heading: 'What does it do?',
            bulletPoints: [
              "Capture: hands-free voice capture on smart glasses turns what you see into stickers",
              "Create: arrange stickers into collages in the mobile and web app, or turn any sticker into a 3D model with Meshy.ai",
              "Share: send stickers to friends in the app, or export them to your photos app or favorite social platform",
              "Hunts: turn the places you scrapbook into scavenger hunts for your friends, with a shared leaderboard",
              "Inclusive AR: friends without smart glasses can still participate by making stickers with their phone camera and placing them in AR"
            ]
          },
          {
            heading: 'How did we build it?',
            text: "The Meta Wearables Device Access Toolkit captures images and voice commands, and SAM3 segments each image to cut out the requested object. Stickers and 3D models are placed in the real world with ARCore and SceneView, and a three.js page powers 3D collages. For hunts, OpenCV SIFT feature matching checks a photo against the hunt's targets, and a check-off only counts within a set distance of the target. The mobile app is built with Flutter and the backend runs on MongoDB Atlas. Our segmentation models ran locally and were reached through a Cloudflare tunnel."
          },
          {
            heading: 'Challenges and what we learned',
            text: "Resource-heavy segmentation models bogged down our hardware, and it took work to get clean stickers every time and accurate voice commands without false triggers. This was a first for all of us working with screen-less smart glasses, which pushed us to design around hands-free capture instead of visuals on the wearable. That constraint ended up being a strength: the core features stay accessible to everyone, while glasses users get seamless, hands-free interaction."
          },
          {
            heading: 'Learn more',
            text: "Check out our official project submission on Devpost:",
            link: { url: 'https://devpost.com/software/scrapp-62cj9w', label: 'Scrapp on Devpost' }
          }
        ]
      }
    },
    'medifyrx': {
      title: 'Medify.Rx',
      description: "A web and mobile app that turns confusing medical jargon, prescription labels, and drug interactions into plain language. It won Most Convoluted Tech Stack at TigerHacks 2026.",
      date: 'Fall 2026',
      status: 'Complete',
      videos: [
        {
          url: 'https://www.youtube.com/embed/myAaWumrUJ8',
          caption: "Project video for Medify.Rx with a format inspired by Mucinex’s “Mr. Mucus” ads."
        }
      ],
      imageUrl: null,
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: "Medify.Rx helps people understand their health information without spiraling down a Google rabbit hole. Built at TigerHacks 2026, it won the award for Most Convoluted Tech Stack, which, once you see everything it is built on, is well deserved."
          },
          {
            heading: 'Why did we build it?',
            text: "As students, many of us deal with health problems made worse by being away from home, feeling confused, and feeling alone. Doctors use complicated terms that can make a high heart rate sound like a heart attack, and it is hard to know which medications are safe to combine. Research backs this up: patients often misinterpret common medical phrases, excessive online health searching (cyberchondria) increases anxiety, and focusing on side effects can even cause the nocebo effect. So Medify keeps answers concise and lets users control how much detail they receive."
          },
          {
            heading: 'What does it do, and how did we build it?',
            text: "Medify has three main features, spread across a mobile app, a web app, and a server:",
            bulletPoints: [
              "Compremedic: explains prescription labels, medication forms, and consent forms in plain language. On mobile (Expo / React Native), a live camera highlighter runs ML Kit OCR on device and overlays explanations with text-to-speech. On the web (Vite + React 19), labels are read from photos, PDFs, and Word documents entirely in the browser using Tesseract, pdf.js, and mammoth.",
              "Prescriptive: visualizes interactions between your medications, foods, and allergies as a 3D tree built with three.js, WebXR, and MediaPipe hand tracking, so you can explore it with your hands.",
              "Medictionary: quick medication and health Q&A powered by Google Gemini, with sourced answers and adjustable detail level.",
              "Behind it all: an Express + MongoDB server handles accounts and drug lookups through RxNorm and openFDA. A placeholder system protects critical values like dosages and dates, with a glossary fallback if AI output looks unsafe."
            ]
          },
          {
            heading: 'What are we proud of, and what did we learn?',
            bulletPoints: [
              "Real-time hand tracking that makes exploring your medications feel natural and novel",
              "An interactive 3D graph that makes complex medical information easier to understand",
              "Every insight is grounded in evidence-backed research",
              "For several of us, this was a first deep dive into WebXR and iOS app development, plus a new deployment setup with Namecheap, Vercel, and Render"
            ]
          },
          {
            heading: 'Live and ready for judging',
            text: "Medify.Rx was fully deployed for TigerHacks, and our website is still up today. Our mobile app also worked for judging demos on both Android and iOS, with working accounts and file transfer between the mobile and web apps.",
            link: { url: 'https://www.medifyrx.online/', label: 'Visit medifyrx.online' }
          },
          {
            heading: 'Learn more',
            text: "Check out our official project submission on Devpost:",
            link: { url: 'https://devpost.com/software/medify-z3lqgv', label: 'Medify.Rx on Devpost' }
          }
        ]
      }
    },
    'mysight': {
      title: 'mysight',
      description: "A hackathon prototype for the Snap Spectacles that uses augmented reality as a real-world aid for people with PTSD and anxiety, built at MIT Reality Hack 2026.",
      date: 'January 2026',
      status: 'Complete',
      // Videos appear in the same order as on the Devpost.
      videos: [
        {
          url: 'https://www.youtube.com/embed/1Tngz3l_SmQ',
          caption: "Sizzle reel: a quick overview of the project and the motivation behind it."
        },
        {
          url: 'https://www.youtube.com/embed/vZ2_xbBUSxY',
          caption: "Technical demo: a detailed walkthrough of every feature in mysight."
        },
        {
          url: 'https://www.youtube.com/embed/LW7OFCInrXA',
          caption: "Developer interview: a fun extra we wanted to make to commemorate our experience and how each of us contributed to the project."
        }
      ],
      imageUrl: null,
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: "mysight uses augmented reality on Snap Spectacles to create a supportive, real-world mental health aid for people with PTSD and/or anxiety. Rather than removing users from reality, it enhances their surroundings with therapeutic AR tools that promote grounding, emotional regulation, and gradual exposure. The goal is to help users recover progressively and safely while keeping their dignity, privacy, and control over their own healing journey."
          },
          {
            heading: 'Where did the idea come from?',
            text: "The hackathon theme was dreams, and we spent a lot of time thinking about what that meant. We kept coming back to the idea that everyone should have the freedom to dream, but that mental illness too often takes that away through anxiety, fear, and panic that build up over time. We thought of veterans in our lives whose fear had made it hard to live a normal life. This tool is for them, for us, and for you."
          },
          {
            heading: 'What does it do, and how did we build it?',
            text: "mysight was built from the ground up for the Snap Spectacles in Lens Studio, and has three main tools:",
            bulletPoints: [
              "Trigger censoring: an on-device YOLO model, which we trained ourselves on 8,000+ images for gun and dog detection, blacks out any triggers the user has selected",
              "Grounding: strategies for panic attacks drawn from PTSD research, plus a calming bubble-popping activity animated in Blender and pre-rendered for performance, with a custom purple Lens Studio rendering pipeline",
              "Audio journal: Snap Cloud handles recording and playback so users can process emotions at their own pace, alongside a licensed therapist"
            ]
          },
          {
            text: "Lens Studio is a newer platform with fewer resources, but the Snap developers at the event were a huge help (special thanks to Alessio and Jesse). The snowstorm (see below) also cut our development time by hours, so we had to work fast and avoid scope creep, and we finished just in time."
          },
          {
            heading: 'Developer Interview: my segment',
            videoIndex: 2, // timestamps in this list seek videos[2]
            bulletPoints: [
              "[2:44] My segment of the interview (2:44 to 5:17)"
            ]
          },
          {
            heading: 'Snowed In: Boston Weather',
            text: "Boston’s weather gave Reality Hack 2026 a memorable ending. Snow fell all day during judging, cutting the event short and moving closing ceremonies online. By the next morning, we woke up to over 20 inches of snow! Our flights home were delayed, so the weekend wrapped up with an unexpected snow day and a little extra adventure around the city."
          },
          {
            heading: 'Learn more',
            text: "Check out our official project submission on Devpost:",
            link: { url: 'https://devpost.com/software/mysight-19aq32', label: 'mysight on Devpost' }
          }
        ]
      }
    },
    'mr-machining': {
      title: 'MR Machine Control for Modern Manufacturing',
      description: 'Mixed reality-based controller for realtime 3D printer and CNC management built for the Microsoft HoloLens 2.',
      date: 'July 2025',
      status: 'Ongoing',
      videoUrl: 'https://www.youtube.com/embed/WCQZFEblQJQ',
      imageUrl: null,
      caption: 'HoloLens 2 interface showing real-time CNC and 3D priner machine statuses during synonymous operation.',
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: 'This is a mixed reality platform built for the Microsoft HoloLens 2, to control multiple 3D printers and CNC machines. The HoloLens was the perfect choice for this project as manufacturing has many important safety requirements that we must abide by. The best part about this headset is that you can still clearly see your environment, unlike other popular VR tools like the Meta Quest headsets. Any application you run on the HoloLens simply acts as an overlay to the space around you.'
          },
          {
            heading: 'Use-Case',
            text: 'We designed this tool to be helpful to new and highly experienced machinists alike. Equipped with step-by-step tutorials, video instructions, and live data monitoring pages, we conducted user testing that suggests that users with no prior experience are able to use this mixed reality platform to operate 3D printers and CNC machines.',
          },
          {
            text: 'This level of accessibility could be vital in an educational environment, but there are also benefits for experienced machinists. With this platform you are able to quickly navigate a universal UI format instead of machine-specific control panels, as well as manage multiple machines simultaneously. It makes use of a unified server and a machine-specific plugin architecture to maintain long-term scalability.'
          },
          {
            heading: 'Personal Contribution: GCode Simulation',
            text: 'The simulation algorithm was custom designed to indiscriminately generate a 3D model based on the GCode file alone, regardless of machine type or the standalone software used to generate it. Using my knowledge of the Unity Game Engine, I developed custom C# coroutines that run in tandem with the rest of the application. The user provides the GCode file which is processed as a text file opened through StreamReader. Line-by-line it extracts important commands (such as homing, unit type, and relative vs. absolute positioning), and parses movement coordinates to Vector3s. Primitive objects are then generated in worldspace and stretched between these coordinates either gradually for real time simulation, or rapidly to show the finished product.'            
          },
          {
            text: 'This simulation algorithm is a standalone package that can be added to any Unity project. It is also available on my GitHub upon request.'
          },
          {
            heading: 'Benefits & Recognition',
            text: 'This application was built with affordable hardware (Raspberry Pis) and open sourced firmware (Klipper, Moonraker, and CNCjs). There is a lot of appeal for this new form of control we have been investigating. Our team has written a paper that won Best Paper at the 2025 FAIM conference. We also competed in the 2025 ASME MSEC Student Manufacturing Design Competition, where we took home 2nd place.'
          },
          {
            heading: 'What\'s next?',
            text: 'This project will eventually expand to more complex control panel types . Our team will continue to explore AI’s potential role in this application, and investigate a more detailed digital twin system to further highlight parts of the control panel during operation. This would involve high accuracy machine detection in real worldspace.'
          },
          {
            text: 'Want to know more? Feel free to reach out!'
          }
        ]
      }
    },
    'tv-website': {
      title: 'TigerVerse Website',
      description: 'As part of my exec role with MUVR, I help maintain our hackathon website through design guidance, code assistance, and custom graphics.',
      date: 'April 2026',
      status: 'Work In Progress',
      videoUrl: null,
      pdfUrl: null,
      imageUrl: TVInColor,
      caption: 'Visit our hackathon website at https://tigerverse.org/. Please note that its appearance and status will be out of my purview after May 2027.',
      content: {
        sections: [
          {
            heading: 'What is TigerVerse and MUVR?',
            text: 'Well, if you haven\'t heard already... MUVR (Mizzou Virtual Reality) is the University of Missouri\'s student-run XR organization. I\'ve been a member throughout my undergrad and now serve as Co-President in my senior year. TigerVerse is our flagship event: Mizzou\'s only XR-specialized hackathon, where students spend 48 hours building projects for a range of XR devices. Our 2026 run drew in sponsors like AWE, Snap Inc., and Veterans United, alongside partners like VR/AR MIT.'
          },
          {
            heading: 'How did we design the website?',
            text: 'In terms of content, we took inspiration from a vast number of other hackathon websites. When it comes to design, we like to create an idea-board as an exec team following an aesthetic identified by our organization\'s general body. We always try to maintain Mizzou branding, and to stay true to our TV logo, but we\'re always striving for a fresh and exciting new look!'
          }
        ]
      }
    },
    'ipermit': {
      title: 'iPermit Website',
      description: 'Group-developed web application built for Mizzou\'s software engineering course (CS4320), backed by extensive documentation and diagramming to map out clean, intentional interactions between key functional components.',
      date: 'April 2026',
      status: 'Complete',
      videoUrl: 'https://www.youtube.com/embed/9JCnNXU0yoU',
      imageUrl: null,
      pdfUrl: iPermitWorkbook,
      caption: 'Full demo of the website shown above. Below, find our entire software engineering workbook, including diagrams for key functional component interactions.',
      content: {
        sections: [
          {
            heading: "What is the website designed to do?",
            text: "iPermit is a web platform that streamlines environmental permit management between businesses and government regulators. Companies can register accounts, submit permit applications through structured forms, and track their submission history, while regulatory agency staff review, approve, or reject applications through a dedicated review workflow."
          },
          {
            heading: "What sort of activities and documentation went into this project?",
            bulletPoints: [
              'Definitions of System Actors and Use Cases',
              'Use Case Diagrams',
              'Definitions of Classes',
              'Class Diagrams',
              'Sequence Diagrams'
            ]
          }
        ]
      }
    },
    'procure': {
      title: 'Procure Website',
      description: 'Co-developed library checkout and book review web application built for Mizzou\'s database management system fundamentals course (CS3380), powered by MySQL.',
      date: 'November 2025',
      status: 'Complete',
      videoUrl: 'https://www.youtube.com/embed/Y5Lve97rj08',
      pdfUrl: null,
      imageUrl: null,
      caption: 'Demo of website functionality and key database retrieval tasks.',
      content: {
        sections: [
          {
            heading: 'What does the website do?',
            text: 'Procure functions as a bridge between local community-based libraries and the university library to allow users to manage book reservations all in one place. The course search functionality on the \"My Shelf\" page allows users to see booklists for their courses. We also took inspiration from Goodreads, adding a to-be-read (TBR) section, read books section, and an out-of-5-star review capability.'
          },
          {
            heading: 'How did we build the website?',
            text: 'The website was built using the React framework, and the database itself was created and managed using a MySQL workbench server.'
          }
        ]
      }
    },
    'black-ops': {
      title: '3D Art: Ode To Call of Duty Black Ops 3',
      description: 'Short custom render of an abandoned apocalyptic school with a nod to iconic symbols from COD zombies.',
      date: 'August 2025',
      status: 'Complete',
      videoUrl: 'https://www.youtube.com/embed/FBeehn-IWvc',
      imageUrl: null,
      caption: 'Cataclysmic shot featuring Dr. Monty\'s gobblegum machine, the Mystery Box, Speed Cola, and the emblematic Ray Gun.',
      content: {
        sections: [
          {
            heading: 'So... why Black Ops 3?',
            text: 'Growing up, I played a lot of video games, and Call of Duty Black Ops 2 & 3 was a set of titles my whole family could enjoy together on the couch as a classic splitscreen co-op. Don\'t get me wrong, Black Ops 4 is an even greater improvement, but the former titles hold a different kind of nostalgia. Tranzit was great, but I always especially admired the loading screen art style and all of the unique models and easter eggs found in Black Ops 3: specifically for the Shadows of Evil and Der Eisendrache maps. So I decided I wanted do a short recreation of some of the most iconic symbols of Black Ops 3. This includes Dr. Monty\'s Gobblegum Machine, the Mystery Box, Speed Cola and the Ray Gun. Note that it was never meant be a one-for-one copy. I made sure to add my own little flair. And who knows... maybe there will be a later installment!'
          },
          {
            heading: 'What new techniques and tools did I use?',
             bulletPoints: [
              'Geometry nodes for the gobblegum machine plasma.',
              'Animated emissive textures.',
              'Custom blend of procedural textures.',
              'Continuation of custom alpha and decaling techniques.'
            ]
          }
        ]
      }
    },
    'cafe-pos': {
      title: 'Café Point of Sale System',
      description: 'Local desktop cash-based POS system built on the C#/.NET framework in Visual Studio.',
      date: 'October 2024',
      status: 'Complete',
      videoUrl: 'https://www.youtube.com/embed/HoYU-CVkUc4',
      imageUrl: null,
      caption: 'Clean and intuitive POS interface designed with the user in mind for efficient order processing.',
      content: {
        sections: [
          {
            heading: 'Design Concept',
            text: 'Small café owners often struggle with expensive, cloud-dependent POS systems that require ongoing subscription fees and reliable internet connectivity. This desktop-based solution provides a cost-effective, reliable alternative that operates entirely offline while maintaining professional functionality. Designed for a modern 3rd wave coffee shop using the C#/.NET framework, the application provides the same level of customizability as popular coffee chains like Scooters and Starbucks. This includes sizing, topping, and custom comment functionalities.'
          },
          {
            heading: 'Highlighted Features',
            text: 'Although it only has the ability to account for cash, I did base its design on my personal experience managing within the food service industry. During stressful high-volume periods, mistakes can be easily made when employees aren’t provided with the right tools in an accessible way. Knowing this, I included a built-in calculator that automatically calculates useful values (cash owed, how much the customer owes, how much money has been entered) to help simplify the math when misclicks and confusion arises. The user can also clearly see price breakdowns of complicated customized drinks by simply clicking on them.'
          },
          {
            text: 'Equipped with intuitive controls, this project is an improved emulation of the POS systems food service workers rely on daily.'
          }
        ]
      }
    },
    'lotr-rings': {
      title: '3D Art: LOTR Rings of Power Reconstruction',
      description: 'Final project render for Modeling & Animation II, taking inspiration from Rings of Power.',
      date: 'May 2025',
      status: 'Complete',
      videoUrl: 'https://www.youtube.com/embed/UrjnjzJ8JWU',
      imageUrl: null,
      caption: 'Cinematic render showcasing the forging of the Rings of Power with detailed lighting and particle effects',
      content: {
        sections: [
          {
            heading: 'Artistic Vision',
            text: 'This project is a continuation of my modeling and animation journey using Blender. Nearly all of the models were custom modeled, but a few of the furniture and vegetation models came from PolyHaven.'
          },
          {
            text: 'It follows an anthology format based on the ring forging scene from LOTR Rings of Power. Certain symbolic elements were recreated from the show such as the leaf covered in corruption, Sauron’s symbol written in flames, the melting of mithril ore, and the purifying power of Galadriel’s ring, Nenya. '
          },
          {
            heading: 'What new techniques and tools did I use?',
             bulletPoints: [
              'Custom alpha maps for unique ornamentation (seen on the side of the forge, wooden beams, anvil and rings).',
              'Reallusion’s Character Creator 4 to create, adjust, and rig realistic character models.',
              'Reallusion’s iClone to animate the characters with an editor based on MoCap data.',
              'Multiple liquid, cloth, and fire simulations cached in the same project.',
              'Blend shapes for the bellow animation.',
              'Smoother camera motion.'
            ]
          },
          {
            text: 'My favorite part of this final animation is from 2:25-2:50 which features cinematic shots of the three elven rings.'
          }
        ]
      }
    },
    'starship-battle': {
      title: '3D Art: Mini Starship Battle',
      description: 'Modeling & Animation II animation project with a kitbashing investigation.',
      date: 'March 2025',
      status: 'Complete',
      videoUrl: 'https://www.youtube.com/embed/OUtHLLdbFn0',
      imageUrl: null,
      caption: 'Dynamic space battle sequence featuring custom-designed starships in an asteroid field',
      content: {
        sections: [
          {
            heading: 'Assignment Reflection',
            text: 'This short 30 second animation was a smaller project submission from Modeling and Animation II. The ship designs took inspiration from No Man’s Sky and the animation chain of events were loosely based on the meteor field battle between Jango Fett and Obi-Wan in Star Wars: Attack of the Clones.'
          },
          {
            text: 'The focus of the assignment was on kitbashing, which is the act of combining a bunch of different models together to create something new. The term originated in the physical modeling community for collectors in model cars, airplanes, and ships, but extends to 3D art as well. I decided to use one of the original more revered shipyard sets which can be found on BlendSwap: https://blendswap.com/blend/3409.'
          },
          {
            text: 'The asteroid field was procedurally generated, which means the positioning required some fine tuning. Curve-based constraints were used for the starship paths.'
          }
        ]
      }
    },
    'witch-reading': {
      title: '3D Art: Reading of a Witch',
      description: 'Final project render for Modeling & Animation I, taking inspiration from popular fantasy titles and witchy themes.',
      date: 'December 2024',
      status: 'Complete',
      videoUrl: 'https://www.youtube.com/embed/WCeFNeHOJ6E',
      imageUrl: null,
      caption: 'Atmospheric scene featuring a witch making a potion while completing a tarot reading.',
      content: {
        sections: [
          {
            heading: 'Assignment Reflection',
            text: 'This project was my first experience producing a full render. All models present in the video I created myself using Blender, except for the witch which came pre-rigged from Mixamo. Many of her movements were custom keyframed, and this was my first experience animating a player rig.'
          },
          {
            text: 'Although it is not perfectly polished, my preparation for this project gave me a lot of practice with modeling. I created some of my first sculpted models for this project including the deer skull, and eoraptor dinosaur skull. The eoraptor skull is one of my favorite models I have made to date, but you don’t see it much in the render. Overall, I am most proud of the overall ambiance of the animation, and the fine-tuning I achieved right around the 1:14 mark.'
          }
        ]
      }
    },
    'perfect-pitch': {
      title: 'Perfect Pitch Senior Capstone',
      description: 'A karaoke app that matches songs to your vocal range and listening history, for solo singers and whole groups. Built by a six-person senior capstone team.',
      date: 'Fall 2026',
      status: 'Ongoing',
      // Slides render above the video (see slidesUrl in the page below)
      slidesUrl: PerfectPitchSlides,
      slidesCaption: 'Slides from our capstone course pitch, covering the problem, the app concept, example user flows, and our technical plan. Follow along with our presentation video below!',
      videos: [
        {
          url: 'https://www.youtube.com/embed/rs6gqPRG120',
          caption: 'Recording of our pitch presentation. It walks through the idea, the app design, and how we plan to build it. My individual part of the presentation runs from 4:06 to 6:55.'
        }
      ],
      imageUrl: null,
      content: {
        sections: [
          {
            heading: 'Project Overview',
            text: 'Perfect Pitch is my senior capstone, built with a team of six karaoke-loving developers. We are currently in the research, UX design, and technical planning phase. Implementation begins in Spring 2027, with the goal of releasing matching Android and iOS apps to the app stores by the end of that semester.'
          },
          {
            heading: 'What problem are we solving?',
            text: 'Most people have no idea what their vocal range is, so choosing a karaoke song is a guessing game that often ends with a chorus that is too high or low to hit. It gets even trickier with friends, especially for duets or trios, since every voice is different and someone has to decide who takes which part.'
          },
          {
            heading: 'What does it enable you to do?',
            bulletPoints: [
              'Find your range: A short vocal test where you sing your lowest and highest notes will help you determine your vocal range. If you\'re a music expert, you can also enter your known range manually.',
              'Discover your favorites that fit: Your \"For You\" feed ranks your favorite and most-played Spotify songs by how well they suit your voice, with filters for solos, duets, and saved songs.',
              'Request and rate: Check in to a venue by QR code, request songs, then tell us if it was too low, too high, or just right.',
              'Pitch Parties: Invite friends to a shared party, see the vocal range you all have in common, and get duet and group picks that mark who takes the lower and higher parts.',
              'DJ side: Venue accounts live in the same app with their own flow for managing the request list, showing the check-in QR code, and viewing crowd stats built from guests who opt in to share their music taste.'
            ]
          },
          {
            heading: 'How will we build it?',
            bulletPoints: [
              'App: React Native with TypeScript and Expo, so one codebase covers iOS and Android',
              'Backend: Supabase (PostgreSQL) for relational data, Spotify sign-in, and row-level security',
              'Music data: the Spotify Web API for listening history and the iTunes Search API for 30-second previews',
              'Audio: McLeod and pYIN pitch detection to measure voices live on the phone, and DEMUCS to separate vocals from songs offline'
            ]
          },
          {
            heading: 'How do the recommendations work?',
            text: 'Songs are labeled with their own vocal ranges ahead of time by an offline Python pipeline: it separates the vocals from a song preview, tracks the pitch, filters out unreliable frames, and saves the song\'s range and its comfortable middle. When you open the app, we pull your top Spotify tracks from the past month, six months, or year, drop anything outside your range, and rank the rest by how close each sits to the middle of your voice. For groups, we find the range everyone overlaps on and compare songs against that. Your fit ratings after each song help adjust your range over time.'
          },
          {
            heading: 'What\'s next?',
            text: 'We will begin implementation in Spring 2027 and aim to ship Android and iOS versions to the app stores by the end of the semester.'
          },
          {
            text: 'Want the full details? Watch our pitch presentation above, or feel free to reach out!'
          }
        ]
      }
    },
    'portfolio-website': {
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website with smooth animations built with React and CSS3.',
      date: 'July 2025',
      status: 'Complete',
      videoUrl: null,
      imageUrl: websiteCover,
      caption: 'Clean, modern portfolio interface showcasing responsive design and smooth animations',
      content: {
        sections: [
          {
            heading: 'Summary',
            text: 'This website was created with standard web tools including HTML, CSS, and embedded JavaScript. It is also powered by the React framework, which allows for the effective reuse of various card, button, and page components.'
          },
          {
            heading: 'Why did you choose React?',
            text: 'My developer journey technically began back in elementary and middle school when I was block coding for FIRST Robotics, which naturally led me to learn Java as my first real programming language in high school.'
          },
          {
            text: 'Shortly after learning Java, I moved on to C#/.NET which led me to creating my first substantial coding project: my Cafe POS system. I often hear that I’ve learned my languages “backwards” as a result. That being said, object oriented programming has been engrained in me from day one. When I was first investigating web frameworks the split between HTML/CSS/JS was puzzling, but React came very naturally to me because of its OOP nature.'
          },
          {
            heading: "What was your design inspiration?",
            text: "This was my first substantial web project. Leading up to actually making it a reality, I spent a lot of time looking at numerous other porfolio websites, and company websites that had previously stood out to me for their clean look. I noticed that many students like to show off through their website design, but I found that from a UX perspective sometimes the (admittedly very) \"cool stuff\" they were creating, would be a little bit overwhelming and detract from the information you are usually expected to convey on a personal website."
          },
          {
            text: "That being said, I still wanted to explore and have fun with my CSS elements. So you'll find some animated elements I added (hopefully) with moderation such as the color changing navbar, the glowing borders on the project cards, the white back-and-forth swiping animations for the professional development cards, and the similar effect that acts as a border around project demo videos when you hover over them. I'd like to note that all of the purple-ish lineart on the main page, and my initials logo were also hand-drawn with my Huion! I had a lot of fun designing this website and picking the right color palette for my personality, and I sincerely hope that you're enjoying it too."
          }
        ]
      }
    }
  };

  const project = projectData[projectId];

  if (!project) {
  return <Navigate to="/" replace />;
}

  // Normalize to a list so one or many videos render the same way
  const videos = project.videos
    ? project.videos
    : project.videoUrl
      ? [{ url: project.videoUrl, caption: project.caption }]
      : [];

return (
  <div className="project-detail-page">
    <div className="project-detail-container">
      {/* Header Section */}
      <header className="project-header">
        <h1 className="project-page-title">
          {project.title}
        </h1>
        <p className="project-page-description">
          {project.description}
        </p>
        <hr className="project-divider" />
        {/* Only show metadata if date or status exists */}
        {(project.date || project.status) && (
          <div className="project-metadata">
            {project.date && (
              <p className="project-date">
                <span className="font-medium">Last Updated:</span> {project.date}
              </p>
            )}
            {project.status && (
              <p className="project-status">
                <span className="font-medium">Status:</span> 
                <span className={`status-badge ${
                  project.status === 'Complete' 
                    ? 'status-complete' 
                    : 'status-ongoing'
                }`}>
                  {project.status}
                </span>
              </p>
            )}
          </div>
        )}
      </header>

      {/* Slides (optional) - shown above the video(s) */}
      {project.slidesUrl && (
        <div className="project-media">
          <div className="media-container">
            <iframe
              src={project.slidesUrl}
              title="Project Slides"
              className="project-page-pdf"
            ></iframe>
          </div>
          {project.slidesCaption && (
            <p className="project-caption">{project.slidesCaption}</p>
          )}
        </div>
      )}

      {/* Media Section - supports one video (videoUrl) or several (videos: [{url, caption}]) */}
      {videos.map((video, i) => (
        <div className="project-media" key={video.url} id={`project-video-${i}`}>
          <div
            className="media-container"
            onMouseEnter={() => setHoveredVideo(i)}
            onMouseLeave={() => setHoveredVideo(null)}
          >
            <div className="relative">
              <iframe
                key={videoStarts[i]?.nonce}
                src={videoStarts[i] ? `${video.url}?start=${videoStarts[i].seconds}&autoplay=1` : video.url}
                title={`Project Video ${i + 1}`}
                className="project-page-video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
              {hoveredVideo === i && (
                <div className="video-hover-effects">
                  <div className="top-glow"></div>
                  <div className="bottom-glow"></div>
                </div>
              )}
            </div>
          </div>
          <p className="project-caption">
            {video.caption}
          </p>
        </div>
      ))}

      {videos.length === 0 && (project.imageUrl || project.pdfUrl) && (
      <div className="project-media">
        <div className="media-container">
          {project.pdfUrl ? (
            <iframe
              src={project.pdfUrl}
              title="Project PDF"
              className="project-page-pdf"
            ></iframe>
          ) : (
            <img
              src={project.imageUrl}
              alt={project.title}
              className={`project-page-image ${project.squareImage ? 'project-page-image-square' : ''}`}
            />
          )}
        </div>
        <p className="project-caption">
          {project.caption}
        </p>
      </div>
    )}

      {/* PDF Section - renders independently, alongside video */}
      {project.pdfUrl && (
        <div className="project-pdf-section">
          <iframe
            src={project.pdfUrl}
            title="Project PDF"
            className="project-page-pdf"
          ></iframe>
        </div>
      )}

      {/* Article Content */}
      <article className="project-article">
        {project.content.sections.map((section, index) => (
          <section key={index} className="article-section">
            <h2 className="section-heading">
              {section.heading}
            </h2>
            <p className="section-text">
              {section.text}
            </p>
            {section.bulletPoints && (
              <ul className="section-bullets">
                {section.bulletPoints.map((point, pointIndex) => {
                  // Bullets starting with [m:ss] become links that seek the section's video
                  const match = section.videoIndex !== undefined && point.match(/^\[(\d+):(\d{2})\]\s*(.*)$/);
                  return (
                    <li key={pointIndex} className="bullet-point">
                      {match ? (
                        <>
                          <button
                            type="button"
                            className="timestamp-link"
                            onClick={() => seekVideo(section.videoIndex, parseInt(match[1], 10) * 60 + parseInt(match[2], 10))}
                            aria-label={`Play video from ${match[1]}:${match[2]}`}
                          >
                            {match[1]}:{match[2]}
                          </button>
                          {' '}{match[3]}
                        </>
                      ) : point}
                    </li>
                  );
                })}
              </ul>
            )}
            {section.link && (
              <p className="section-text">
                <a
                  href={section.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="timestamp-link"
                >
                  {section.link.label}
                </a>
              </p>
            )}
          </section>
        ))}
      </article>

      {/* Paper embed - bottom of page, above navigation */}
      {project.paperUrl && (
        <div className="project-pdf-section">
          <iframe
            src={project.paperUrl}
            title="Project Paper"
            className="project-page-pdf"
          ></iframe>
          {project.paperCaption && (
            <p className="project-caption">{project.paperCaption}</p>
          )}
        </div>
      )}

      {/* Navigation back */}
      <div className="project-navigation">
        <button 
          onClick={() => window.location.href = '/#projects'}
          className="back-button"
        >
          ← Back to Projects
        </button>
      </div>
    </div>
  </div>
);
}

export default ProjectDetailPage;