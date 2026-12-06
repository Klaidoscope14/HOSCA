import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Syahi Club",
  "kicker": "The Literary Club",
  "tagline": "express what one feels, introspect it and grow as a human in the process.",
  "logo": "/ClubLogo/syahi.jpg",
  "aboutTitle": "Ink Meets Soul",
  "about": [
    "Syahi is the literary club of IIT Patna. Syahi aims to provide a platform to nurture the writing talents of people and help them to grown in their journies.It organizes various on-campus as well as inter-college Compitions for people to connect through their writing talents with a major audience."
  ],
  "doTitle": "Craft of the Written Word",
  "doItems": [
    "Poetic performances",
    "Word games and scrabble",
    "Creative Writing",
    "Slams",
    "Literary Workshops"
  ],
  "eventsTitle": "Pages Turned Into Stages",
  "events": [
    "Kavyarangam",
    "Abhivyakti",
    "Cult fest Performances",
    "Ink Heart",
    "Broken Board"
  ],
  "images": [
    "/ClubPages/Syahi/Syahi-1.JPG",
    "/ClubPages/Syahi/Syahi-2.JPG",
    "/ClubPages/Syahi/Syahi-3.JPG",
    "/ClubPages/Syahi/Syahi-4.JPG",
    "/ClubPages/Syahi/Syahi-5.jpg",
    "/ClubPages/Syahi/Syahi-6.jpg",
    "/ClubPages/Syahi/Syahi-7.jpg",
    "/ClubPages/Syahi/Syahi-8.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Devanshu Kumar",
      "position": "Coordinator",
      "email": "devanshu_2301ct22@iitp.ac.in",
      "linkedinUrl": "https://linkedin.com/in/devanshu-kumar-08139b298",
      "imageUrl": "/Coordinators/Syahi/DevanshuKumar.jpeg"
    },
    {
      "id": 2,
      "name": "Kaustuv Anand",
      "position": "Coordinator",
      "email": "kaustuv_2301ce44@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kaustuv-anand-1981982a6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/Syahi/Kaustuv.jpg"
    },
    {
      "id": 3,
      "name": "Huzaim Zaoraiz",
      "position": "Sub-Coordinator",
      "email": "literary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/huzaim-zaoraiz-a03216335?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Syahi/huzaimZaoraiz.JPG"
    },
    {
      "id": 4,
      "name": "Choudhary Lucky",
      "position": "Sub-Coordinator",
      "email": "literary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/choudhary-lucky-139484330?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Syahi/choudharyLucky.jpg"
    },
    {
      "id": 5,
      "name": "Tanush Kumar",
      "position": "Sub-Coordinator",
      "email": "literary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/tanushkumar-yadav-9126812b8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Syahi/tanush.jpg"
    },
    {
      "id": 6,
      "name": "Shatadrumi Dey",
      "position": "Sub-Coordinator",
      "email": "literary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shatadrumi-dey-07933031a/",
      "imageUrl": "/SubCords/Syahi/shatadrumiDey.jpg"
    },
    {
      "id": 7,
      "name": "Anshika Singh",
      "position": "Sub-Coordinator",
      "email": "literary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/anshika-singh-764830365",
      "imageUrl": "/SubCords/Syahi/anshikaSingh.jpg"
    },
    {
      "id": 8,
      "name": "Anand Kumar",
      "position": "Sub-Coordinator",
      "email": "literary_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/anand-kumar-563523342?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Syahi/anand.jpg"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/syahi_iitp/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/syahi.iitp/"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/c/SyahiLiteraryAssociationIITP"
    }
  ]
};

export default function SyahiPage() {
  return <ClubPage data={data} theme={clubThemes.syahi} />;
}
