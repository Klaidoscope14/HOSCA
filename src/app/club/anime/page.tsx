import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Anime Club",
  "kicker": "The Anime Club",
  "tagline": "Whether you're a seasoned otaku or just getting started with your first series, Anime Club welcomes all with open arms.",
  "logo": "/ClubLogo/anime.png",
  "aboutTitle": "Welcome, Nakama",
  "about": [
    "Anime Club is a hub for everyone from veteran weebs to budding enthusiasts and provides a unique platform for people to get together, engage in active discussions and showcase their emotions and creativity about anything related to the animanga world."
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
    "Ramen Rangers"
  ],
  "images": [
    "/ClubPages/Anime club/Anime_club_1.jpg",
    "/ClubPages/Anime club/Anime_club_2.jpg",
    "/ClubPages/Anime club/Anime_club_3.jpg",
    "/ClubPages/Anime club/Anime_club_4.jpg",
    "/ClubPages/Anime club/Anime_club_5.jpg",
    "/ClubPages/Anime club/Anime_club_6.jpg",
    "/ClubPages/Anime club/Anime_club_7.jpg",
    "/ClubPages/Anime club/Anime_club_8.jpg",
    "/ClubPages/Anime club/Anime_club_9.jpg",
    "/ClubPages/Anime club/Anime_club_10.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Soyam Bais",
      "imageUrl": "/Coordinators/Anime_Club/Soyam_Bais.jpg",
      "email": "soyam_2401ec41@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/soyambais?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "position": "Coordinator"
    },
    {
      "id": 2,
      "name": "Adil Khan",
      "imageUrl": "/Coordinators/Anime_Club/Adil_Khan.jpg",
      "email": "adil_2401ec02@iitp.ac.in",
      "linkedinUrl": "https://linkedin.com/in/adil-khan-emu",
      "position": "Coordinator"
    },
    {
      "id": 3,
      "name": "Satyam Sinha",
      "imageUrl": "/Coordinators/Anime_Club/Satyam_Sinha.jpg",
      "email": "satyam_2401ph21@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/satyam-sinha-733801325",
      "position": "Coordinator"
    },
    {
      "id": 4,
      "name": "Ansh Sharma",
      "imageUrl": "/SubCords/Anime_Club/Ansh_Sharma.png",
      "email": "ansh_2501ai11@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ansh-sharma-435851400/",
      "position": "Sub-Coordinator"
    },
    {
      "id": 5,
      "name": "Sai Subrat Jena",
      "imageUrl": "/SubCords/Anime_Club/Sai_Subrat_Jena.jpg",
      "email": "sai_2501cb38@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sai-subrat-jena-7b160b419?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "position": "Sub-Coordinator"
    },
    {
      "id": 6,
      "name": "Angel Mahi Sharma",
      "imageUrl": "/SubCords/Anime_Club/Angel_Mahi_Sharma.jpg",
      "email": "angel_2501cs59@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/angel-mahi-sharma-2b7b0b411?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "position": "Sub-Coordinator"
    },
    {
      "id": 7,
      "name": "Daksh Mittal",
      "imageUrl": "/SubCords/Anime_Club/Daksh_Mittal.jpg",
      "email": "daksh_2502cs05@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/daksh-mittal-227b87310/",
      "position": "Sub-Coordinator"
    },
    {
      "id": 8,
      "name": "Bhanu Kiran",
      "imageUrl": "/SubCords/Anime_Club/Bhanu_Kiran.jpg",
      "email": "bhanu_2501ph31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/bhanu-kiran-a4b000366?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "position": "Sub-Coordinator"
    },
    {
      "id": 9,
      "name": "Chayan Sharma",
      "imageUrl": "/SubCords/Anime_Club/Chayan_Sharma.jpg",
      "email": "chayan_2502mt04@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/chayan-sharma-ab5081384/",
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
