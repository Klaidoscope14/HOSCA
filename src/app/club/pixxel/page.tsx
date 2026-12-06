import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Pixxel",
  "kicker": "Photography & Videography Club",
  "tagline": "The Photography and Videography Club of IIT Patna - Capturing moments, creating memories.",
  "logo": "/ClubLogo/Pixxel.jpeg",
  "aboutTitle": "Frames That Remember",
  "about": [
    "Pixxel is IIT Patna's own photography and videography club. It is responsible for developing interest in photography and videography and various editing related to it among the students of IITP and also creating a platform where they can showcase their talent and imagination."
  ],
  "doTitle": "Behind the Lens",
  "doItems": [
    "Photography workshops and training",
    "Videography projects",
    "Photo exhibitions",
    "Event coverage",
    "Photo walks and competitions"
  ],
  "eventsTitle": "Shot, Cut & Showcased",
  "events": [
    "Tasveer",
    "Shutter Island",
    "Battle of keyframes",
    "The Prestige cut",
    "Behind the shutter"
  ],
  "images": [
    "/ClubPages/Pixxel/1000062866.jpg",
    "/ClubPages/Pixxel/1000062867.jpg",
    "/ClubPages/Pixxel/1000125976.jpg",
    "/ClubPages/Pixxel/1000126585.jpg",
    "/ClubPages/Pixxel/1000145976.jpg",
    "/ClubPages/Pixxel/IMG_0228.JPG",
    "/ClubPages/Pixxel/IMG_20241213_154530.jpg",
    "/ClubPages/Pixxel/IMG_20250129_164756.jpg",
    "/ClubPages/Pixxel/IMG_20250327_023518.jpg",
    "/ClubPages/Pixxel/IMG-20240907-WA0008.jpg",
    "/ClubPages/Pixxel/IMG-20241213-WA0008.jpg",
    "/ClubPages/Pixxel/IMG-20241213-WA0015.jpg",
    "/ClubPages/Pixxel/IMG_0238.JPG",
    "/ClubPages/Pixxel/SAVE_20250327_023318.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Kondaveti Koushik",
      "position": "Coordinator",
      "email": "koushik_2301me25@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kondaveti-koushik-83631a285/",
      "imageUrl": "/Coordinators/Pixxel/koushik.jpg"
    },
    {
      "id": 2,
      "name": "Shreyash M",
      "position": "Coordinator",
      "email": "shreyash_2301mm16@iitp.ac.in",
      "linkedinUrl": "#",
      "imageUrl": "/Coordinators/Pixxel/Shreyash.jpg"
    },
    {
      "id": 3,
      "name": "Lochan Bhaskaruni",
      "position": "Coordinator",
      "email": "lochan_2301me28@iitp.ac.in",
      "linkedinUrl": "http://www.linkedin.com/in/lochan-bhaskaruni-10176b283",
      "imageUrl": "/Coordinators/Pixxel/Lochan.jpg"
    },
    {
      "id": 4,
      "name": "Charan Ravipati",
      "position": "Sub-Coordinator",
      "email": "pixxel_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/charan-ravipati-421982332?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Pixxel/Charan.png"
    },
    {
      "id": 5,
      "name": "Kalpit Chaudhary",
      "position": "Sub-Coordinator",
      "email": "pixxel_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kalpit-chaudhary-946b10271?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Pixxel/KalpitChaudhary.jpg"
    },
    {
      "id": 6,
      "name": "K Yashwanth Varma",
      "position": "Sub-Coordinator",
      "email": "pixxel_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/k-yashwanth-varma-50a54a320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Pixxel/KYashwanthVarma.jpg"
    },
    {
      "id": 7,
      "name": "Cheella Keerthana",
      "position": "Sub-Coordinator",
      "email": "pixxel_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/keerthana-cheella-27a114333?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Pixxel/CheellaKeerthana.jpg"
    },
    {
      "id": 8,
      "name": "Priyanshu Sharma",
      "position": "Sub-Coordinator",
      "email": "pixxel_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/priyanshu-sharma-999740348?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Pixxel/PriyanshuSharma.jpg"
    },
    {
      "id": 9,
      "name": "Vuyyala Sai Hemanth Goud",
      "position": "Sub-Coordinator",
      "email": "pixxel_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sai-hemanth-vuyyala-579b4536a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      "imageUrl": "/SubCords/Pixxel/Vuyyala.JPG"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/pixxeliitp/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/pixxel_iitp/"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/@PixxelIITP"
    }
  ]
};

export default function PixxelPage() {
  return <ClubPage data={data} theme={clubThemes.pixxel} />;
}
