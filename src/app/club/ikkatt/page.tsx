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
    "Fashion and makeup workshops",
    "Rampwalks",
    "Upcycling and thrifting clothes",
    "Online / offline photoshoot and modelling workshops",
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
    "/ClubPages/Ikkatt/Ikkatt_1.jpg",
    "/ClubPages/Ikkatt/Ikkatt_2.jpg",
    "/ClubPages/Ikkatt/Ikkatt_3.jpg",
    "/ClubPages/Ikkatt/Ikkatt_4.jpg",
    "/ClubPages/Ikkatt/Ikkatt_5.jpg",
    "/ClubPages/Ikkatt/Ikkatt_6.jpg",
    "/ClubPages/Ikkatt/Ikkatt_7.jpg",
    "/ClubPages/Ikkatt/Ikkatt_8.jpg",
    "/ClubPages/Ikkatt/Ikkatt_9.jpg",
    "/ClubPages/Ikkatt/Ikkatt_10.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Aditi Lohiya",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Ikkatt/Aditi_Lohiya.jpg",
      "email": "aditi_2401cb04@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aditi-lohiya"
    },
    {
      "id": 2,
      "name": "Prince",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Ikkatt/Prince.jpg",
      "email": "prince_2401ph24@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/prince-narayan-7618b6278?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 3,
      "name": "Anshika Sharma",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Ikkatt/Anshika_Sharma.jpg",
      "email": "anshika_2501mm04@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/anshika-sharma-b183ab318?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 4,
      "name": "Eklavya Kumar",
      "position": "Sub-Coordinator",
      "email": "eklavya_2502mt10@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/eklavya-kumar-33616441a"
    },
    {
      "id": 5,
      "name": "Oshi Malviya",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Ikkatt/Oshi_Malviya.jpg",
      "email": "oshi_2501cb20@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/oshi-malviya-47226a3a6?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 6,
      "name": "Kartik Vijaywergiya",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Ikkatt/Kartik_Vijaywergiya.jpg",
      "email": "kartik_2501ai31@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/kartikvijaywergiya22?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Sai Subrat Jena",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Ikkatt/Sai_Subrat_Jena.jpg",
      "email": "sai_2501cb38@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sai-subrat-jena-7b160b419?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 8,
      "name": "Ragul Raagav",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Ikkatt/Ragul_Raagav.jpg",
      "email": "s_2503ph02@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ragul-raagav-s-782913369?utm_source=share_via&utm_content=profile&utm_medium=member_android"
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
