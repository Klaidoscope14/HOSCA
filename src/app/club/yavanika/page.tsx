import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Yavanika",
  "kicker": "The Dramatics Society",
  "tagline": "The Dramatics Society of IIT Patna — Where talent meets passion and stories come alive on stage.",
  "logo": "/ClubLogo/yavanika.png",
  "aboutTitle": "Where Every Curtain Rises",
  "about": [
    "Yavanika is the dramatics society and one of the oldest clubs of IIT Patna. With the talent and feeling of a movie actor, it makes the journey thrilling and memorable. From stage plays to street performances, Yavanika brings stories to life and fuels the dramatic spirit of the campus."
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
    "/ClubPages/Yavanika/Yavanika_1.jpg",
    "/ClubPages/Yavanika/Yavanika_2.jpg",
    "/ClubPages/Yavanika/Yavanika_3.jpg",
    "/ClubPages/Yavanika/Yavanika_4.jpg",
    "/ClubPages/Yavanika/Yavanika_5.jpg",
    "/ClubPages/Yavanika/Yavanika_6.jpg",
    "/ClubPages/Yavanika/Yavanika_7.jpg",
    "/ClubPages/Yavanika/Yavanika_8.jpg",
    "/ClubPages/Yavanika/Yavanika_9.jpg",
    "/ClubPages/Yavanika/Yavanika_10.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Vidhi Patel",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Yavanika/Vidhi_Patel.jpg",
      "email": "patel_2401mc02@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vidhi-patel-5a1893310?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 2,
      "name": "Ayush Kumar Gupta",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Yavanika/Ayush_Kumar_Gupta.png",
      "email": "ayush_2401ce28@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ayush-gupta-675549320?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 3,
      "name": "Priyadeep Jaiswal",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Yavanika/Priyadeep_Jaiswal.jpg",
      "email": "priyadeep_2401ec10@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/priyadeep-jaiswal-39ab001b5/"
    },
    {
      "id": 4,
      "name": "Shatakshi Singh",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Yavanika/Shatakshi_Singh.jpg",
      "email": "shatakshi_2502gt04@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shatakshi-singh-221a09428"
    },
    {
      "id": 5,
      "name": "Ankush Raj",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Yavanika/Ankush_Raj.webp",
      "email": "ankush_2501ct04@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ankush-raj-653a8436a"
    },
    {
      "id": 6,
      "name": "Krishna Chaurasia",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Yavanika/Krishna_Chaurasia.jpg",
      "email": "krishna_2501ce61@iitp.ac.in"
    },
    {
      "id": 7,
      "name": "Abhishek Bansal",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Yavanika/Abhishek_Bansal.jpg",
      "email": "abhishek_2501cb33@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/abhi280107"
    },
    {
      "id": 8,
      "name": "Ojasvee Vatsa",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Yavanika/Ojasvee_Vatsa.jpg",
      "email": "Ojasvee_2501cs51@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ojasvee-vatsa-a95126382/"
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
