import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Epicurean",
  "kicker": "The Culinary Club",
  "tagline": "The art of articulation and this is where team bonding is celebrated.",
  "logo": "/ClubLogo/epicurean.png",
  "aboutTitle": "Stirred With Passion",
  "about": [
    "Where flavors ignite curiosity and passion simmers with every stir. Epicurean isn’t just about food—it’s a journey of taste, technique, and togetherness. From spontaneous dorm recipes to exquisite culinary experiments, we celebrate the joy of creating and sharing."
  ],
  "doTitle": "From Kitchen to Community",
  "doItems": [
    "Learning new recipes and techniques",
    "Bonding over shared meals",
    "Celebrating the Joy of Cooking",
    "Hands-On Cooking workshops",
    "Exploring Culinary and Beverage Arts"
  ],
  "eventsTitle": "Flavours on the Calendar",
  "events": [
    "Culinary Competitions",
    "Mixology Events",
    "Weekly Cooking Sessions",
    "What's in the pot?",
    "Cooking and Beverage Workshops"
  ],
  "images": [
    "/ClubPages/Epicurean/IMG-20250126-WA0040.jpg",
    "/ClubPages/Epicurean/IMG-20250126-WA0042.jpg",
    "/ClubPages/Epicurean/IMG-20250126-WA0045.jpg",
    "/ClubPages/Epicurean/IMG-20250126-WA0046.jpg",
    "/ClubPages/Epicurean/IMG-20250126-WA0047.jpg",
    "/ClubPages/Epicurean/IMG-20250126-WA0049.jpg",
    "/ClubPages/Epicurean/IMG-20250126-WA0050.jpg",
    "/ClubPages/Epicurean/IMG-20250126-WA0051.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Ananya Maldyar",
      "position": "Coordinator",
      "email": "ananya_2301ee06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ananya-maldyar-132505298/",
      "imageUrl": "/Coordinators/Epicurean/ananya.jpg"
    },
    {
      "id": 2,
      "name": "Shibanshu Soubhagya Das",
      "position": "Coordinator",
      "email": "shibanshu_2302gt08@iitp.ac.in",
      "linkedinUrl": "https://in.linkedin.com/in/shibanshu-soubhagya-das-46a5342b5",
      "imageUrl": "/Coordinators/Epicurean/Shibhanshu.png"
    },
    {
      "id": 3,
      "name": "Aditi Lohiya",
      "position": "Sub-Coordinator",
      "email": "culinary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aditi-lohiya-395532321?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Epicurean/AditiLohiya.jpg"
    },
    {
      "id": 4,
      "name": "Avi Bharti",
      "position": "Sub-Coordinator",
      "email": "culinary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/avi-bharti-029b1833b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
      "imageUrl": "/SubCords/Epicurean/Avi.JPG"
    },
    {
      "id": 5,
      "name": "Shailja Brijendra Mathuria",
      "position": "Sub-Coordinator",
      "email": "culinary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shailja-mathuria-739834312?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/CndSubcords/Shailja.jpeg"
    },
    {
      "id": 6,
      "name": "Krittika Das",
      "position": "Sub-Coordinator",
      "email": "culinary_club@iitp.ac.in",
      "linkedinUrl": "https://in.linkedin.com/in/krittika-das-4704b2327",
      "imageUrl": "/SubCords/Epicurean/Kritika.jpg"
    },
    {
      "id": 7,
      "name": "Kumari Shikha",
      "position": "Sub-Coordinator",
      "email": "culinary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kumari-shikha-a1506a327?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Epicurean/KumariShikha.jpg"
    },
    {
      "id": 8,
      "name": "Shashank Mishra",
      "position": "Sub-Coordinator",
      "email": "culinary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shashank-mishra-72b495326?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Epicurean/Shashank.jpg"
    }
  ],
  "socials": [
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/culinary_club_iitpatna/"
    }
  ]
};

export default function EpicureanPage() {
  return <ClubPage data={data} theme={clubThemes.epicurean} />;
}
