

import AnshulPersonnel from "./assets/ANSHUL.jpg";
import AsifPic from "./assets/aasif.jpg";
import AbhishekPersonnel from "./assets/ABHISHEK.jpg";
import AmitPersonnel from "./assets/AMIT.jpg";
import AmanPic from "./assets/Aman.jpeg";
import PrafullPic from "./assets/PRAFULL.jpg";
import NiharikaDeshmukh from "./assets/Niharika-Deshmukh.jpg";
import BhuvneshPic from "./assets/Bhuvnesh.jpg";
import ShaliniLashkari from "./assets/ShaliniLashkari.jpg";
import PriyalPic from "./assets/priyalMakwana.jpeg";

import VinayPersonnel from "./assets/VinayD.jpg";
import JyotsnaPersonnel from "./assets/JyotsnaD.jpg";
import GopalPersonnel from "./assets/Gopal.jpg";
import KaynatPersonnel from "./assets/KAYNAT.jpg";
import MohsinPic from "./assets/Mohsin.jpg";
import DivyaDPic from "./assets/DivyaD.jpg";
import ImranPic from "./assets/Imran.jpg";
import SakshiPandit from "./assets/Sakshi-Pandit.JPG";
import YuktiChangalPic from "./assets/YuktiChangal.jpg";
import AtulPaliwal from "./assets/AtulPaliwal.jpg";
import SanjanaVarun from "./assets/SanjanaVarun.PNG";
import PriyanshPic from "./assets/priyansh.JPG";

import ShubhamJain from "./assets/Shubham-Jain.jpg";
import RajendraPersonnel from "./assets/RAJENDRA.jpg";
import KrishnapalPersonnel from "./assets/KRISHNAPAL.jpg";

import PoojalPersonnel from "./assets/POOJAL.jpg";
import VinodPersonnel from "./assets/VINOD.jpg";
import SwetaDeshmukh from "./assets/Sweta-Deshmukh.jpg";
import GautamPic from "./assets/Gautam.jpg";
import ApoorvaPic from "./assets/apporvaBatra.jpg";
import DevendraYadavPic from "./assets/DevendraYadav.jpg";
import ShailendraPic from "./assets/Shailendra.jpg";
import NikleshV from "./assets/NikleshV.jpg";
import AyushS from "./assets/Ayush_Sharma.jpg";
import AnshulKhandelwal from "./assets/AnshulKhandelwal.jpg";
import AmitMaskarePic from "./assets/Amit_Maskare.JPG";
import DikshaPic from "./assets/diksha_photo.jpg";
import MayankPic from "./assets/Mayank.png";
import SandeepMalviya from "./assets/SandeepMalviya.jpg";

export const Vinay = {
  id: 1,
  person: {
    id: 1,
    avatar: VinayPersonnel,
    department: "",
    name: "Vinay Deshmukh",
    title: "CEO",
    totalReports: 4,
  },
  hasChild: true,
  hasParent: false,
  children: [],
};

export const VinaysTeam = [
  {
    id: 11,
    person: {
      id: 11,
      avatar: JyotsnaPersonnel,
      department: "",
      name: "Jyotsna Deshmukh",
      title: "CFO",
      totalReports: 5,
    },
    hasChild: true,
    hasParent: true,
    // children: [],
  },
  {
    id: 138,
    person: {
      id: 138,
      avatar: AsifPic,
      department: "",
      name: "Asif Qureshi",
      title: "CTO",
      totalReports: 6,
    },
    hasChild: true,
    hasParent: true,
    children: [
      {
        id: 121,
        person: {
          id: 121,
          avatar: AmitMaskarePic,
          department: "",
          name: "Amit Maskare",
          title: "Sr. Lead Full Stack Developer",
          totalReports: 1,
        },
        hasChild: true,
        hasParent: true,
        children: [{
          id: 1232411,
          person: {
            id: 1232411,
            avatar: PriyalPic,
            department: "",
            name: "Priyal Makwana",
            title: "Full Stack Developer",
            totalReports: 0,
          },
          hasChild: false,
          hasParent: true,
          // children: [],
        }],
      },
      {
        id: 12311,
        person: {
          id: 12311,
          avatar: AmanPic,
          department: "",
          name: "Aman Kanojia",
          title: "Sr. Full Stack Developer",
          totalReports: 0,
        },
        hasChild: false,
        hasParent: true,
        // children: [],
      },
      {
        id: 12312,
        person: {
          id: 12312,
          avatar: ShailendraPic,
          department: "",
          name: "Shailendra Kewat",
          title: "Sr. Front End Developer",
          totalReports: 0,
        },
        hasChild: false,
        hasParent: true,
        // children: [],
      },
      {
        id: 1212,
        person: {
          id: 1212,
          avatar: ImranPic,
          department: "",
          name: "Imran Khan",
          title: "Sr. Web Designer",
          totalReports: 0,
        },
        hasChild: false,
        hasParent: true,
        children: [],
      },
      {
        id: 12313,
        person: {
          id: 12313,
          avatar: RajendraPersonnel,
          department: "",
          name: "Rajendra Patel",
          title: "System Admin",
          totalReports: 0,
        },
        hasChild: true,
        hasParent: true,
        // children: [],
      },
      {
        id: 12314,
        person: {
          id: 12314,
          avatar: AyushS,
          department: "",
          name: "Ayush Sharma",
          title: "DevOps Engineer",
          totalReports: 0,
        },
        hasChild: false,
        hasParent: true,
        // children: [],
      },
    ],
  },
  {
    id: 131,
    person: {
      id: 131,
      avatar: AmitPersonnel,
      department: "",
      name: "Amit Bokde",
      title: "Solutions Architect",
      totalReports: 3,
    },
    hasChild: true,
    hasParent: true,
    children: [{
      id: 1312,
      person: {
        id: 1312,
        avatar: KrishnapalPersonnel,
        department: "",
        name: "Krishnapal Dhakad",
        title: "Tech lead",
        totalReports: 2,
      },
      hasChild: false,
      hasParent: true,
      children: [
        {
          id: 13212,
          person: {
            id: 13212,
            avatar: ShubhamJain,
            department: "",
            name: "Shubham Jain",
            title: "Sr. Backend Developer",
            totalReports: 0,
          },
          hasChild: false,
          hasParent: true,
          // children: [],
        },
        {
          id: 132121,
          person: {
            id: 132121,
            avatar: PrafullPic,
            department: "",
            name: "Prafull Patidar",
            title: "Sr. Backend Developer",
            totalReports: 0,
          },
          hasChild: false,
          hasParent: true,
          // children: [],
        },
      ],
    },
    {
      id: 1321,
      person: {
        id: 1321,
        avatar: PoojalPersonnel,
        department: "",
        name: "Poojal Joshi",
        title: "Sr. Quality Analyst",
        totalReports: 1,
      },
      hasChild: false,
      hasParent: true,
      children: [
        {
          id: 13214,
          person: {
            id: 13214,
            avatar: SwetaDeshmukh,
            department: "",
            name: "Sweta Deshmukh",
            title: "QA Engineer",
            totalReports: 0,
          },
          hasChild: false,
          hasParent: true,
          // children: [],
        },
      ],
    },
    {
      id: 1322,
      person: {
        id: 1322,
        avatar: VinodPersonnel,
        department: "",
        name: "Vinod Noneria",
        title: "Sr. Quality Analyst",
        totalReports: 0,
      },
      hasChild: false,
      hasParent: true,
      // children: [],
    }],
  },
  {
    id: 14,
    person: {
      id: 14,
      avatar: NiharikaDeshmukh,
      department: "",
      name: "Niharika Deshmukh",
      title: "Creative Head - devolve",
      totalReports: 3,
    },
    hasChild: true,
    hasParent: true,
    // children: [],
  },
];

export const JyotsnasTeam = [
  {
    id: 111,
    person: {
      id: 111,
      avatar: GopalPersonnel,
      department: "",
      name: "Gopal Khandelwal",
      title: "Head of Accounts",
      totalReports: 0,
    },
    hasChild: false,
    hasParent: true,
    // children: [],
  },
  {
    id: 112,
    person: {
      id: 112,
      avatar: KaynatPersonnel,
      department: "",
      name: "Kaynat Nasir",
      title: "Head of Digital Marketing",
      totalReports: 1,
    },
    hasChild: true,
    hasParent: true,
  },
  {
    id: 113,
    person: {
      id: 113,
      avatar: GautamPic,
      department: "",
      name: "Gautam Tungare",
      title: "Head of Human Resources",
      totalReports: 0,
    },
    hasChild: false,
    hasParent: true,
  },
  {
    id: 134,
    person: {
      id: 134,
      avatar: AbhishekPersonnel,
      department: "",
      name: "Abhishek Shukla",
      title: "Sr. Project Manager",
      totalReports: 3,
    },
    hasChild: true,
    hasParent: true,
    children: [ {
      id: 1342,
      person: {
        id: 1342,
        avatar: MohsinPic,
        department: "",
        name: "Mohsin Abbasi",
        title: "Design Lead",
        totalReports: 1,
      },
      hasChild: false,
      hasParent: true,
      children: [
        {
          id: 13421,
          person: {
            id: 13421,
            avatar: DikshaPic,
            department: "",
            name: "Diksha Makode",
            title: "Wordpress Designer",
            totalReports: 0,
          },
          hasChild: false,
          hasParent: true,
          // children: [],
        },
      ],
    },
    {
      id: 13441,
      person: {
        id: 13441,
        avatar: DivyaDPic,
        department: "",
        name: "Divya Doshi",
        title: "Sr. Web Developer",
        totalReports: 0,
      },
      hasChild: false,
      hasParent: true,
      children: [],
    },
    {
      id: 1317,
      person: {
        id: 1317,
        avatar: AnshulPersonnel,
        department: "",
        name: "Anshul Bhawsar",
        title: "Sr. PHP Developer",
        totalReports: 0,
      },
      hasChild: false,
      hasParent: true,
      // children: [],
    },
  ],
  },
  {
    id: 137,
    person: {
      id: 137,
      avatar: AnshulKhandelwal,
      department: "",
      name: "Anshul Khandelwal",
      title: "Head of Sales",
      totalReports: 0,
    },
    hasChild: true,
    hasParent: true,
    // children: [],
  },
];

export const NiharikaTeam = [
  {
    id: 141,
    person: {
      id: 141,
      avatar: SakshiPandit,
      department: "",
      name: "Sakshi Pandit",
      title: "Graphic Designer",
      totalReports: 0,
    },
    hasChild: false,
    hasParent: true,
    // children: [],
  },
  {
    id: 143,
    person: {
      id: 143,
      avatar: ApoorvaPic,
      department: "",
      name: "Apoorva Batra",
      title: "Business Analyst cum Project Co-Ordinator",
      totalReports: 1,
    },
    hasChild: false,
    hasParent: true,
    children: [
      {
        id: 1421,
        person: {
          id: 1421,
          avatar: YuktiChangalPic,
          department: "",
          name: "Yukti Changal",
          title: "BA Trainee",
          totalReports: 0,
        },
        hasChild: false,
        hasParent: true,
        // children: [],
      },
    ],
  },
  {
    id: 142,
    person: {
      id: 142,
      avatar: PriyanshPic,
      department: "",
      name: "Priyansh Vishwas",
      title: "Graphics & UI//UX Designer",
      totalReports: 0,
    },
    hasChild: false,
    hasParent: true,
    // children: [],
  },
];


export const KaynatsTeam = [
  {
    id: 11273,
    person: {
      id: 11273,
      avatar: SandeepMalviya,
      department: "",
      name: "Sandeep Malviya",
      title: "Team Lead SEO",
      totalReports: 3,
    },
    hasChild: false,
    hasParent: true,
    children: [
      {
        id: 11241,
        person: {
          id: 11241,
          avatar: AtulPaliwal,
          department: "",
          name: "Atul Paliwal",
          title: "SEO Strategist",
          totalReports: 2,
        },
        hasChild: false,
        hasParent: true,
        children: [
          {
            id: 11244,
            person: {
              id: 11244,
              avatar: NikleshV,
              department: "",
              name: "Niklesh Verma",
              title: "Sr. SEO Executive",
              totalReports: 0,
            },
            hasChild: false,
            hasParent: true,
            children: [],
          },
          {
        id: 112712,
        person: {
          id: 112712,
          avatar: DevendraYadavPic,
          department: "",
          name: "Devendra Yadav",
          title: "Sr. SEO Executive",
          totalReports: 2,
        },
        hasChild: false,
        hasParent: true,
        children: [
          {
            id: 1127121,
            person: {
              id: 1127121,
              avatar: MayankPic,
              department: "",
              name: "Mayank Kachava",
              title: "SEO Trainee",
              totalReports: 0,
            },
            hasChild: false,
            hasParent: true,
            children: [],
          },
          {
            id: 11242,
            person: {
              id: 11242,
              avatar: SanjanaVarun,
              department: "",
              name: "Sanjana Varun",
              title: "SEO Trainee",
              totalReports: 0,
            },
            hasChild: false,
            hasParent: true,
            // children: [],
          },
        ],
      }
        ],
      },
      {
        id: 11245,
        person: {
          id: 11245,
          avatar: ShaliniLashkari,
          department: "",
          name: "Shalini Lashkari",
          title: "Sr. Content Writer",
          totalReports: 0,
        },
        hasChild: false,
        hasParent: true,
        children: [],
      },
      {
        id: 112713,
        person: {
          id: 112713,
          avatar: BhuvneshPic,
          department: "",
          name: "Bhuvnesh Mali",
          title: "SEO Specialist",
          totalReports: 0,
        },
        hasChild: false,
        hasParent: true,
        children: [],
      },
    ],
  }
];

export const AnkitsTeam = [
  
];

export const VibhorsTeam = [
  
  
];