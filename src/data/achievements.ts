// Single source of truth for HOSCA's competition results.
// Used by the home page (Inter-IIT summary) and the achievements page (full list).

export type Achievement = {
  id: string;
  event: string;
  /** 1, 2, 3 for podium finishes; other numbers for later ranks; 0 for non-ranked recognitions */
  rank: number;
  resultLabel: string;
  club: string;
  /** slug of the club page, if the club has one */
  clubSlug?: string;
  meet: string;
  /** true for the Inter IIT Cultural Meet (shown in the home page summary) */
  interIIT: boolean;
  year: number;
  image: string;
  description: string;
};

const IICM8 = "Inter IIT Cult Meet 8.0";
const IICM7 = "Inter IIT Cult Meet 7.0";
const IICM6 = "Inter IIT Cult Meet 6.0";
const ANTARAGNI = "Antaragni '25 (IIT Kanpur)";

export const achievements: Achievement[] = [
  // ---------------- Inter IIT Cult Meet 8.0 (December 2025) ----------------
  { id: "musical-arts-cup-2025", event: "Musical Arts Cup", rank: 1, resultLabel: "Gold", club: "Aria", clubSlug: "aria", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Aria/Aria_1.jpg", description: "Gold in the overall Musical Arts Cup." },
  { id: "band-2025", event: "Band Competition", rank: 1, resultLabel: "1st Place", club: "Aria", clubSlug: "aria", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Aria/Aria_2.jpg", description: "First place in the band competition." },
  { id: "solo-singing-2025", event: "Solo Singing", rank: 1, resultLabel: "1st Place", club: "Aria", clubSlug: "aria", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Aria/Aria_3.jpg", description: "First place in solo singing." },
  { id: "online-modelling-2025", event: "Online Modelling", rank: 2, resultLabel: "2nd Place", club: "Ikkatt", clubSlug: "ikkatt", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Ikkatt/Ikkatt_1.jpg", description: "Second in online modelling, and 5th in the Fashion Arts Cup." },
  { id: "classical-vocal-2025", event: "Classical Vocal Solo", rank: 3, resultLabel: "3rd Place", club: "Aria", clubSlug: "aria", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Aria/Aria_4.jpg", description: "Third in classical vocal solo." },
  { id: "hindi-slam-2025", event: "Hindi Slam Poetry", rank: 3, resultLabel: "3rd Place", club: "Syahi", clubSlug: "syahi", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Syahi/Syahi_1.jpg", description: "Third in Hindi slam poetry." },
  { id: "pair-on-stage-2025", event: "Pair on Stage", rank: 4, resultLabel: "4th Place", club: "Aria", clubSlug: "aria", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Aria/Aria_5.jpg", description: "Fourth in pair on stage." },
  { id: "stage-play-2025", event: "Stage Play", rank: 4, resultLabel: "4th Place", club: "Yavanika", clubSlug: "yavanika", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Yavanika/Yavanika_1.jpg", description: "Fourth in stage play." },
  { id: "charcoal-2025", event: "Charcoal Art", rank: 5, resultLabel: "5th Place", club: "Vincetroke", clubSlug: "vincetroke", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Vincetroke/Vincetroke_1.jpg", description: "Fifth in charcoal art." },
  { id: "design-marathon-2025", event: "Design Marathon & 3D Animation", rank: 5, resultLabel: "5th Place", club: "MoodBoard", meet: IICM8, interIIT: true, year: 2025, image: "/gallery/fest/IMG_20250208_223941.jpg", description: "Fifth in Design Marathon & 3D Animation, and 8th in the Digital Arts Cup." },
  { id: "short-film-2025", event: "Online Short Film Making", rank: 6, resultLabel: "6th Place", club: "Pixxel", clubSlug: "pixxel", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Pixxel/Pixxel_3.jpg", description: "A highly creative cinematic narrative." },
  { id: "english-poetry-2025", event: "English Poetry Writing & Slam Poetry", rank: 6, resultLabel: "6th & 8th", club: "Syahi", clubSlug: "syahi", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Syahi/Syahi_2.jpg", description: "Sixth in English poetry writing and 8th in English slam poetry." },
  { id: "culinary-2025", event: "Culinary Arts Cup & Cook Off", rank: 8, resultLabel: "8th Place", club: "Epicurean", clubSlug: "epicurean", meet: IICM8, interIIT: true, year: 2025, image: "/ClubPages/Epicurean/Epicurean_1.jpg", description: "Eighth in the Culinary Arts Cup & Cook Off." },

  // ---------------- Antaragni '25 (October 2025) ----------------
  { id: "screenwriting-antaragni-2025", event: "Screen Writing", rank: 1, resultLabel: "1st Place", club: "Pixxel", clubSlug: "pixxel", meet: ANTARAGNI, interIIT: false, year: 2025, image: "/ClubPages/Pixxel/Pixxel_1.jpg", description: "First in screen writing at Antaragni." },
  { id: "band-antaragni-2025", event: "Band Competition", rank: 2, resultLabel: "2nd Place", club: "Aria", clubSlug: "aria", meet: ANTARAGNI, interIIT: false, year: 2025, image: "/ClubPages/Aria/Aria_6.jpg", description: "Second in the band competition at Antaragni." },
  { id: "photostory-antaragni-2025", event: "Photostory", rank: 2, resultLabel: "2nd Place", club: "Pixxel", clubSlug: "pixxel", meet: ANTARAGNI, interIIT: false, year: 2025, image: "/ClubPages/Pixxel/Pixxel_2.jpg", description: "Second in photostory at Antaragni." },
  { id: "cosplay-antaragni-2025", event: "Cosplay", rank: 3, resultLabel: "3rd Place", club: "Anime Club", clubSlug: "anime", meet: ANTARAGNI, interIIT: false, year: 2025, image: "/ClubPages/Anime club/Anime_club_1.jpg", description: "Third in cosplay at Antaragni." },

  // ---------------- Inter IIT Cult Meet 7.0 (December 2024) ----------------
  { id: "mixology-2024", event: "Mixology & Cook Off", rank: 1, resultLabel: "Gold", club: "Epicurean", clubSlug: "epicurean", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Epicurean/Epicurean_3.jpg", description: "Top of the podium in the culinary and mixology showdown." },
  { id: "charcoal-2024", event: "Charcoal Art", rank: 1, resultLabel: "1st Place", club: "Vincetroke", clubSlug: "vincetroke", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Vincetroke/Vincetroke_2.jpg", description: "First among 23 IITs in charcoal art." },
  { id: "costume-2024", event: "Costume Design", rank: 2, resultLabel: "2nd Place", club: "Vincetroke", clubSlug: "vincetroke", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Vincetroke/Vincetroke_3.jpg", description: "Silver for an inventive costume design entry." },
  { id: "tlc-2024", event: "TLC Quiz", rank: 2, resultLabel: "Runner Up", club: "Quiz Club", clubSlug: "quiz", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/QC/QC_2.jpg", description: "Runners-up in the Technology, Lifestyle & Culture quiz." },
  { id: "stageplay-2024", event: "Stage Play", rank: 3, resultLabel: "Bronze", club: "Yavanika", clubSlug: "yavanika", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Yavanika/Yavanika_2.jpg", description: "Bronze for a gripping stage production." },
  { id: "modelling-2024", event: "Online Modelling", rank: 4, resultLabel: "4th Place", club: "Ikkatt", clubSlug: "ikkatt", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Ikkatt/Ikkatt_2.jpg", description: "Fourth place in online modelling." },
  { id: "standup-2024", event: "Stand-up Comedy", rank: 4, resultLabel: "4th Place", club: "STD", clubSlug: "std", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/STD/STD_2.jpg", description: "Fourth rank in stand-up comedy." },
  { id: "pair-2024", event: "Pair on Stage", rank: 5, resultLabel: "5th Place", club: "Aria", clubSlug: "aria", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Aria/Aria_7.jpg", description: "Fifth place in the duet performance." },
  { id: "street-photo-2024", event: "Street Photography", rank: 5, resultLabel: "5th Place", club: "Pixxel", clubSlug: "pixxel", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Pixxel/Pixxel_4.jpg", description: "Fifth in street photography." },
  { id: "group-dance-2024", event: "Group Dance", rank: 7, resultLabel: "7th Place", club: "Exousia", clubSlug: "exousia", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Exousia/Exousia_5.jpg", description: "Seventh place in group dance." },
  { id: "jam-2024", event: "51 Hour JAM: Just A Minute", rank: 0, resultLabel: "Semi-finalist", club: "HOOT", clubSlug: "hoot", meet: IICM7, interIIT: true, year: 2024, image: "/ClubPages/Hoot/Hoot_1.jpeg", description: "Reached the semi-finals of Just A Minute." },

  // ---------------- Inter IIT Cult Meet 6.0 (December 2023) ----------------
  { id: "classical-solo-1-2023", event: "Classical Solo Singing", rank: 1, resultLabel: "Gold", club: "Aria", clubSlug: "aria", meet: IICM6, interIIT: true, year: 2023, image: "/ClubPages/Aria/Aria_8.jpg", description: "Gold in classical solo singing." },
  { id: "classical-solo-3-2023", event: "Classical Solo Singing", rank: 3, resultLabel: "Bronze", club: "Aria", clubSlug: "aria", meet: IICM6, interIIT: true, year: 2023, image: "/ClubPages/Aria/Aria_3.jpg", description: "A second podium finish in the same event." },
  { id: "mime-2023", event: "Mime", rank: 2, resultLabel: "Silver", club: "Yavanika", clubSlug: "yavanika", meet: IICM6, interIIT: true, year: 2023, image: "/ClubPages/Yavanika/Yavanika_3.jpg", description: "Silver in mime." },
];

/** Overall standing at the latest Inter IIT Cultural Meet (from the achievements team's data). */
export const overallStanding = {
  meet: IICM8,
  year: 2025,
  rank: "9th",
  outOf: 23,
};

export const BAND_PERFORMANCE = {
  videoId: "hRtSw2gYoco",
  title: "IIT Patna Band Performance | Inter IIT Cult Meet 6.0 Kharagpur",
};

/** Podium finishes at the latest Inter IIT meet — used for the home page summary. */
export const podium = (rank: 1 | 2 | 3) =>
  achievements.filter((a) => a.rank === rank && a.meet === overallStanding.meet);
