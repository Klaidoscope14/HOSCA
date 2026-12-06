import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Vincetroke",
  "kicker": "The Fine Arts Club",
  "tagline": "Letting imagination run wild and giving members the sight to see things in a different way.",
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
    "/ClubPages/Vincetroke/Vincetroke_1.jpg",
    "/ClubPages/Vincetroke/Vincetroke_2.jpg",
    "/ClubPages/Vincetroke/Vincetroke_3.jpg",
    "/ClubPages/Vincetroke/Vincetroke_4.jpg",
    "/ClubPages/Vincetroke/Vincetroke_5.jpg",
    "/ClubPages/Vincetroke/Vincetroke_6.jpg",
    "/ClubPages/Vincetroke/Vincetroke_7.jpg",
    "/ClubPages/Vincetroke/Vincetroke_8.jpg",
    "/ClubPages/Vincetroke/Vincetroke_9.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Riddhesh Dalal",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/VinceTroke/Riddhesh_Dalal.jpg",
      "email": "riddhesh_2401ct18@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/riddhesh-dalal"
    },
    {
      "id": 2,
      "name": "Richa Chaudhary",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/VinceTroke/Richa_Chaudhary.jpg",
      "email": "richa_2401ce22@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/richa-chaudhary-9a2877349?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 3,
      "name": "Anand Kumar",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/VinceTroke/Anand_Kumar.jpg",
      "email": "anand_2401mm29@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/anand-kumar-563523342?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 4,
      "name": "Rashi Ranjan",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Vincetroke/Rashi_Rajan.jpg",
      "email": "rashi_2502pc03@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/rashi-ranjan-049501362?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
    },
    {
      "id": 5,
      "name": "Samarth Kushe",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Vincetroke/Samarth_Kushe.jpg",
      "email": "kushe_2501ee17@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/samarth-kushe-a51054354/"
    },
    {
      "id": 6,
      "name": "Aahan Nayak",
      "position": "Sub-Coordinator"
    },
    {
      "id": 7,
      "name": "Soni Pal",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Vincetroke/Soni_Pal.jpg",
      "email": "pal_2501mm31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/soni-pal-854300420?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 8,
      "name": "Chetla Pawan Kumar",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Vincetroke/Chetla_Pawan_Kumar.jpg",
      "email": "chetla_2501ce21@iitp.ac.in"
    },
    {
      "id": 9,
      "name": "Lohitha Kotra",
      "position": "Sub-Coordinator",
      "email": "kotra_2052cm06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/lohitha-kotra-2ba566407?utm_source=share_via&utm_content=profile&utm_medium=member_android"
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
