import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Syahi Club",
  "kicker": "The Literary Club",
  "tagline": "express what one feels, introspect it and grow as a human in the process.",
  "logo": "/ClubLogo/syahi.jpg",
  "aboutTitle": "Ink Meets Soul",
  "about": [
    "Syahi is the literary club of IIT Patna. Syahi aims to provide a platform to nurture the writing talents of people and help them grow in their journeys. It organizes various on-campus as well as inter-college competitions for people to connect through their writing talents with a wider audience."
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
    "/ClubPages/Syahi/Syahi_1.jpg",
    "/ClubPages/Syahi/Syahi_2.jpg",
    "/ClubPages/Syahi/Syahi_3.jpg",
    "/ClubPages/Syahi/Syahi_4.jpg",
    "/ClubPages/Syahi/Syahi_5.jpg",
    "/ClubPages/Syahi/Syahi_6.jpg",
    "/ClubPages/Syahi/Syahi_7.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Tanushkumar Yadav",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Syahi/Tanushkumar_Yadav.jpg",
      "email": "tanushkumar_2401ph25@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/tanushkumar-yadav-9126812b8?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 2,
      "name": "Choudhary Lucky",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Syahi/Choudhary_Lucky.jpg",
      "email": "choudhary_2401mm31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/choudharyluckyezxs?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 3,
      "name": "Rajnandani Singh",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Syahi/Rajnandani_Singh.jpg",
      "email": "rajnandani_2501ce63@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/rajnandani-singh-513b04378?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 4,
      "name": "Shorya Pratap Singh",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Syahi/Shorya_Pratap_Singh.jpg",
      "email": "shorya_2501cb64@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shorya-pratap-singh-7b7b3b384/"
    },
    {
      "id": 5,
      "name": "Rudransh Mittal",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Syahi/Rudransh_Mittal.webp",
      "email": "rudransh_2501me10@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/rudransh-mittal-140100394?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 6,
      "name": "Lohitha Kotra",
      "position": "Sub-Coordinator",
      "email": "kotra_2052cm06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/lohitha-kotra-2ba566407?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Sameer Kumar",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Syahi/Sameer_Kumar.jpg",
      "email": "sameer_2501ec02@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sameer-kumar-8a815437b/?skipRedirect=true"
    },
    {
      "id": 8,
      "name": "Sankalp Singh",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Syahi/Sankalp_Singh.jpg",
      "email": "sankalp_2501ec22@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sankalp-singh-886287326?utm_source=share_via&utm_content=profile&utm_medium=member_android"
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
