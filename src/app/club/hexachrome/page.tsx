import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "HexaChrome",
  "kicker": "The Puzzle & Strategy Club",
  "tagline": "Aims to provide a platform for students to learn and improve in solving puzzles such as Rubik's Cube, Cryptograms, Crosswords, Scrabble.",
  "logo": "/ClubLogo/Hexachrome.jpg",
  "aboutTitle": "Minds That Love a Challenge",
  "about": [
    "The Hexachrome Club aims to provide a platform for students to learn and improve in solving puzzles such as Rubik's Cube, Cryptograms, Crosswords, Scrabble. It fosters a problem-solving mindset and builds a community of puzzle enthusiasts driven by logic, creativity, and speed."
  ],
  "doTitle": "Twist, Solve, Repeat",
  "doItems": [
    "Sudo-Clash",
    "Playing Games",
    "Cryptogram learning workshops",
    "Sudoku Solving sessions",
    "Rubik's cube learning sessions"
  ],
  "eventsTitle": "Puzzles We've Unleashed",
  "events": [
    "Escape Room",
    "Sudoku Solving",
    "Unscramble",
    "Tambola Night",
    "Cryptogram"
  ],
  "images": [
    "/ClubPages/Hexachrome/IMG-20241028-WA0001.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0002.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0003.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0004.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0005.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0006.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0007.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0008.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0009.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0010.jpg",
    "/ClubPages/Hexachrome/IMG-20241028-WA0011.jpg",
    "/ClubPages/Hexachrome/IMG-20241019-WA0013.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0058.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0060.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0062.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0069.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0071.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0073.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0075.jpg",
    "/ClubPages/Hexachrome/IMG-20241018-WA0077.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Chahat Mahajan",
      "position": "Coordinator",
      "email": "chahat_2301ai49@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/chahat-mahajan-b80767298/",
      "imageUrl": "/Coordinators/HexaChrome/Chahat.jpg"
    },
    {
      "id": 2,
      "name": "Keshav Mahansaria",
      "position": "Coordinator",
      "email": "keshav_2301cs23@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/keshav-mahansaria-66979229a",
      "imageUrl": "/Coordinators/HexaChrome/Keshav.jpg"
    },
    {
      "id": 3,
      "name": "Aryan Patil",
      "position": "Sub-Coordinator",
      "email": "hexachrome@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aryan-patil-58393736a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/HexaChrome/AryanPatil.jpeg"
    },
    {
      "id": 4,
      "name": "Akash Kota",
      "position": "Sub-Coordinator",
      "email": "hexachrome@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/akash-kota-a3538a323?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/HexaChrome/Akash.jpg"
    },
    {
      "id": 5,
      "name": "Hrijoy Sikdar",
      "position": "Sub-Coordinator",
      "email": "hexachrome@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/hrijoy-sikdar-780a28311",
      "imageUrl": "/SubCords/HexaChrome/HrijoySikdar.webp"
    },
    {
      "id": 6,
      "name": "Lavanya Bhadani",
      "position": "Sub-Coordinator",
      "email": "hexachrome@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/lavanya-bhadani-1834b1313?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      "imageUrl": "/SubCords/HexaChrome/lavanya.jpg"
    },
    {
      "id": 7,
      "name": "Vaibhav Dalmia",
      "position": "Sub-Coordinator",
      "email": "",
      "linkedinUrl": "http://www.linkedin.com/in/vaibhav-dalmia-2b1b84325",
      "imageUrl": "/SubCords/HexaChrome/VaibhavDalmia.jpg"
    }
  ],
  "socials": [
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/hexachrome_iitp/"
    }
  ]
};

export default function HexachromePage() {
  return <ClubPage data={data} theme={clubThemes.hexachrome} />;
}
