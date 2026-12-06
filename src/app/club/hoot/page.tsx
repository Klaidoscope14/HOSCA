import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "HOOT",
  "kicker": "House of Oratory Talents",
  "tagline": "The House of Oratory Talents - Where words come alive and ideas take flight.",
  "logo": "/ClubLogo/hoot.jpg",
  "aboutTitle": "Words That Take Flight",
  "about": [
    "The House of Oratory Talents is the speaking arts club of IIT Patna. HOOT is a vibrant space for exploring ideas, public speaking and expressing thoughts with clarity. Through debates, discussions and performance arts, it fosters confidence, critical thinking and creative expression."
  ],
  "doTitle": "Sharpening Every Voice",
  "doItems": [
    "Debate competitions",
    "Improv Battles",
    "Just A Minute (JAM) sessions",
    "Public speaking workshops",
    "Group discussions"
  ],
  "eventsTitle": "Arenas of Argument",
  "events": [
    "PD (Public Debate)",
    "MUN (Model United Nations)",
    "Just A Minute (JAM)",
    "Verbal Voyage",
    "Asian Parliamentary Debate"
  ],
  "images": [
    "/ClubPages/HOOT/HOOT1.jpg",
    "/ClubPages/HOOT/HOOT2.jpg",
    "/ClubPages/HOOT/HOOT3.jpg",
    "/ClubPages/HOOT/HOOT4.jpg",
    "/ClubPages/HOOT/HOOT5.jpg",
    "/ClubPages/HOOT/HOOT6.jpg",
    "/ClubPages/HOOT/HOOT7.jpg",
    "/ClubPages/HOOT/HOOT8.jpg",
    "/ClubPages/HOOT/HOOT9.jpg",
    "/ClubPages/HOOT/HOOT10.jpg",
    "/ClubPages/HOOT/HOOT11.jpg",
    "/ClubPages/HOOT/HOOT12.jpg",
    "/ClubPages/HOOT/HOOT13.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Aviral Awasthi",
      "position": "Coordinator",
      "email": "aviral_2301mm29@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aviral-awasthi-86943528a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/HOOT/Aviral.jpg"
    },
    {
      "id": 2,
      "name": "Venkatesh Mishra",
      "position": "Coordinator",
      "email": "venkatesh_2301me66@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/venkatesh-mishra-399317288?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      "imageUrl": "/Coordinators/HOOT/Venkatesh.jpg"
    },
    {
      "id": 3,
      "name": "Aanushka Saha",
      "position": "Sub-Coordinator",
      "email": "hoot@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aanushka-saha-a2b78a322/",
      "imageUrl": "/SubCords/HOOT/aanushka_hoot.jpg"
    },
    {
      "id": 4,
      "name": "Shashwat Tiwari",
      "position": "Sub-Coordinator",
      "email": "hoot@iitp.ac.in",
      "linkedinUrl": "hhttps://www.linkedin.com/in/shashwat-tiwari-2920852bb?utm_source=share&utm_campaign=share_via&utm_co",
      "imageUrl": "/SubCords/HOOT/Shashwat.jpg"
    },
    {
      "id": 5,
      "name": "Ankit Basu",
      "position": "Sub-Coordinator",
      "email": "hoot@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ankit-basu-32295931a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      "imageUrl": "/SubCords/HOOT/AnkitBasu.jpg"
    },
    {
      "id": 6,
      "name": "Shreyas Das",
      "position": "Sub-Coordinator",
      "email": "hoot@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shreyas-das-3a979b316/",
      "imageUrl": "/SubCords/HOOT/ShreyasDas.jpg"
    },
    {
      "id": 7,
      "name": "Nirmit Chaurasia",
      "position": "Sub-Coordinator",
      "email": "hoot@iitp.ac.in",
      "linkedinUrl": "https://in.linkedin.com/in/nirmit-chaurasia-678781191",
      "imageUrl": "/SubCords/HOOT/nirmitphoto.png"
    },
    {
      "id": 8,
      "name": "Gopal Ramanathan",
      "position": "Sub-Coordinator",
      "email": "hoot@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/gopal-ramanathan-76173b306/",
      "imageUrl": "/SubCords/HOOT/Gopal.jpg"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/hootiitp/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/hoot.iitp/"
    }
  ]
};

export default function HootPage() {
  return <ClubPage data={data} theme={clubThemes.hoot} />;
}
