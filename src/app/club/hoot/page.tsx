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
    "Improv battles",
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
    "/ClubPages/Hoot/Hoot_1.jpeg",
    "/ClubPages/Hoot/Hoot_2.jpeg",
    "/ClubPages/Hoot/Hoot_3.jpeg",
    "/ClubPages/Hoot/Hoot_4.jpeg",
    "/ClubPages/Hoot/Hoot_5.jpeg",
    "/ClubPages/Hoot/Hoot_6.jpeg",
    "/ClubPages/Hoot/Hoot_7.jpeg",
    "/ClubPages/Hoot/Hoot_8.jpeg",
    "/ClubPages/Hoot/Hoot_9.jpeg",
    "/ClubPages/Hoot/Hoot_10.jpeg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Ankit Basu",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/HOOT/Ankit_Basu.jpeg",
      "email": "ankit_2401mc06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ankit-basu-off?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
    },
    {
      "id": 2,
      "name": "Shreyas Das",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/HOOT/Shreyas_Das.jpg",
      "email": "shreyas_2401me57@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shreyas-das-3a979b316?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 3,
      "name": "Gaurav Choudhury",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HOOT/Gaurav_Choudhury.jpg",
      "email": "gaurav_2501cs26@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/gaurav-choudhury-406405377/"
    },
    {
      "id": 4,
      "name": "Chitra Sandilya",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HOOT/Chitra_Sandilya.jpg",
      "email": "chitra_2501cs15@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/chitra-sandilya-3b8624375"
    },
    {
      "id": 5,
      "name": "Vaarunya Tomer",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HOOT/Vaarunya_Tomer.jpg",
      "email": "vaarunya_2503ME05@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vaarunya-tomer-794ab9288?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 6,
      "name": "Aditi Yadav",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HOOT/Aditi_Yadav.jpg",
      "email": "aditi_2501mc30@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aditi-yadav-ba8097381?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Pratyaksha Prasad",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HOOT/Pratyaksha_Prasad.jpg",
      "email": "pratyaksha_2501ai28@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/pratyaksha-prasad-9a1449316?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 8,
      "name": "Kirti Chandra",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HOOT/Kirti_Chandra.jpeg",
      "email": "kirti_2501ph35@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kirti-chandra-12a20a383?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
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
