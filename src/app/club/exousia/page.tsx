import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Exousia",
  "kicker": "The Dance Club",
  "tagline": "The Official Dance Club of IIT Patna - Where rhythm meets passion and movement tells stories.",
  "logo": "/ClubLogo/exousia.jpg",
  "aboutTitle": "Born to Move",
  "about": [
    "Exousia is the official dance club of IIT Patna. Initiated as a platform to promote dance culture in students, it has bloomed into a full-fledged society of dancers skilled in various dance styles ranging from classical to fusion to western actively performing at major college fests."
  ],
  "doTitle": "Every Beat, Every Step",
  "doItems": [
    "Classical dance performances",
    "Western dance competitions",
    "Fusion dance events",
    "Street dance battles",
    "Dance workshops and training"
  ],
  "eventsTitle": "Where the Floor Comes Alive",
  "events": [
    "FlipToe",
    "HeelTurn",
    "Beat It Off",
    "Hookstep",
    "Rhythm"
  ],
  "images": [
    "/ClubPages/Exousia/IMG-20250613-WA0026.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0027.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0029.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0030.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0031.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0032.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0033.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0034.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0035.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0036.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0037.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0038.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0039.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0040.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0041.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0042.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0043.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0044.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0045.jpg",
    "/ClubPages/Exousia/IMG-20250613-WA0046.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Vibhuti Gupta",
      "position": "Coordinator",
      "email": "vibhuti_2301mm18@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vibhuti-gupta-186776262?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/Exousia/Vibhuti.jpg"
    },
    {
      "id": 2,
      "name": "Ghanishth Attrey",
      "position": "Coordinator",
      "email": "ghanishth_2301ce12@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ghanishth-attrey-364930351?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/Coordinators/Exousia/Ghanisth.jpg"
    },
    {
      "id": 3,
      "name": "Antriksha Aman",
      "position": "Sub-Coordinator",
      "email": "danceclub@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/antriksha-aman-320383327?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Exousia/Antariksha.jpg"
    },
    {
      "id": 4,
      "name": "Karan Jarupala",
      "position": "Sub-Coordinator",
      "email": "danceclub@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/karan-jarupulavath-6546212a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Exousia/karan.jpg"
    },
    {
      "id": 5,
      "name": "Gaganasadrush G",
      "position": "Sub-Coordinator",
      "email": "danceclub@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/gaganasadrush-g-1199b9332?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Exousia/Gagan.jpg"
    },
    {
      "id": 6,
      "name": "Vennela Jangiti",
      "position": "Sub-Coordinator",
      "email": "danceclub@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vennela-jangiti-492264352?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/Exousia/Venella.jpg"
    },
    {
      "id": 7,
      "name": "Tanvi Begari",
      "position": "Sub-Coordinator",
      "email": "danceclub@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/tanvi-begari-30ab1036a/",
      "imageUrl": "/SubCords/Exousia/TanviBegari.jpg"
    },
    {
      "id": 8,
      "name": "Chathurya",
      "position": "Sub-Coordinator",
      "email": "danceclub@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/chathurya0311",
      "imageUrl": "/SubCords/Exousia/Chaturya.png"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/DanceClubIITPatna/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/exousia_iitp/"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/@exousia_iitp"
    }
  ]
};

export default function ExousiaPage() {
  return <ClubPage data={data} theme={clubThemes.exousia} />;
}
