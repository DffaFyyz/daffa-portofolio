import codeavourCertificate from "../assets/experiences/codeavour-certif.webp";
import codeavourThumbnail from "../assets/experiences/codeavour-certif-thumbnail.webp";
import himtiPhoto from "../assets/experiences/himti2.jpeg";

export type ExperienceImage = {
   thumbnailSrc?: string;
   src?: string;
   alt: string;
   label: string;
   fit?: "cover" | "contain";
};

export type Experience = {
   category: string;
   period: string;
   role: string;
   organization: string;
   location: string;
   description: string;
   highlights: string[];
   tags: string[];
   images: ExperienceImage[];
};

export const experiences: Experience[] = [
   {
       period: "May 2026",
       category: "Volunteer",
      role: "Volunteer",
      organization: "Codeavour 7.0 International",
      location: "BINUS University Alam Sutera, Indonesia",
      description:
         "I joined the Tracks Competition Support Division as floor PIC for Track 1, one of three competition tracks. I coordinated with volunteers and organizers to guide participants and guests.",
      highlights: [
         "Managed Track 1 competition flow as a floor PIC during the event.",
         "Coordinated with participants, volunteers, and organizers across competition activities.",
         "Supported a multi-track competition format with three tracks running during the event.",
      ],
      tags: ["Track 1 PIC", "Competition Support", "Event Ops"],
      images: [
         {
              src: codeavourCertificate,
             thumbnailSrc: codeavourThumbnail,
            label: "Certificate",
            alt: "Codeavour 7.0 International certificate of recognition for Daffa Fayyaz Erzeltra",
            fit: "contain",
         },
         {
            label: "Event Operations",
            alt: "Placeholder for Codeavour event operations",
         },
         {
            label: "Young Learners",
            alt: "Placeholder for Codeavour participant activity",
         },
      ],
   },
   {
       period: "Mar 2025 - Feb 2026",
       category: "Organization",
      role: "Web Development Manager",
      organization: "HIMTI BINUS University",
      location: "Hybrid",
      description:
         "Set up CI/CD for all existing HIMTI services and every new service and website we launched. I also coordinated Website Division activists and built internal tools for the team.",
      highlights: [
         "Built CI/CD coverage for existing services and newly created websites.",
         "Handled and supported HIMTI BINUS Website Division activists.",
         "Built internal tools such as a URL shortener, registration form maker, and email blaster.",
      ],
      tags: ["CI/CD", "Web Division", "Internal Tools", "Leadership"],
      images: [
         {
            src: himtiPhoto,
            label: "HIMTI 2026/2027 Board",
            alt: "HIMTI BINUS University 2026/2027 board activity",
         },
         {
            label: "Activists",
            alt: "Placeholder for HIMTI Website Division activists",
         },
         {
            label: "Events",
            alt: "Placeholder for HIMTI event activity",
         },
         {
            label: "CI/CD",
            alt: "Placeholder for HIMTI web service deployment work",
         },
      ],
   },
   {
       period: "Jan 2024 - Mar 2025",
       category: "Contract",
      role: "Back End Developer",
      organization: "PT Satrio Gemilang Perkasa",
      location: "Hybrid",
      description:
         "Built REST APIs with Express.js and PostgreSQL for a loan origination system. My work covered loan processing and secure handling of financial data.",
      highlights: [
         "Architected and implemented RESTful APIs with Express.js and PostgreSQL.",
         "Designed backend flows for loan processing and user requests.",
         "Focused on reliability, data integrity, and maintainable service structure.",
      ],
      tags: ["Express.js", "PostgreSQL", "REST API"],
      images: [
         {
            label: "Loan System",
            alt: "Placeholder for Loan Origination System backend work",
         },
         {
            label: "API Layer",
            alt: "Placeholder for backend API development",
         },
      ],
   },
   {
       period: "Aug 2023 - Oct 2023",
       category: "Internship",
      role: "Web Developer Intern",
      organization: "PT PLN (Persero)",
      location: "PLN ULTG Tangerang Selatan · On-site",
      description:
         "Built a visitor management system to track facility access. I also developed and deployed a company profile website with Laravel.",
      highlights: [
         "Built a visitor management system for facility access tracking.",
         "Developed and deployed a Laravel-based company profile website.",
         "Worked on internal process digitization for PLN ULTG Tangerang Selatan.",
      ],
      tags: ["Laravel", "Company Profile Website", "Visitor System"],
      images: [
         {
            label: "PLN ULTG",
            alt: "Placeholder for PLN internship activity",
         },
         {
            label: "Visitor System",
            alt: "Placeholder for visitor management system work",
         },
      ],
   },
];
