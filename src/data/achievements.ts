// Single source of truth for HOSCA's Inter-IIT results.
// Used by the home page (summary) and the achievements page (full list).

export type Achievement = {
  id: string;
  event: string;
  /** 1, 2, 3 for podium finishes; other numbers for later ranks; 0 for non-ranked recognitions */
  rank: number;
  resultLabel: string;
  club: string;
  clubSlug: string;
  meet: string;
  year: number;
  image: string;
  description: string;
};

export const achievements: Achievement[] = [
  // ---------------- Inter IIT Cult Meet 7.0 (2024) ----------------
  {
    id: "mixology-2024",
    event: "Mixology & Cook Off",
    rank: 1,
    resultLabel: "Gold",
    club: "Epicurean",
    clubSlug: "epicurean",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Epicurean/IMG-20250126-WA0040.jpg",
    description: "Top of the podium in the culinary and mixology showdown.",
  },
  {
    id: "charcoal-2024",
    event: "Charcoal Art",
    rank: 1,
    resultLabel: "1st Place",
    club: "Vincetroke",
    clubSlug: "vincetroke",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Vincetroke/im 1.jpg",
    description: "First among 23 IITs in charcoal art.",
  },
  {
    id: "costume-2024",
    event: "Costume Design",
    rank: 2,
    resultLabel: "2nd Place",
    club: "Vincetroke",
    clubSlug: "vincetroke",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Vincetroke/im 2.jpg",
    description: "Silver for an inventive costume design entry.",
  },
  {
    id: "tlc-2024",
    event: "TLC Quiz",
    rank: 2,
    resultLabel: "Runner Up",
    club: "Quiz Club",
    clubSlug: "quiz",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/QC/WhatsApp Image 2025-06-14 at 16.06.00.jpeg",
    description: "Runners-up in the Technology, Lifestyle & Culture quiz.",
  },
  {
    id: "stageplay-2024",
    event: "Stage Play",
    rank: 3,
    resultLabel: "Bronze",
    club: "Yavanika",
    clubSlug: "yavanika",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Yavanika/Picture1.jpg",
    description: "Bronze for a gripping stage production.",
  },
  {
    id: "modelling-2024",
    event: "Online Modelling",
    rank: 4,
    resultLabel: "4th Place",
    club: "Ikkatt",
    clubSlug: "ikkatt",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Ikkatt/ikkat1.jpg",
    description: "Fourth place in online modelling.",
  },
  {
    id: "standup-2024",
    event: "Stand-up Comedy",
    rank: 4,
    resultLabel: "4th Place",
    club: "STD",
    clubSlug: "std",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/STD/IMG-20250614-WA0006.jpg",
    description: "Fourth rank in stand-up comedy.",
  },
  {
    id: "pair-2024",
    event: "Pair on Stage",
    rank: 5,
    resultLabel: "5th Place",
    club: "Aria",
    clubSlug: "aria",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Aria/IMG-20250614-WA0107.jpg",
    description: "Fifth place in the duet performance.",
  },
  {
    id: "street-photo-2024",
    event: "Street Photography",
    rank: 5,
    resultLabel: "5th Place",
    club: "Pixxel",
    clubSlug: "pixxel",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Pixxel/1000062866.jpg",
    description: "Fifth in street photography.",
  },
  {
    id: "group-dance-2024",
    event: "Group Dance",
    rank: 7,
    resultLabel: "7th Place",
    club: "Exousia",
    clubSlug: "exousia",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/Exousia/IMG-20250613-WA0026.jpg",
    description: "Seventh place in group dance.",
  },
  {
    id: "jam-2024",
    event: "51 Hour JAM: Just A Minute",
    rank: 0,
    resultLabel: "Semi-finalist",
    club: "HOOT",
    clubSlug: "hoot",
    meet: "Inter IIT Cult Meet 7.0",
    year: 2024,
    image: "/ClubPages/HOOT/HOOT1.jpg",
    description: "Reached the semi-finals of Just A Minute.",
  },
  // ---------------- Inter IIT Cult Meet 6.0 (2023) ----------------
  {
    id: "classical-solo-1-2023",
    event: "Classical Solo Singing",
    rank: 1,
    resultLabel: "Gold",
    club: "Aria",
    clubSlug: "aria",
    meet: "Inter IIT Cult Meet 6.0",
    year: 2023,
    image: "/ClubPages/Aria/IMG-20250614-WA0115.jpg",
    description: "Gold in classical solo singing.",
  },
  {
    id: "classical-solo-3-2023",
    event: "Classical Solo Singing",
    rank: 3,
    resultLabel: "Bronze",
    club: "Aria",
    clubSlug: "aria",
    meet: "Inter IIT Cult Meet 6.0",
    year: 2023,
    image: "/ClubPages/Aria/IMG-20250614-WA0108.jpg",
    description: "A second podium finish in the same event.",
  },
  {
    id: "mime-2023",
    event: "Mime",
    rank: 2,
    resultLabel: "Silver",
    club: "Yavanika",
    clubSlug: "yavanika",
    meet: "Inter IIT Cult Meet 6.0",
    year: 2023,
    image: "/ClubPages/Yavanika/Picture10.jpg",
    description: "Silver in mime.",
  },
];

/**
 * Overall standing shown on the home page and achievements hero.
 * NOTE: taken from the design mock-up ("Overall 9th among 23 institutes") — please verify.
 */
export const overallStanding = {
  meet: "Inter IIT Cult Meet 7.0",
  year: 2024,
  rank: "9th",
  outOf: 23,
};

export const BAND_PERFORMANCE = {
  videoId: "hRtSw2gYoco",
  title: "IIT Patna Band Performance | Inter IIT Cult Meet 6.0 Kharagpur",
};

export const podium = (rank: 1 | 2 | 3) => achievements.filter((a) => a.rank === rank);
