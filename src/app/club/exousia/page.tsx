import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Exousia",
  "kicker": "The Dance Club",
  "tagline": "The Official Dance Club of IIT Patna - Where rhythm meets passion and movement tells stories.",
  "logo": "/ClubLogo/exousia.jpg",
  "aboutTitle": "Born to Move",
  "about": [
    "Exousia is the official dance club of IIT Patna. Initiated as a platform to promote dance culture in students, it has bloomed into a full-fledged society of dancers skilled in various dance styles ranging from classical to fusion to western actively performing at major college fests."
  ],
  "doTitle": "Every Beat, Every Step",
  "doItems": [
    "Classical dance performances",
    "Western dance competitions",
    "Fusion dance events",
    "Street dance battles",
    "Dance workshops and training"
  ],
  "eventsTitle": "Where the Floor Comes Alive",
  "events": [
    "FlipToe",
    "HeelTurn",
    "Beat It Off",
    "Hookstep",
    "Rhythm"
  ],
  "images": [
    "/ClubPages/Exousia/Exousia_5.jpg",
    "/ClubPages/Exousia/Exousia_6.jpg",
    "/ClubPages/Exousia/Exousia_7.jpg",
    "/ClubPages/Exousia/Exousia_8.jpg",
    "/ClubPages/Exousia/Exousia_9.jpeg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Surili Pathak",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Exousia/Surili_Pathak.jpg",
      "email": "surili_2401mc25@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/surili-pathak-4867bb31a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 2,
      "name": "J. Karan",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Exousia/J.KARAN.jpg",
      "email": "jarupulavath_2401ee18@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/karan-jarupulavath-6546212a8"
    },
    {
      "id": 3,
      "name": "G. Gagana Sadrush",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Exousia/G._Gagana_Sadrush.jpg"
    },
    {
      "id": 4,
      "name": "Soumya Pathak",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Exousia/Soumya_Pathak.jpg",
      "email": "soumya_2501ai12@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/soumya-pathak-0b7006257/"
    },
    {
      "id": 5,
      "name": "Kashvi Mehta",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Exousia/Kashvi_Mehta.jpg",
      "email": "kashvi_2501ph32@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kashvi-mehta-6250853b6"
    },
    {
      "id": 6,
      "name": "Angel Mahi Sharma",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Exousia/Angel_Mahi_Sharma.jpg",
      "email": "angel_2501cs59@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/angel-mahi-sharma-2b7b0b411?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Srishti Khargonkar",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Exousia/Srishti_Khargonkar.jpg",
      "email": "srishti_2503me13@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/srishti-khargonkar?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 8,
      "name": "Hymavathi",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Exousia/Hymavathi.webp",
      "email": "pola_2501cs29@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/hymavathi-pola-4177243ba?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 9,
      "name": "Rupansh Dawer",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Exousia/Rupansh_Dawer.jpg",
      "email": "rupansh_2501ce10@iitp.ac.in"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/DanceClubIITPatna/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/exousia_iitp/"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/@exousia_iitp"
    }
  ]
};

export default function ExousiaPage() {
  return <ClubPage data={data} theme={clubThemes.exousia} />;
}
