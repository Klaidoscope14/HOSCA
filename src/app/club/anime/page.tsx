import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Anime Club",
  "kicker": "The Anime Club",
  "tagline": "Whether you're a seasoned otaku or just getting started with your first series, Anime club welcomes all with open arms.",
  "logo": "/ClubLogo/anime.png",
  "aboutTitle": "Welcome, Nakama",
  "about": [
    "Anime Club is a hub for everyone from veteran weebs to budding enthusiasts and provides a unique platform for people to get together, engage in active discussions and showcase their emotions and creativity about anything related to the animanga world"
  ],
  "doTitle": "Our Side Quests",
  "doItems": [
    "Regular watch sessions",
    "Animeme showcase",
    "Gaming Arcade and Merch stalls",
    "Anime Arts",
    "Anime themed Quizzes"
  ],
  "eventsTitle": "Arcs We've Lived Through",
  "events": [
    "Animecon",
    "Hunter x Hunter",
    "Dalgona candy challenge",
    "Animake",
    "Ramen Rangers.in"
  ],
  "images": [
    "/ClubPages/Anime-club/1.jpg",
    "/ClubPages/Anime-club/2.jpg",
    "/ClubPages/Anime-club/3.jpg",
    "/ClubPages/Anime-club/4.jpg",
    "/ClubPages/Anime-club/5.jpg",
    "/ClubPages/Anime-club/6.jpg",
    "/ClubPages/Anime-club/7.jpg",
    "/ClubPages/Anime-club/8.jpg",
    "/ClubPages/Anime-club/9.jpg",
    "/ClubPages/Anime-club/10.jpg",
    "/ClubPages/Anime-club/11.jpg",
    "/ClubPages/Anime-club/12.jpg",
    "/ClubPages/Anime-club/13.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Chandra Shekhar Azad",
      "email": "chandra_2301ec09@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/tejavath-chandrashekarazad-7363ab298?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/AnimeClub/CSA.jpg",
      "position": "Coordinator"
    },
    {
      "id": 2,
      "name": "Dikshant K.",
      "email": "dikshant_2302st02@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/dikshant-khobragade-1b166727b/",
      "imageUrl": "/Coordinators/AnimeClub/dikshantsk01.jpg",
      "position": "Coordinator"
    },
    {
      "id": 3,
      "name": "Akshat",
      "email": "akshat_2301ce02@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/akshat-kumar-singh-7400b2178?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/AnimeClub/akshat.jpg",
      "position": "Coordinator"
    },
    {
      "id": 4,
      "name": "Tejash Agrawal",
      "email": "anime_club@iitp.ac.in",
      "linkedinUrl": "#",
      "imageUrl": "/SubCords/AnimeClub/Tejash.jpg",
      "position": "Sub-Coordinator"
    },
    {
      "id": 5,
      "name": "Ranveer Gupta",
      "email": "anime_club@iitp.ac.in",
      "linkedinUrl": "www.linkedin.com/in/ranveer-g-7544a4232",
      "imageUrl": "/SubCords/AnimeClub/Ranveer.jpeg",
      "position": "Sub-Coordinator"
    },
    {
      "id": 6,
      "name": "Adil Khan",
      "email": "anime_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/adil-khan-98501a31a/",
      "imageUrl": "/SubCords/AnimeClub/AdilKhan.jpg",
      "position": "Sub-Coordinator"
    },
    {
      "id": 7,
      "name": "Satyam Sinha",
      "email": "anime_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/satyam-sinha-733801325/",
      "imageUrl": "/SubCords/AnimeClub/SatyamSinha.jpg",
      "position": "Sub-Coordinator"
    },
    {
      "id": 8,
      "name": "Raghav",
      "email": "anime_club@iitp.ac.in",
      "linkedinUrl": "www.linkedin.com/in/raghav-singla-885bb0325",
      "imageUrl": "/SubCords/AnimeClub/Raghav.png",
      "position": "Sub-Coordinator"
    },
    {
      "id": 9,
      "name": "Soyam Bais",
      "email": "anime_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/soyam-bais-58b024329?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/AnimeClub/SoyamBais.jpg",
      "position": "Sub-Coordinator"
    }
  ],
  "socials": [
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/animeclub_iitp/"
    }
  ]
};

export default function AnimePage() {
  return <ClubPage data={data} theme={clubThemes.anime} />;
}
