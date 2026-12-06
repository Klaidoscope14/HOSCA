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
    "/ClubPages/STD/STD_2.jpg",
    "/ClubPages/STD/STD_3.jpg",
    "/ClubPages/STD/STD_4.jpg",
    "/ClubPages/STD/STD_5.jpg",
    "/ClubPages/STD/STD_6.jpg",
    "/ClubPages/STD/STD_7.jpg",
    "/ClubPages/STD/STD_8.jpg",
    "/ClubPages/STD/STD_9.jpg",
    "/ClubPages/STD/STD_10.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Pratyush Chandra",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Standup_Den/Pratyush_Chandra.jpg",
      "email": "pratyush_2401cs31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/pratyush-chandra-"
    },
    {
      "id": 2,
      "name": "Shiva Gupta",
      "position": "Coordinator",
      "email": "shiva_2401mc42@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shiva-gupta-iit-patna/"
    },
    {
      "id": 3,
      "name": "Onik Chouhan",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Standup_Den/Onik_chouhan.jpg",
      "email": "onik_2503mc05@iitp.ac.in"
    },
    {
      "id": 4,
      "name": "Ashutosh Kumar",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Standup_Den/Ashutosh_Kumar.jpg",
      "email": "ashutosh_2501ee01@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ashutosh-kumar1010/"
    },
    {
      "id": 5,
      "name": "Shaurya Bhardwaj",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Standup_Den/Ashutosh_Kumar.jpg"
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
