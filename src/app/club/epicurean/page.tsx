import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Epicurean",
  "kicker": "The Culinary Club",
  "tagline": "The art of flavor and the joy of togetherness — where team bonding is celebrated.",
  "logo": "/ClubLogo/epicurean.png",
  "aboutTitle": "Stirred With Passion",
  "about": [
    "Where flavors ignite curiosity and passion simmers with every stir. Epicurean isn’t just about food—it’s a journey of taste, technique, and togetherness. From spontaneous dorm recipes to exquisite culinary experiments, we celebrate the joy of creating and sharing."
  ],
  "doTitle": "From Kitchen to Community",
  "doItems": [
    "Learning new recipes and techniques",
    "Bonding over shared meals",
    "Celebrating the Joy of Cooking",
    "Hands-On Cooking workshops",
    "Exploring Culinary and Beverage Arts"
  ],
  "eventsTitle": "Flavours on the Calendar",
  "events": [
    "Culinary Competitions",
    "Mixology Events",
    "Weekly Cooking Sessions",
    "What's in the pot?",
    "Cooking and Beverage Workshops"
  ],
  "images": [
    "/ClubPages/Epicurean/Epicurean_1.jpg",
    "/ClubPages/Epicurean/Epicurean_3.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Devesh Yadav",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Epicurean/Devesh_Yadav.jpg",
      "email": "devesh_2401ec08@iitp.ac.in"
    },
    {
      "id": 2,
      "name": "Shashank Mishra",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Epicurean/Shashank_mishra.png",
      "email": "shashank_2401ec36@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/shashank-mishra-72b495326?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 3,
      "name": "Aditi Yadav",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Epicurean/Aditi_Yadav.jpg",
      "email": "aditi_2501mc30@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aditi-yadav-ba8097381?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 4,
      "name": "Varnika Srivastava",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Epicurean/Varnika_Srivastava.jpg",
      "email": "varnika_2501ce13@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/varnika-srivastava-055280372?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
    },
    {
      "id": 5,
      "name": "Aryan Dev",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Epicurean/Aryan_Dev.jpg",
      "email": "aryan_2501cb26@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/aryan-dev-3a7617273?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 6,
      "name": "Yash Jhamb",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Epicurean/Yash_Jhamb.jpg",
      "email": "2501es06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/yash-jhamb-b01146380?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    },
    {
      "id": 7,
      "name": "Yashvardhan Shaktawat",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Epicurean/Yashvardhan_Shaktawat.jpg",
      "email": "yashvardhan_2501es12@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/yashvardhan-shaktawat?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
    },
    {
      "id": 8,
      "name": "Emin Philip Saji",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Epicurean/Emin_Philip_Saji.jpg",
      "email": "emin_2501cb04@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/emin-philip-saji-ab420a30b"
    }
  ],
  "socials": [
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/culinary_club_iitpatna/"
    }
  ]
};

export default function EpicureanPage() {
  return <ClubPage data={data} theme={clubThemes.epicurean} />;
}
