import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "HexaChrome",
  "kicker": "The Puzzle & Strategy Club",
  "tagline": "Aims to provide a platform for students to learn and improve in solving puzzles such as Rubik's Cube, Cryptograms, Crosswords, Scrabble.",
  "logo": "/ClubLogo/Hexachrome.jpg",
  "aboutTitle": "Minds That Love a Challenge",
  "about": [
    "The HexaChrome Club aims to provide a platform for students to learn and improve in solving puzzles such as Rubik's Cube, Cryptograms, Crosswords, Scrabble. It fosters a problem-solving mindset and builds a community of puzzle enthusiasts driven by logic, creativity, and speed."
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
  "images": [],
  "members": [
    {
      "id": 1,
      "name": "K. Anantha Akash",
      "position": "Coordinator",
      "email": "kota_2401ph23@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/akash-kota-a3538a323?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 2,
      "name": "Lavanya Bhadani",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/HexaChrome/Lavanya_Bhadani.jpg",
      "email": "lavanya_2401ai31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/lavanya-bhadani-1834b1313/"
    },
    {
      "id": 3,
      "name": "Vaibhav Dalmia",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/HexaChrome/Vaibhav_Dalmia.jpg",
      "email": "vaibhav_2402cs06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/vaibhav-dalmia-2b1b84325/"
    },
    {
      "id": 4,
      "name": "Pachava Shalini",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HexaChrome/Pachava_Shalini.jpg",
      "email": "pachava_2501mm24@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shalini-pachava-495ba0375"
    },
    {
      "id": 5,
      "name": "Thanmayi Potanapalli",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HexaChrome/Thanmayi_Potanapalli.jpg",
      "email": "potanapalli_2503me08@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/thanmayi-potanapalli-b61005397?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 6,
      "name": "Shivani Parmar",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HexaChrome/Shivani_Parmar.jpg",
      "email": "shivani_2501CE50@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shivani-parmar-809ba237a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Patel Arya Prakashbhai",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HexaChrome/Patel_arya_prakashbhai.jpg",
      "email": "patel_2503me14@iitp.ac.in"
    },
    {
      "id": 8,
      "name": "Aritro Ghosh",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HexaChrome/ARITRO_GHOSH.jpg"
    },
    {
      "id": 9,
      "name": "Guda Manaswini",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/HexaChrome/Guda_Manaswini.png",
      "email": "guda_2501ct09@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/manaswini-reddy-guda-5b85a93b2?utm_source=share_via&utm_content=profile&utm_medium=member_android"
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
