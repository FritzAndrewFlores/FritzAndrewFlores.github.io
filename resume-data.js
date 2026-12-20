/**
 * RESUME DATA — Single Source of Truth
 * ------------------------------------------------------------
 * Edit any field below and both the website and printed 2-page A4 PDF
 * update automatically.
 */

window.RESUME_DATA = {
  basics: {
    name: "Fritz Andrew E. Flores",
    headline: "BS Computer Engineering Student",
    photo: "assets/profile.png",
    summary:
      "Computer Engineering student skilled across full-stack software development, mobile apps, and embedded hardware design. Experienced in shipping real-world web, desktop, and AI-assisted systems from concept and PCB prototyping to production deployment.",
    contact: {
      email: "flores.fritzandrew@gmail.com",
      phone: "+63 966 412 0796",
      location: "Bacolod City, Philippines",
      github: {
        label: "github.com/FritzAndrewFlores",
        url: "https://github.com/FritzAndrewFlores"
      }
    }
  },

  experience: [
    {
      role: "Retail Image Mapping (Part-Time)",
      company: "Woflow Inc.",
      dates: "2023 - Present",
      context: "",
      highlightsLabel: "Key Contributions",
      highlights: [
        "Executed high-accuracy retail image mapping, annotation, and structured data tagging for client catalogs.",
        "Adapted quickly to evolving project specs and collaborated with cross-functional teams to meet tight delivery timelines."
      ]
    },
    {
      role: "Web-Based Software Development (Trainee)",
      company: "IReply Inc.",
      dates: "2025",
      context: "",
      highlightsLabel: "Key Contributions",
      highlights: [
        "Built a functional web-based Applicant Tracking System (ATS) to streamline candidate tracking and recruitment workflows.",
        "Applied the Laravel PHP framework and structured database queries to improve application performance and maintainability."
      ]
    },
    {
      role: "GRAS & Polaris Project Annotation (Training)",
      company: "e2f Inc.",
      dates: "2025",
      context: "",
      highlightsLabel: "Key Contributions",
      highlights: [
        "Evaluated and annotated AI queries and responses against strict quality rubrics, edge cases, and guideline criteria."
      ]
    },
    {
      role: "Web-Based Software Development (Trainee)",
      company: "yieldWerx Semiconductor",
      dates: "2024",
      context: "",
      highlightsLabel: "Key Contributions",
      highlights: [
        "Developed a web-based semiconductor analytics dashboard rendering XY scatter plots, trellis charts, line charts, and cumulative probability graphs from bulk wafer datasets.",
        "Performed stress testing and optimized software utilities to sustain responsiveness under heavy data loads."
      ]
    }
  ],

  education: [
    {
      degree: "BS in Computer Engineering",
      institution: "Technological University of the Philippines Visayas",
      dates: "2023 - 2027",
      details:
        "Relevant Coursework: Computer Architecture, Embedded Systems & Microprocessors, Digital Logic & PCB Design, Object-Oriented Programming, Data Structures & Algorithms, Software Engineering, and Database Systems."
    }
  ],

  skillCategories: [
    {
      category: "Programming & Software",
      items: [
        "Kotlin & Jetpack Compose",
        "Java",
        "C++",
        "C# (.NET 8 WinForms)",
        "Python & EDA",
        "TypeScript & JavaScript",
        "HTML5 & CSS3",
        "PHP & Laravel",
        "React & React Native",
        "Flutter & Dart",
        "Tailwind, Vite & Vitest",
        "SQL & SQLite",
        "Microsoft SQL Server",
        "Firebase & PWA",
        "TensorFlow, ONNX & WebGPU",
        "Agentic Workflows",
        "Gemini API & Local LLMs",
        "Image & AI Annotation"
      ]
    },
    {
      category: "Hardware & Embedded",
      items: [
        "Raspberry Pi 5",
        "ESP32 & Arduino",
        "PCB Design",
        "Logic Circuits & Design",
        "Proteus Professional",
        "Multisim",
        "AutoCAD (2D & 3D)",
        "Edge AI / Computer Vision",
        "PC Building & Maintenance",
        "Overclocking"
      ]
    },
    {
      category: "Human Skills",
      items: [
        "Problem Solving",
        "Cross-Functional Teamwork",
        "Adaptability Under Pressure",
        "Attention to Detail",
        "Technical Communication",
        "Time Management"
      ]
    }
  ],

  interests: [
    "Software & Hardware Programming",
    "Game Development",
    "Edge AI & Computer Vision",
    "Embedded IoT Devices",
    "Cross-Platform Apps",
    "Practical Automation"
  ],

  personalProjects: [
    {
      name: "Couple Sync: Cross-Platform Couple's App",
      meta: "Android & Web (PWA)",
      tech: "Kotlin, Jetpack Compose, React, TypeScript, Tailwind CSS, Vite, Firebase",
      link: {
        label: "couple-gallery-app.web.app",
        url: "https://couple-gallery-app.web.app"
      },
      highlights: [
        "Built a private real-time Android and Web (installable PWA) app for live messaging, shared photo albums, journals, checklists, daily moods, and event countdowns.",
        "Implemented one-time 6-character invite pairing with strict couple-only data isolation and automatic privacy cleanup upon unlinking.",
        "Engineered real-time syncing with offline support (photo chat, quote replies, reactions) plus 31 themes, adaptive wallpaper contrast, and smooth mobile performance."
      ]
    },
    {
      name: "Allowance Maxxing: AI-Powered Personal Finance PWA",
      meta: "Web App (PWA)",
      tech: "React 19, TypeScript, Tailwind CSS, Vite, Firebase, ONNX Runtime Web, Transformers.js (WebGPU/WASM), Gemini API, Recharts, Vitest",
      link: {
        label: "allowancemaxxing.web.app",
        url: "https://allowancemaxxing.web.app"
      },
      highlights: [
        "Built an offline-first PWA for Cash & E-Wallet tracking, recurring/flexible bills, lent-money receivables, silent balance reconciliation, and Recharts cashflow analytics with 15 themes, JSON/CSV backups, cloud sync, and 45 Vitest unit tests.",
        "Engineered a hybrid AI Financial Copilot powered by Gemini 2.5 (SSE streaming with 1-tap confirmation cards to add, edit, delete, and audit data) with automatic fallback to local on-device Qwen 2.5 (WebGPU/WASM) for 100% offline privacy.",
        "Implemented in-browser ML featuring a custom-trained ONNX Philippine peso bill/coin camera scanner and a hybrid English/Taglish voice-to-text logger backed by offline Whisper Tiny."
      ]
    },
    {
      name: "EastFoods POS: Desktop Point-of-Sale System",
      meta: "Built for EAST Foods (Family Business)",
      tech: "C#, .NET 8 (WinForms), SQLite",
      link: null,
      highlights: [
        "Deployed an offline-first Windows POS packaged as a single-file executable with automatic SQLite initialization and idempotent menu seeding (11 categories, 30+ items).",
        "Designed a 5-table relational SQLite schema (WAL mode, foreign keys) supporting dynamic menus, many-to-many add-ons, and atomic checkout transactions with PriceAtSale snapshots.",
        "Built a self-service Product Manager with referential-integrity delete guards and daily sales reporting for per-item volume, revenue, and order totals."
      ]
    }
  ],

  schoolProjects: [
    {
      name: "ChromaDrive: Road-Sign & Traffic-Light Assistant for Colorblind Drivers",
      meta: "Lead Developer • BS CpE Thesis • 2026",
      tech: "Raspberry Pi 5, On-Device AI Vision, HUD, Bluetooth Audio",
      highlights: [
        "Built a compact, offline smart camera assistant for motorcycles and tricycles that detects traffic lights and key road signs (Stop, Give Way, No Entry) in real time.",
        "Designed color-free shape/text visual cues on a see-through heads-up display paired with spoken Bluetooth earpiece alerts for colorblind riders.",
        "Surveyed 30 licensed Filipino drivers with color vision deficiency to shape alert UX, and optimized an on-device AI vision model for reliable real-time alerts in daylight, glare, and dusk without internet."
      ]
    },
    {
      name: "Automated Watering System for Plants",
      meta: "TUPV School Project",
      tech: "ESP32, Soil Moisture Sensor, Timer, Buzzer, Custom Power Supply, PWA, Live Video API",
      highlights: [
        "Built an ESP32-based smart irrigation device that detects soil dryness, computes automated watering cycles with timer and buzzer alerts, and runs on a battery-backed custom power supply.",
        "Developed a live PWA web dashboard for real-time plant monitoring, integrated with a live API that ingests and plays external CCTV video streams directly in the browser."
      ]
    },
    {
      name: "Alarm Clock with Safety Sensor",
      meta: "TUPV School Project • 2026",
      tech: "ESP32, Environmental & Hazard Sensors",
      highlights: [
        "Built a dual-purpose ESP32 device functioning as both a standard user-controlled alarm clock and an automated sleep-safety monitor.",
        "Integrated multi-sensor hazard detection for smoke, high temperature, humidity anomalies, and fire to trigger immediate wake-up alerts."
      ]
    },
    {
      name: "Arithmetic Logic Unit (ALU)",
      meta: "TUPV School Project • 2025",
      tech: "Proteus, Multisim, Digital Logic, PCB Fabrication",
      highlights: [
        "Designed and simulated a working hardware ALU featuring Adder, Subtractor, and Multiplier circuits in Proteus and Multisim.",
        "Translated the verified digital schematic into a fabricated and tested printed circuit board (PCB)."
      ]
    }
  ]
};
