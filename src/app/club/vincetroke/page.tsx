import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Vincetroke",
  "kicker": "The Fine Arts Club",
  "tagline": "Let their imagination run wild and provides them with the sight to see things in a different way.",
  "logo": "/ClubLogo/Vincetroke.jpg",
  "aboutTitle": "A Canvas Without Borders",
  "about": [
    "Vincetroke is the fine arts club of IIT Patna. Vincetroke encourages practicing artists to express themselves, and their inner creativity through various visual art forms. The club provides an opportunity for the students to let their imagination run wild and provides the sight to see things in a different way."
  ],
  "doTitle": "Strokes of Imagination",
  "doItems": [
    "Charcoal Art",
    "Live sketching",
    "Wall and Canva paintings",
    "Art and Origami sessions",
    "Costume Design via Origami"
  ],
  "eventsTitle": "Exhibits & Art Fests",
  "events": [
    "Darpan",
    "Chakra Bhav",
    "Rang Tarang",
    "Monochrome Painting",
    "DrawVerse"
  ],
  "images": [
    "/ClubPages/Vincetroke/im 1.jpg",
    "/ClubPages/Vincetroke/im 2.jpg",
    "/ClubPages/Vincetroke/im 3.jpg",
    "/ClubPages/Vincetroke/im 4.jpg",
    "/ClubPages/Vincetroke/im 5.jpg",
    "/ClubPages/Vincetroke/im 6.jpg",
    "/ClubPages/Vincetroke/im 7.jpg",
    "/ClubPages/Vincetroke/im 8.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Chiranjeeb Debata",
      "position": "Coordinator",
      "email": "chiranjeeb_2303me04@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/chiranjeeb-debata-a1a891295?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/VinceTroke/Chiranjeeb.jpg"
    },
    {
      "id": 2,
      "name": "Ishika Khanagwal",
      "position": "Coordinator",
      "email": "ishika_2301mc09@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ishika-khanagwal-362432297?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/VinceTroke/Ishika.jpg"
    },
    {
      "id": 3,
      "name": "Tanvi Vasoya",
      "position": "Coordinator",
      "email": "tanvi_2301ce30@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/tanvi-vasoya-32732b298?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/VinceTroke/Tanvi.jpg"
    },
    {
      "id": 4,
      "name": "Aditi Lohiya",
      "position": "Sub-Coordinator",
      "email": "vincetroke_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aditi-lohiya-395532321?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Vincetroke/Aditi_Vincetroke.jpg"
    },
    {
      "id": 5,
      "name": "Riddhesh Dalal",
      "position": "Sub-Coordinator",
      "email": "vincetroke_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/riddhesh-dalal-704664317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Vincetroke/Riddhesh.jpg"
    },
    {
      "id": 6,
      "name": "Anand Kumar",
      "position": "Sub-Coordinator",
      "email": "vincetroke_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/anand-kumar-563523342?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Vincetroke/Anand.jpg"
    },
    {
      "id": 7,
      "name": "Aviral Pratap Singh",
      "position": "Sub-Coordinator",
      "email": "vincetroke_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aviral-pratap-singh-a88977319/",
      "imageUrl": "/SubCords/Vincetroke/Aviral.jpg"
    },
    {
      "id": 8,
      "name": "Richa Chaudhary",
      "position": "Sub-Coordinator",
      "email": "vincetroke_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/richa-chaudhary-9a2877349?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Vincetroke/Richa.jpg"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/vincetroke.iitp/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/vincetroke.iitp/"
    }
  ]
};

export default function VincetrokePage() {
  return <ClubPage data={data} theme={clubThemes.vincetroke} />;
}
