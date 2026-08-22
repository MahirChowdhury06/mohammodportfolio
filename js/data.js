/* ============================================================
   PORTFOLIO DATA
   This file is the single source of truth for the site content.
   Edit it directly, OR use admin.html to edit visually and
   export a new copy of this file to replace this one.
   ============================================================ */

const PORTFOLIO_DATA = {
  meta: {
    siteTitle: "Mohammod Hossain Chowdhury — Portfolio",
  },

  profile: {
    name: "Mohammod Hossain Chowdhury",
    title: "IT & Banking Systems Professional",
    subtitle: "Assistant Officer, Data Processing & IT System Management — IFIC Bank PLC",
    location: "Mymensingh, Bangladesh",
    availability: "Open to Mid-Level roles in Bangladesh & abroad",
    email: "mahirchowdhury06@gmail.com",
    phones: ["01975898272"],
    photo: "https://media.licdn.com/dms/image/v2/D5603AQG8dI5HO9g8cg/profile-displayphoto-shrink_400_400/B56ZTwXDsRGsAs-/0/1739199365164?e=1788998400&v=beta&t=76KIE9uH3_ewPyCvYv0X9S7ZiAy9ODKu5d8S6pS_KrE",
    resumeUrl: "",
  },

  socials: [
    { label: "GitHub", url: "https://github.com/MahirChowdhury06" },
    { label: "Facebook", url: "https://www.facebook.com/mahinchowdhury06?mibextid=ZbWKwL" },
    { label: "YouTube", url: "https://youtube.com/@mahirchowdhury6846?si=ssjzdeccLiLsDx0v" },
  ],

  about: {
    objective:
      "I combine hands-on banking operations experience with IT support and systems work to help drive digital transformation in financial services — building more secure, efficient, and reliable banking technology.",
    summary:
      "I currently work as an Assistant Officer in Data Processing & IT System Management at IFIC Bank PLC, where I support IT projects, resolve technical issues, and contribute to digital banking initiatives. Before this, I worked as a Transaction Service Officer, managing account operations, cash handling, fund transfers, cheque services, and regulatory compliance. That dual background lets me bridge the gap between banking operations and the technology that runs them.",
  },

  skills: [
    {
      category: "IT & Systems",
      items: [
        "IT Support & Application Support",
        "NAS Server Management",
        "IT Security Compliance",
        "Desktop & System Troubleshooting",
        "System Monitoring",
        "IT Project Support",
        "HTML5 & CSS3",
      ],
    },
    {
      category: "Banking & Compliance",
      items: [
        "Core Banking Systems",
        "KYC / AML Compliance",
        "Fund Transfers & Remittance (BEFTN, RTGS)",
        "Cash & Vault Operations",
        "General Banking Operations",
        "Digital Banking Services",
      ],
    },
    {
      category: "Professional Skills",
      items: [
        "Customer Service",
        "Communication & Collaboration",
        "Problem Solving",
      ],
    },
  ],

  experience: [
    {
      role: "Assistant Officer — Data Processing & IT System Management",
      company: "IFIC Bank PLC, Head Office",
      location: "IFIC Tower, 61 Purana Paltan, Dhaka",
      start: "Mar 2024",
      end: "Present",
      highlights: [
        "Provide desktop and application support across departments, resolving issues in banking applications and daily IT operations.",
"Manage the bank’s central NAS server to ensure efficient storage management, data accessibility, and availability.",
"Ensure compliance with the bank’s IT security policies, including antivirus updates, access controls, and data protection.",
"Ensure ICT security compliance and monitor system performance as part of routine IT maintenance.",
"Install, configure, and update software and hardware per user and organizational requirements.",
"Support IT projects and system implementations and assist in maintaining core banking functionality.",
"Manage user access rights and authorization within core banking systems.",
      ],
    },
    {
      role: "Transaction Service Officer (TSO)",
      company: "IFIC Bank PLC, Bakshiganj Branch",
      location: "Bakshiganj, Jamalpur, Mymensingh",
      start: "Jun 2024",
      end: "Mar 2025",
      highlights: [
        "Handled general banking operations — account opening, maintenance, and branch-level customer service.",
        "Managed cash transactions, vault operations, and cheque processing with a strong focus on accuracy.",
        "Processed fund transfers and remittances, including BEFTN and RTGS digital banking services.",
        "Maintained KYC/AML compliance with proper documentation and reporting.",
        "Operated core banking systems to process transactions and maintain accurate customer records.",
      ],
    },
  ],

  education: [
    {
      degree: "Bachelor of Engineering (BEngg), Computer Science & Engineering",
      institute: "North South University",
      result: "3.37 / 4.00",
      year: "2023",
    },
    {
      degree: "HSC, Science",
      institute: "Ananda Mohan Govt. College",
      result: "4.83 / 5.00",
      year: "2018",
    },
    {
      degree: "SSC, Science",
      institute: "Govt. Laboratory High School, Mymensingh",
      result: "5.00 / 5.00",
      year: "2016",
    },
  ],

  training: [
    { title: "Core Banking System Training", institute: "IFIC Bank PLC", year: "2025" },
    { title: "Basics of Banking", institute: "IFIC Bank PLC", year: "2024" },
    { title: "Technology Awareness", institute: "IFIC Bank PLC", year: "2024" },
    { title: "Operation of AML Solution", institute: "IFIC Bank PLC", year: "2024" },
    { title: "Online Tax Return Submission", institute: "IFIC Bank PLC", year: "2024" },
  ],

  projects: [
    {
      title: "E-Tender Management System",
      description:
        "A platform built to bring efficiency and transparency to the traditional tendering process, transforming how tenders are managed from submission to award.",
      tags: ["Web", "Systems Design"],
      url: "https://github.com/MahirChowdhury06/E-tendermanagement.git",
      image: "",
    },
    {
      title: "Optimizing Machine Learning Models for House Price Prediction in Dhaka City",
      description:
        "A research project systematically evaluating six regression models to predict house prices in Dhaka City, comparing accuracy and performance across approaches.",
      tags: ["Machine Learning", "Research", "Publication"],
      url: "",
      image: "",
    },
  ],

  languages: [
    { name: "Bangla", level: "Native / Fluent" },
    { name: "English", level: "Fluent" },
    { name: "Hindi", level: "Conversational" },
  ],

  interests: ["Sports", "Travelling", "Photo & Video Editing"],
};

/* Export for admin.js to consume in both browser contexts */
if (typeof module !== "undefined") {
  module.exports = PORTFOLIO_DATA;
}
