import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "STD",
  "kicker": "The Stand-up Comedy Club",
  "tagline": "IITP’s unofficial therapy session where students turn awkwardness, engineering pain, and hostel horrors into stand-up gold. Laughter guaranteed.",
  "logo": "/ClubLogo/std.png",
  "aboutTitle": "Trauma, but Make It Funny",
  "about": [
    "Got trauma? Cool, turn it into punchlines. STD is IITP's unofficial therapy session—where hostel L's, mess food mysteries, and daily breakdowns get roasted harder than mess papad. Join the StandUp Club—where crying turns into comedy, and oversharing is an art form."
  ],
  "doTitle": "Our Comedy Toolkit",
  "doItems": [
    "Organize Open Mics",
    "Create Crazy Comedy Content",
    "Host Roast Events",
    "Performances at college fests",
    "Conduct Workshops"
  ],
  "eventsTitle": "Mic Drops & Roast Rumbles",
  "events": [
    "Meme War",
    "Standup Nights",
    "Roast Rumble",
    "Improv battles",
    "Open Mic"
  ],
  "images": [
    "/ClubPages/STD/IMG_20250614_162431.jpg",
    "/ClubPages/STD/IMG_20250614_163131.jpg",
    "/ClubPages/STD/IMG-20240810-WA0024.jpg",
    "/ClubPages/STD/IMG-20250614-WA0006.jpg",
    "/ClubPages/STD/IMG-20250614-WA0011.jpg",
    "/ClubPages/STD/IMG-20250614-WA0014.jpg",
    "/ClubLogo/std.png",
    "/ClubLogo/std.png"
  ],
  "members": [
    {
      "id": 1,
      "name": "Abhitesh Shukla",
      "position": "Coordinator",
      "email": "abhitesh_2301ee52@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/abhitesh-shukla-bb8053294/",
      "imageUrl": "/Coordinators/STD/Abhitesh.jpg"
    },
    {
      "id": 2,
      "name": "Archita Shuchi",
      "position": "Coordinator",
      "email": "archita_2301ce06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/archita-shuchi-a88143326/",
      "imageUrl": "/Coordinators/STD/Archita.jpeg"
    },
    {
      "id": 3,
      "name": "Shiva Gupta",
      "position": "Sub-Coordinator",
      "email": "amit.mech@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shiva-gupta-iit-patna/",
      "imageUrl": "/SubCords/STD/Shiva.jpeg"
    },
    {
      "id": 4,
      "name": "Pratyush Chandra",
      "position": "Sub-Coordinator",
      "email": "sneha.ee@iitp.ac.in",
      "linkedinUrl": "https://in.linkedin.com/in/pratyush-chandra-",
      "imageUrl": "/SubCords/STD/Pratyush.jpg"
    },
    {
      "id": 5,
      "name": "Vaibhav Shrivastava",
      "position": "Sub-Coordinator",
      "email": "arjun.chem@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vaibhav-srivastava-13737a321/",
      "imageUrl": "/SubCords/STD/Vaibhav.jpg"
    },
    {
      "id": 6,
      "name": "Monika Poonia",
      "position": "Sub-Coordinator",
      "email": "kavya.bt@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/monika-poonia-b52025324",
      "imageUrl": "/SubCords/STD/monika.jpg"
    }
  ],
  "socials": [
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/standup_club.iitp/"
    }
  ]
};

export default function StdPage() {
  return <ClubPage data={data} theme={clubThemes.std} />;
}
