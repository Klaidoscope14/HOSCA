import ClubPage, { type ClubData } from "@/components/club/ClubPage";
import { clubThemes } from "../clubThemes";

const data: ClubData = {
  "name": "Quiz Club",
  "kicker": "The Quizzing Club",
  "tagline": "One doesn't need to mug up random nerdy facts to attend quizzes, all one needs is a keen eye for the things that surround us.",
  "logo": "/ClubLogo/quiz.jpg",
  "aboutTitle": "Curiosity, Unleashed",
  "about": [
    "The Quiz Club, IIT Patna believes that the most important thing is having fun (and ofc quizzing xd). One doesn't need to mug up random nerdy facts to attend quizzes, all one needs is a keen eye for the things that surround us. The club turns everyday knowledge into thrilling quiz battles and brainy banter."
  ],
  "doTitle": "How We Play the Game",
  "doItems": [
    "Debunk myths about quizzing",
    "Regular weekly sets",
    "Traditional and Buzzer Quizzes",
    "General Quizzes with topics of India and Sports",
    "Quizzes on diverse topics including MELA, TLC, and SBT"
  ],
  "eventsTitle": "Buzzers We've Rung",
  "events": [
    "Parakh",
    "QC101",
    "Celest-ion",
    "Knockout",
    "Reverb Quizzes(TLC and Bihtawood)"
  ],
  "images": [
    "/ClubPages/QC/QC_2.jpg",
    "/ClubPages/QC/QC_3.jpg",
    "/ClubPages/QC/QC_4.jpg",
    "/ClubPages/QC/QC_5.jpg",
    "/ClubPages/QC/QC_6.jpg",
    "/ClubPages/QC/QC_7.jpg",
    "/ClubPages/QC/QC_8.jpg",
    "/ClubPages/QC/QC_9.jpg",
    "/ClubPages/QC/QC_10.jpg"
  ],
  "members": [
    {
      "id": 1,
      "name": "Joven Sony",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Quiz_Club/Joven_Sony.jpg",
      "email": "joven_2401cb41@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/joven-sony"
    },
    {
      "id": 2,
      "name": "Sarthak Poddar",
      "position": "Coordinator",
      "imageUrl": "/Coordinators/Quiz_Club/Sarthak_Poddar.jpg",
      "email": "sarthak_2401cs25@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/sarthak-poddar-66038b305/"
    },
    {
      "id": 3,
      "name": "Heet",
      "position": "Coordinator"
    },
    {
      "id": 4,
      "name": "Divya Thakur",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Quiz_Club/Divya_Thakur.jpg",
      "email": "divya_2501mc28@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/divya-thakur-aa7b9a367"
    },
    {
      "id": 5,
      "name": "Pranay Bansal",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Quiz_Club/Pranay_Bansal.jpg",
      "email": "pranay_2501cs46@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/pranay-bansal-086278367?"
    },
    {
      "id": 6,
      "name": "Ansh Sharma",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Quiz_Club/Ansh_Sharma.png",
      "email": "ansh_2501ai11@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/ansh-sharma-435851400/"
    },
    {
      "id": 7,
      "name": "Mahi Garg",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Quiz_Club/Mahi_Garg.jpg",
      "email": "mahi_2501ee06@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/mahi-garg-976511379"
    },
    {
      "id": 8,
      "name": "Poojan Dave",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Quiz_Club/Poojan_Dave.jpeg",
      "email": "poojan_2503ee02@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/poojan-dave-53456540b"
    },
    {
      "id": 9,
      "name": "Bhaskar Gangopadhyay",
      "position": "Sub-Coordinator",
      "imageUrl": "/SubCords/Quiz_Club/Bhaskar_Gangopadhyay.jpg",
      "email": "bhaskar_2501mm40@iitp.ac.in",
      "linkedinUrl": "https://www.linkedin.com/in/bhaskar-gangopadhyay-b70a75428?utm_source=share_via&utm_content=profile&utm_medium=member_android"
    }
  ],
  "socials": [
    {
      "label": "Facebook",
      "url": "https://www.facebook.com/QCIITP/"
    },
    {
      "label": "Instagram",
      "url": "https://www.instagram.com/qc_iitp/"
    },
    {
      "label": "YouTube",
      "url": "https://www.youtube.com/c/QuizClubIITPatna"
    }
  ]
};

export default function QuizPage() {
  return <ClubPage data={data} theme={clubThemes.quiz} />;
}
