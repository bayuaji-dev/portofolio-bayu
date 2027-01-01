export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  full?: boolean;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  badge?: string;
  summary: string;
  overview: string;
  contributions: string[];
  tags: string[];
  cover: string;
  coverPosition?: string;
  figmaUrl?: string;
  featured?: boolean;
  gallery: ProjectGalleryItem[];
}

export const PROFILE = {
  name: "Bayu Aji Wahyu Utomo",
  shortName: "Bayu Aji",
  role: "Mechatronics & AI Engineer",
  location: "Purwakarta / Klaten, Indonesia",
  email: "bayuajiwahyuutama@gmail.com",
  linkedin: "https://www.linkedin.com/in/bayu-aji-wahyu-utama-43b79b329",
  linkedinLabel: "linkedin.com/in/bayu-aji-wahyu-utama-43b79b329",
  cvPath: "/portofolio-bayu/assets/CV_Bayu_Aji_Wahyu_Utomo.pdf",
  university: "Universitas Pendidikan Indonesia",
  degree: "B.Eng. in Mechatronics & Artificial Intelligence — Purwakarta Campus",
  gpa: "3.75 / 4.00",
  tagline:
    "Engineering intelligent hardware, industrial automation, and tactile digital experiences where physical systems meet refined software.",
  philosophy:
    "I believe great engineering feels effortless. Whether wiring an industrial lifting system, training an offline TinyML model on an ESP32-S3, or crafting an interface for caregivers, every detail—alignment, latency, clarity—serves reliability in the real world.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "helpband",
    index: "01",
    title: "HelpBand — Smart SOS Gesture Wristband",
    category: "IoT & TinyML",
    year: "2026",
    badge: "Best Project Award",
    summary:
      "A screenless emergency-alert wristband executing Random Forest gesture inference directly on ESP32-S3 (0.9297 F1-Score) with heart-rate verification.",
    overview:
      "Designed for emergency scenarios where vulnerable or elderly users cannot reach a phone or press a button. Combining on-device TinyML gesture recognition, MAX30102 physiological verification, and real-time Firebase alerting, HelpBand triggers instant local haptic feedback and caregiver notifications.",
    contributions: [
      "Collected and preprocessed SOS gesture and normal-activity datasets from 11 subjects to train a lightweight 21.62 KB Random Forest model achieving a 0.9297 CV F1-Score.",
      "Deployed offline TinyML inference on ESP32-S3 SuperMini using GY-87 IMU data with Triple Wrist Twist detection and 2-window temporal smoothing.",
      "Added false-alarm prevention via MAX30102 heart-rate inertial gating, TTP223 touch control, active buzzer, and vibration motor feedback on a 1S LiPo.",
      "Integrated Firebase Realtime Database (HTTPS/REST & ArduinoOTA) with a React + Vite caregiver dashboard for live SOS alerts.",
    ],
    tags: [
      "ESP32-S3 SuperMini",
      "TinyML / Random Forest",
      "GY-87 IMU",
      "MAX30102",
      "Firebase RTDB",
      "React + Vite",
    ],
    cover: "/portofolio-bayu/assets/helpband-poster.jpg",
    featured: true,
    gallery: [
      {
        src: "/portofolio-bayu/assets/helpband-architecture.jpg",
        alt: "HelpBand 4-Layer IoT & TinyML Architecture",
        caption: "System Architecture — 4-Layer IoT & TinyML Stack",
      },
      {
        src: "/portofolio-bayu/assets/helpband-award.jpg",
        alt: "Best Project 2026 Award Certificate",
        caption: "Best Project 2026 — IoT × Machine Learning",
      },
      {
        src: "/portofolio-bayu/assets/helpband-team.jpg",
        alt: "HelpBand Team Award Presentation",
        caption: "Team & Award Presentation",
      },
      {
        src: "/portofolio-bayu/assets/helpband-prototype.jpg",
        alt: "HelpBand Prototype Hardware Close-Up",
        caption: "Hardware Close-Up — MAX30102 Sensor Slot",
      },
    ],
  },
  {
    id: "iot-pond",
    index: "02",
    title: "IoT Pond Water Quality Monitoring",
    category: "Automation & IoT",
    year: "2026",
    badge: "Best of the Best Award",
    summary:
      "Automated water-quality sensing and DC motor actuation prototype for aquaculture, paired with a live telemetry dashboard.",
    overview:
      "An automated monitoring and control prototype built for freshwater aquaculture (catfish and pangasius), awarded 'Best of the Best' in Sensors & Transducers and AI & Data Analytics.",
    contributions: [
      "Integrated multi-parameter water quality sensors with Arduino Uno and ESP32 microcontrollers for continuous telemetry.",
      "Connected DC motor actuators for automated corrective action alongside a real-time digital monitoring dashboard.",
      "Awarded 'Best of the Best' Project in Sensors & Transducers and AI & Data Analytics.",
    ],
    tags: [
      "Arduino Uno",
      "ESP32",
      "Water Quality Sensors",
      "DC Motor Actuators",
      "Real-Time Dashboard",
    ],
    cover: "/portofolio-bayu/assets/iot-pond.jfif",
    coverPosition: "center 72%",
    gallery: [
      {
        src: "/portofolio-bayu/assets/iot-pond-prototype.jpg",
        alt: "IoT Pond Prototype and Live Dashboard",
        caption: "Hardware Prototype & Live Dashboard",
      },
      {
        src: "/portofolio-bayu/assets/iot-pond-award.jpg",
        alt: "Best of the Best Project Award",
        caption: "Best of the Best — Project UAS Award",
      },
    ],
  },
  {
    id: "jejak-baca",
    index: "03",
    title: "Jejak Baca — Smart Reading Lamp & App",
    category: "IoT & UX Design",
    year: "2026",
    summary:
      "A clip-on Smart Reading Lamp (ESP32-CAM, LED, white noise) paired with a gamified mobile ecosystem, scoring 92.8% on SUS usability testing.",
    overview:
      "A reading-focus ecosystem designed to reduce digital distractions and eye strain for students. Grounded in a 59-respondent survey using Design Thinking, combining automatic camera page-tracking hardware with a gamified reading app.",
    contributions: [
      "Engineered a portable, clip-on Smart Reading Lamp integrating ESP32-CAM, mini camera, adjustable LED, potentiometer, white noise module, and battery.",
      "Built automatic physical page-turn tracking synced in real time to the mobile app without manual logging.",
      "Designed streaks, badges, synced audiobook playback, reader communities, and quiet-place discovery—achieving 71% reading quality gain, 85% interest gain, and 92.8% SUS score.",
    ],
    tags: [
      "ESP32-CAM",
      "Camera Mini",
      "LED & White Noise",
      "Design Thinking",
      "Figma UI/UX",
    ],
    cover: "/portofolio-bayu/assets/jejakbaca-infographic.jpg",
    coverPosition: "top center",
    figmaUrl:
      "https://www.figma.com/design/WfrZJ1zjIK4waM3PdRcnSM/readingfootprint?node-id=0-1&t=KTq0QhZANlfQ11f2-1",
    gallery: [
      {
        src: "/portofolio-bayu/assets/jejakbaca-team.jpg",
        alt: "Jejak Baca Team Documentation",
        caption: "Team Documentation — Jejak Baca Project",
        full: true,
      },
      {
        src: "/portofolio-bayu/assets/jejakbaca-infographic.jpg",
        alt: "Jejak Baca Full Infographic",
        caption: "Full Infographic — Method, Hardware & Impact (SUS 92.8%)",
        full: true,
      },
    ],
  },
  {
    id: "line-follower",
    index: "04",
    title: "Line Follower Robot",
    category: "Robotics & CAD",
    year: "2026",
    summary:
      "Custom 3D CAD chassis design and precision hardware assembly engineered for tidy wiring, balanced mass, and stable high-speed track alignment.",
    overview:
      "A mobile robotics project focused on mechanical chassis design in SolidCraft and hands-on physical assembly to ensure clean cable routing, optimal center of gravity, and rigid sensor mounting.",
    contributions: [
      "Designed the full chassis structure in 3D CAD to accommodate electronic bays, wiring clearance, and balanced wheel alignment.",
      "Executed physical hardware mounting and component installation for vibration-free track performance.",
    ],
    tags: [
      "Chassis Design",
      "SolidCraft CAD",
      "Hardware Assembly",
      "Mechanical Layout",
    ],
    cover: "/portofolio-bayu/assets/line-follower.jfif",
    coverPosition: "center 55%",
    gallery: [
      {
        src: "/portofolio-bayu/assets/line-follower-chassis.jpg",
        alt: "Line Follower 3D CAD Chassis Model",
        caption: "3D CAD Model — Chassis Design (SolidCraft)",
        full: true,
      },
    ],
  },
];

export const EXPERIENCE = [
  {
    role: "Head of Organizational Resource Development",
    org: "HIMATRONIKA-AI",
    period: "Feb 2026 – Present",
    location: "Purwakarta, Indonesia",
    detail:
      "Leading HRD (PSDO) initiatives in member capacity building, performance evaluation, and directing the METASTRO 2026 cadre onboarding program.",
  },
  {
    role: "Engineering Helper & Inventory Staff Intern",
    org: "PT. Liftech Abdi Perkasa",
    period: "Jul 2023 – Dec 2023",
    location: "Cikarang Barat, Indonesia",
    detail:
      "Executed preventive maintenance, electrical wiring, and protective cover servicing for industrial lifting systems, while independently managing warehouse inventory tracking.",
  },
  {
    role: "Staff, Ministry of Human Resource Development",
    org: "BEM UPI Purwakarta",
    period: "2025",
    location: "Purwakarta, Indonesia",
    detail:
      "Designed Monitoring & Evaluation frameworks and cross-ministry leadership initiatives across campus student organizations.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Automation & Control",
    items: [
      "PLC Programming",
      "Electrical Wiring",
      "Sensors & Transducers",
      "Industrial Actuation",
    ],
  },
  {
    title: "Embedded & AI Systems",
    items: [
      "ESP32-S3 & Arduino Uno",
      "TinyML / Random Forest",
      "Firebase RTDB & IoT",
      "Real-Time Telemetry UI",
    ],
  },
  {
    title: "CAD & Craft",
    items: [
      "Autodesk Fusion 360",
      "SolidWorks & SolidCraft",
      "UI Design (Figma)",
      "Generative AI for Web",
    ],
  },
];
