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
    "/ClubPages/Pixxel/Pixxel_1.jpg",
    "/ClubPages/Pixxel/Pixxel_2.jpg",
    "/ClubPages/Pixxel/Pixxel_3.jpg",
    "/ClubPages/Pixxel/Pixxel_4.jpg",
    "/ClubPages/Pixxel/Pixxel_5.jpg",
    "/ClubPages/Pixxel/Pixxel_6.jpg",
    "/ClubPages/Pixxel/Pixxel_7.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Yashwanth Varma",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Pixxel/Yashwanth_Varma.jpg",
      "email": "kalidindi_2401mc50@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/k-yashwanth-varma-50a54a320/"
    },
    {
      "id": 2,
      "name": "Hemanth Goud",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Pixxel/Hemanth_Goud.jpg"
    },
    {
      "id": 3,
      "name": "Kalpit Chaudhary",
      "position": "Coordinator",
      "email": "kalpit_2401ce48@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kalpit-chaudhary-946b10271/"
    },
    {
      "id": 4,
      "name": "Sanket Jadhav",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Pixxel/Sanket_Jadhav.jpg",
      "email": "sanket_2501cb53@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sanket-jadhav-5221b137b"
    },
    {
      "id": 5,
      "name": "Aditi Shivdas",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Pixxel/Aditi_Shivdas.png",
      "email": "shivdas_2502cm01@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aditi-shivdas-839677394"
    },
    {
      "id": 6,
      "name": "Veesam Srivastav",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Pixxel/Veesam_Srivastav.jpg",
      "email": "veesam_2503ce03@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/srivastav-veesam-572b64369?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Shivam Gupta",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Pixxel/Shivam_Gupta.jpg",
      "email": "shivam_2503ce06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shivam-gupta-a03a7a3a7?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 8,
      "name": "Risita Bharti",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Pixxel/Risita_Bharti.jpg",
      "email": "risita_2501ec43@iitp.ac.in"
    },
    {
      "id": 9,
      "name": "J Sathwik Kumar",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Pixxel/J_Sathwik_kumar.jpg",
      "email": "jangiti_2501cs31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/jangiti-sathwik-b337753b9?utm_source=share_via&utm_content=profile&utm_medium=member_android"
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
