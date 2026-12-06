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
    "/ClubPages/Aria/Aria_1.jpg",
    "/ClubPages/Aria/Aria_2.jpg",
    "/ClubPages/Aria/Aria_3.jpg",
    "/ClubPages/Aria/Aria_4.jpg",
    "/ClubPages/Aria/Aria_5.jpg",
    "/ClubPages/Aria/Aria_6.jpg",
    "/ClubPages/Aria/Aria_7.jpg",
    "/ClubPages/Aria/Aria_8.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Dhairya Garg",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Aria/Dhairya_Garg.jpg",
      "email": "dhairya_2401cb35@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/dhairya-garg-32656024b?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 2,
      "name": "Sankhanil Chakraborty",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Aria/Sankhanil_Chakraborty.jpg",
      "email": "sankhanil_2401ai30@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sankhanil-chakraborty-9377a032a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 3,
      "name": "Shorya Pratap Singh",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Aria/Shorya_Pratap_Singh.jpg",
      "email": "shorya_2501cb64@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shorya-pratap-singh-7b7b3b384/"
    },
    {
      "id": 4,
      "name": "Anvesh Shekhar",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Aria/Anvesh_Shekhar.jpg",
      "email": "anvesh_2501ec06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/anvesh-shekhar?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 5,
      "name": "Chaitanya Savarn",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Aria/Chaitanya_Savarn.png",
      "email": "chaitanya_2501ec11@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/chaitanya-savarn-189669411/"
    },
    {
      "id": 6,
      "name": "Manasi S",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Aria/Manasi_S.jpg",
      "email": "Manasi_2501me66@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/manasi-shivakumar-493435304?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Nilesh Mazumdar",
      "position": "Sub-Coordinator",
      "email": "nilesh_2501ct32@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/nilesh-mazumdar-20484236a/"
    },
    {
      "id": 8,
      "name": "Shiven Dutt Mishra",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Aria/Shiven_Dutt_Mishra.jpg",
      "email": "shiven_2501cs89@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shiven-dutt-mishra-6613811b4?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 9,
      "name": "Snehardra Das",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Aria/Snehardra_Das.jpg",
      "email": "snehardra_2501ph14@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/snehardra-das-9a3b61244?utm_source=share_via&utm_content=profile&utm_medium=member_android"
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
