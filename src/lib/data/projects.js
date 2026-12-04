export const projects = [
  {
    slug: "tripzy",
    index: "01",
    title: "TRIPZY",
    subtitle: "AI-powered travel planning platform",
    category: "AI / ML",
    year: "2025",
    description:
      "A group-built travel planner combining ML fare prediction with Gemini-generated itineraries, historical fare views, and budget-aware planning.",
    overview:
      "Tripzy is a collaborative full-stack travel planner. My contribution focused on the data and ML side: collecting and preparing multi-source travel data, engineering features, and training and benchmarking models for bus, train, and flight fare prediction. The wider product brings those predictions together with Gemini-powered itinerary generation, historical fare visualisation, budget distribution, and itinerary export.",
    highlights: [
      "Collected and preprocessed multi-source travel data, then ran EDA and feature engineering/selection",
      "Trained and benchmarked multiple ML models for bus, train, and flight fare prediction",
      "Selected models using evaluation metrics rather than assumed accuracy",
      "Built collaborative Gemini itinerary generation with historical fare charts and budget distribution",
      "Added itinerary export and PostgreSQL-backed services, with the backend deployed on Render",
    ],
    stack: [
      "Python",
      "Scikit-learn",
      "React.js",
      "Node.js",
      "PostgreSQL",
      "Gemini AI",
    ],
    image: "/assets/projects/tripzy.webp",
    imageAlt:
      "Tripzy interface preview showing a travel planning dashboard",
    images: [
      {
        src: "/assets/projects/tripzy.webp",
        alt: "Tripzy interface preview showing a travel planning dashboard",
      },
    ],
    carousel: { autoplay: true, interval: 4500 },
    links: {
      github: "https://github.com/TheCollegeProgrammer/Tripzy",
      live: "https://mytripzy.vercel.app/",
    },
  },
  {
    slug: "rio",
    index: "02",
    title: "RIO",
    subtitle: "A social platform for real connection",
    category: "Full-Stack",
    year: "2025",
    description:
      "A modular full-stack social platform with posts, media, threaded comments, follows, messaging, and role-based administration.",
    overview:
      "RIO is a full-stack social platform built around a modular API and a responsive React client. It covers the core social loop: authenticated profiles, post CRUD with multi-image uploads, likes, threaded comments, follows, and messaging. The backend uses indexed MongoDB queries and paginated APIs, with JWT authentication in HTTP-only cookies, bcrypt password hashing, protected routes, role-based admin access, and rate limiting. The API suite includes 181 passing tests.",
    highlights: [
      "Modular full-stack architecture with indexed MongoDB queries and paginated APIs",
      "Post CRUD, multi-image uploads, likes, threaded comments, follows, and messaging",
      "JWT authentication in HTTP-only cookies with bcrypt password hashing",
      "Protected routes, role-based admin access, and rate limiting",
      "181 passing API tests covering the platform's core flows",
    ],
    stack: [
      "React.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Cloudinary",
      "Tailwind CSS",
    ],
    image: "/assets/projects/rio.webp",
    imageAlt:
      "Rio social platform preview showing a dark social feed with posts and interaction controls",
    images: [
      {
        src: "/assets/projects/rio.webp",
        alt: "Rio social platform preview showing a dark social feed with posts and interaction controls",
      },
    ],
    carousel: { autoplay: true, interval: 4500 },
    links: {
      github: "https://github.com/TheCollegeProgrammer/rio-social-platform",
      live: "https://rio-social-platform.vercel.app",
    },
  },
  {
    slug: "the-grid-experience",
    index: "03",
    title: "TheGridExperience",
    subtitle: "An immersive Formula 1 web experience.",
    category: "Creative Development / Interactive Web",
    year: null,
    description:
      "An interactive Formula 1-themed landing page combining Three.js, structured visual storytelling, and GSAP-powered scroll animations.",
    overview:
      "TheGridExperience is a creative frontend build that translates the energy of Formula 1 into a web experience. It pairs a motorsport-inspired visual identity with interactive 3D elements where supported, scroll-triggered animations, and structured content storytelling.",
    highlights: [
      "Formula 1-inspired visual identity and editorial layout",
      "Interactive 3D visual elements where supported by the source",
      "GSAP-powered scroll-triggered animations",
      "Structured content storytelling across the experience",
      "Creative frontend engineering with a performance-minded build",
    ],
    stack: ["React.js", "Three.js", "GSAP", "JavaScript"],
    image: null,
    imageAlt:
      "TheGridExperience Formula 1 interactive web experience preview",
    images: [],
    carousel: { autoplay: true, interval: 4500 },
    links: {
      github: null,
      live: null,
    },
  },
  {
    slug: "spotify-analytics",
    index: "04",
    title: "SPOTIFY ANALYTICS",
    subtitle: "Music data, analysed at scale",
    category: "Data",
    year: "2025",
    description:
      "A data analysis project covering 36,000 Spotify records across five markets, with a six-view React dashboard and CSV exports.",
    overview:
      "This project turns a large public music dataset into a clear comparative dashboard. I collected data with Python and Playwright, cleaned and transformed it with Pandas, and explored it through EDA. The delivered interface is a six-view React dashboard with Chart.js visualisations, global filters, searchable rankings, and CSV exports. Power BI was used during analysis, not as the delivered dashboard.",
    highlights: [
      "Collected and processed 36,000 Spotify records across five markets",
      "Used Python and Playwright for data collection, with Pandas for cleaning, transformation, and EDA",
      "Built a six-view interactive React dashboard with Chart.js visualisations",
      "Added global filters, searchable rankings, and CSV exports",
      "Used Power BI for analysis while keeping the delivered product in React",
    ],
    stack: [
      "Python",
      "Pandas",
      "SQL",
      "Power BI",
      "Playwright",
      "React.js",
      "Chart.js",
    ],
    image: "/assets/projects/spotify.webp",
    imageAlt:
      "Spotify analytics preview showing listening charts and an audio waveform visualisation",
    images: [
      {
        src: "/assets/projects/spotify.webp",
        alt: "Spotify analytics preview showing listening charts and an audio waveform visualisation",
      },
    ],
    carousel: { autoplay: true, interval: 4500 },
    links: {
      github:
        "https://github.com/TheCollegeProgrammer/Spotify_Global_Data_Scrapping_And_Visualization",
      live: null,
    },
  },
];
