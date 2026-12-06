import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Yavanika",
  "kicker": "The Dramatics Society",
  "tagline": "The Dramatics Society of IIT Patna -Where talent meets passion and stories come alive on stage.",
  "logo": "/ClubLogo/yavanika.png",
  "aboutTitle": "Where Every Curtain Rises",
  "about": [
    "Yavanika is the dramatics society and one of the oldest clubs of IIT Patna. With talent and feeling like of a movie actor, it makes the journey superexcited and memorable. From stage plays to street performances, Yavanika brings stories to life and fuels the dramatic spirit of the campus."
  ],
  "doTitle": "Lights, Script, Action",
  "doItems": [
    "Stage plays and theatrical performances",
    "Street plays and nukkad nataks",
    "Acting workshops and training sessions",
    "Inter-college drama competitions",
    "Annual theatrical productions"
  ],
  "eventsTitle": "Stages We've Set Ablaze",
  "events": [
    "Nautanki Nights",
    "RangManch",
    "Abhivyakti",
    "Kalakriti",
    "Goonj-E-Dastaan"
  ],
  "images": [
    "/ClubPages/Yavanika/Picture1.jpg",
    "/ClubPages/Yavanika/Picture3.jpg",
    "/ClubPages/Yavanika/Picture5.jpg",
    "/ClubPages/Yavanika/Picture8.jpg",
    "/ClubPages/Yavanika/Picture10.jpg",
    "/ClubPages/Yavanika/Picture11.jpg",
    "/ClubPages/Yavanika/Picture13.png",
    "/ClubPages/Yavanika/Picture14.png",
    "/ClubPages/Yavanika/Picture15.png",
    "/ClubPages/Yavanika/Picture16.jpg",
    "/ClubPages/Yavanika/Picture17.jpg",
    "/ClubPages/Yavanika/Picture18.jpg",
    "/ClubPages/Yavanika/Picture19.jpg",
    "/ClubPages/Yavanika/Picture20.jpg",
    "/ClubPages/Yavanika/Picture21.jpg",
    "/ClubPages/Yavanika/Picture22.jpg",
    "/ClubPages/Yavanika/WhatsApp Image 2025-06-13 at 21.13.25_a7e3e9e4.jpg",
    "/ClubPages/Yavanika/WhatsApp Image 2025-06-13 at 21.13.24_f47aabd2.jpg",
    "/ClubPages/Yavanika/WhatsApp Image 2025-06-13 at 21.13.24_545c13a3.jpg",
    "/ClubPages/Yavanika/WhatsApp Image 2025-06-13 at 21.13.23_50f5c902.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Viraj Kulkarni",
      "position": "Coordinator",
      "email": "viraj_2301mm25@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/viraj-kulkarni-097869312?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      "imageUrl": "/Coordinators/Yavanika/Viraj.JPG"
    },
    {
      "id": 2,
      "name": "Kumari Nisha",
      "position": "Coordinator",
      "email": "kumari_2301ct13@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kumari-nisha-3209b02a2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/Yavanika/Nisha.jpeg"
    },
    {
      "id": 3,
      "name": "Lalit Sen",
      "position": "Coordinator",
      "email": "lalit_2301ec59@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/Lalit-sen-73a2392a5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      "imageUrl": "/Coordinators/Yavanika/Lalit.jpg"
    },
    {
      "id": 4,
      "name": "Yahya Dawoodi",
      "position": "Sub-Coordinator",
      "email": "drama_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/yahya-dawoodi-119dd39239/",
      "imageUrl": "/SubCords/Yavanika/Yahya.jpg"
    },
    {
      "id": 5,
      "name": "Ayush Kumar Gupta",
      "position": "Sub-Coordinator",
      "email": "drama_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ayush-gupta-675549320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Yavanika/Ayush.png"
    },
    {
      "id": 6,
      "name": "Priyadeep Jaiswal",
      "position": "Sub-Coordinator",
      "email": "drama_club@iitp.ac.in",
      "linkedinUrl": "http://www.linkedin.com/in/priyadeep-jaiswal-39ab001b5",
      "imageUrl": "/SubCords/Yavanika/Priyadeep.jpg"
    },
    {
      "id": 7,
      "name": "Vishmith Shetty",
      "position": "Sub-Coordinator",
      "email": "drama_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vishmith-shetty-a16873313/",
      "imageUrl": "/SubCords/Yavanika/Vishmith.jpg"
    },
    {
      "id": 8,
      "name": "Vidhi Patel",
      "position": "Sub-Coordinator",
      "email": "drama_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vidhi-patel-5a1893310?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Yavanika/vidhiPatel.jpg"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/yavanika.iitp/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/yavanika_iitp/"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/@Yavanika_iitp"
    }
  ]
};

export default function YavanikaPage() {
  return <ClubPage data={data} theme={clubThemes.yavanika} />;
}
