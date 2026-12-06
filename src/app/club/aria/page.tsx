import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Aria",
  "kicker": "The Music Society",
  "tagline": "The Music Society of IIT Patna - Where melodies come alive and harmonies create magic.",
  "logo": "/ClubLogo/aria.jpg",
  "aboutTitle": "The Sound of IIT Patna",
  "about": [
    "Aria, standing for \"melody\" in Italian, is the music society of IIT Patna. It aims to foster musical talent and bring people together through their love for music. From soulful vocals to electrifying instrumentals, Aria creates a symphony that resonates across the campus."
  ],
  "doTitle": "Melodies in the Making",
  "doItems": [
    "Acoustic nights and concerts",
    "Music workshops and training",
    "Inter-college music competitions",
    "Band performances",
    "Cultural event performances"
  ],
  "eventsTitle": "Nights That Hit the Right Note",
  "events": [
    "Acoustic Nights",
    "Battle of Bands",
    "Music Workshops",
    "Cultural Fest Performances",
    "Inter-college Music Competitions"
  ],
  "images": [
    "/ClubPages/Aria/IMG-20250614-WA0146.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0142.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0140.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0136.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0134.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0125.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0119.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0115.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0114.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0113.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0109.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0108.jpg",
    "/ClubPages/Aria/IMG-20250614-WA0107.jpg",
    "/ClubPages/Aria/IMG-20250210-WA0018.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Aarsh Sanghavi",
      "position": "Coordinator",
      "email": "aarsh_2301cs01@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aarsh-sanghavi-b61552280/",
      "imageUrl": "/Coordinators/Aria/aarsh.jpg"
    },
    {
      "id": 2,
      "name": "Rithvik Konidena",
      "position": "Coordinator",
      "email": "rithvik_2302cs09@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/rithvik-konidena-01a637317/",
      "imageUrl": "/Coordinators/Aria/Rithvik.jpeg"
    },
    {
      "id": 3,
      "name": "Dhairya Garg",
      "position": "Sub-Coordinator",
      "email": "music_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/dhairya-garg-32656024b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Aria/Dhairya.jpg"
    },
    {
      "id": 4,
      "name": "Sejal Goel",
      "position": "Sub-Coordinator",
      "email": "music_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sejal-goel-6ab186314?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Aria/Sejal.jpg"
    },
    {
      "id": 5,
      "name": "Sankhanil Chakraborty",
      "position": "Sub-Coordinator",
      "email": "music_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sankhanil-chakraborty-9377a032a/",
      "imageUrl": "/SubCords/Aria/Sankhanil.jpg"
    },
    {
      "id": 6,
      "name": "Shorya Pratap Singh",
      "position": "Sub-Coordinator",
      "email": "music_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shorya-pratap-singh-7aa29b320?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Aria/SHORYA.jpg"
    },
    {
      "id": 7,
      "name": "Abhinav Datta",
      "position": "Sub-Coordinator",
      "email": "music_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/abhinav-datta-54795131a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Aria/AbhinavDatta.jpg"
    },
    {
      "id": 8,
      "name": "Joven Sony",
      "position": "Sub-Coordinator",
      "email": "music_club@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/joven-sony-aa0862224?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Aria/Joven.jpg"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/musicclubiitpatna/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/aria_iitp/"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/@musicclubiitpatna"
    }
  ]
};

export default function AriaPage() {
  return <ClubPage data={data} theme={clubThemes.aria} />;
}
