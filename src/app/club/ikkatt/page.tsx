import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Ikkatt",
  "kicker": "The Fashion Club",
  "tagline": "Style isn't just worn—it's designed. Ikkatt gives you the ramp and the sketchpad. From fashion shows to DIY workshops, this club turns creativity into couture.",
  "logo": "/ClubLogo/ikkatt.png",
  "aboutTitle": "Style, Designed",
  "about": [
    "Style isn't just worn—it's designed. Ikkatt gives you the ramp and the sketchpad. From fashion shows to DIY workshops, this club turns creativity into couture. It celebrates self-expression through design, empowering students to wear their imagination with pride."
  ],
  "doTitle": "Ramp, Sketchpad & Beyond",
  "doItems": [
    "Conduct fashion and makeup workshop",
    "Rampwalks",
    "Upcycling and thrifting clothes",
    "Online / Offline photoshoot and modelling workshop",
    "Performances at college fests"
  ],
  "eventsTitle": "Shows That Stole the Spotlight",
  "events": [
    "Mr and Ms Freshers",
    "Reverb Fashion",
    "Inter-College fashion events",
    "StyleSpill",
    "Verve"
  ],
  "images": [
    "/ClubPages/Ikkatt/ikkat1.jpg",
    "/ClubPages/Ikkatt/ikkat2.jpg",
    "/ClubPages/Ikkatt/ikkat3.jpg",
    "/ClubPages/Ikkatt/ikkat4.jpg",
    "/ClubPages/Ikkatt/ikkat5.jpg",
    "/ClubPages/Ikkatt/ikkat6.jpg",
    "/ClubPages/Ikkatt/ikkat9.jpg",
    "/ClubPages/Ikkatt/ikkat8.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Meghna Kumari",
      "position": "Coordinator",
      "email": "meghna_2301ce18@iitp.ac.in",
      "linkedinUrl": "http://linkedin.com/in/meghna-kumari-00a431298",
      "imageUrl": "/Coordinators/Ikkat/Meghna.jpeg"
    },
    {
      "id": 2,
      "name": "Sanskar",
      "position": "Coordinator",
      "email": "sanskar_2301mm31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sanskar-sahu-58a81b289/",
      "imageUrl": "/Coordinators/Ikkat/sanskar.jpg"
    },
    {
      "id": 3,
      "name": "Amaan Ali",
      "position": "Coordinator",
      "email": "amaan_2302gt06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/amaan-ali-94830b291/",
      "imageUrl": "/Coordinators/Ikkat/Amaan.jpeg"
    },
    {
      "id": 4,
      "name": "Mohima Baidya",
      "position": "Sub-Coordinator",
      "email": "culturalaffairs@iitp.ac.in",
      "linkedinUrl": "http://www.linkedin.com/in/mohima-baidya/",
      "imageUrl": "/SubCords/Ikkat/Mohima.jpg"
    },
    {
      "id": 5,
      "name": "Aanushka Saha",
      "position": "Sub-Coordinator",
      "email": "culturalaffairs@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aanushka-saha-a2b78a322/",
      "imageUrl": "/SubCords/Ikkat/aanushka.jpg"
    },
    {
      "id": 6,
      "name": "Aditi Lohiya",
      "position": "Sub-Coordinator",
      "email": "culturalaffairs@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aditi-lohiya-395532321/",
      "imageUrl": "/SubCords/Ikkat/Aditi_ikkat.jpg"
    },
    {
      "id": 7,
      "name": "Prince",
      "position": "Sub-Coordinator",
      "email": "culturalaffairs@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/prince-narayan-173b0a36a/",
      "imageUrl": "/SubCords/Ikkat/prince.jpg"
    },
    {
      "id": 8,
      "name": "Ankit Basu",
      "position": "Sub-Coordinator",
      "email": "culturalaffairs@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ankit-basu-32295931a/",
      "imageUrl": "/SubCords/Ikkat/AnkitBasu.jpg"
    },
    {
      "id": 9,
      "name": "Tanishq Sangwan",
      "position": "Sub-Coordinator",
      "email": "culturalaffairs@iitp.ac.in",
      "linkedinUrl": "www.linkedin.com/in/tanishq-sangwan/",
      "imageUrl": "/SubCords/Ikkat/Tanishq.jpg"
    }
  ],
  "socials": [
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/ikkatt_iitp/"
    }
  ]
};

export default function IkkattPage() {
  return <ClubPage data={data} theme={clubThemes.ikkatt} />;
}
