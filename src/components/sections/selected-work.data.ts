import type { StaticImageData } from "next/image";
import aibsCourse from "@/assets/selected-work/aibs-german-course.jpg";
import aibsLibrary from "@/assets/selected-work/aibs-library-visit.jpg";
import deutschInstagram from "@/assets/selected-work/deutsch-musik-instagram.webp";
import deutschReel1 from "@/assets/selected-work/deutsch-musik-reel-1.webp";
import deutschReel2 from "@/assets/selected-work/deutsch-musik-reel-2.webp";
import deutschReel3 from "@/assets/selected-work/deutsch-musik-reel-3.webp";
import deutschTiktok from "@/assets/selected-work/deutsch-musik-tiktok.webp";
import growNear from "@/assets/selected-work/grownear.png";
import miraBack from "@/assets/selected-work/mira-back.jpg";
import miraFront from "@/assets/selected-work/mira-front.jpg";
import myTurnPrint from "@/assets/selected-work/myturn-print.webp";
import myTurnPrintTurkish from "@/assets/selected-work/myturn-print-tr.jpg";
import myTurnWeb from "@/assets/selected-work/myturn-web.webp";
import peaceBack from "@/assets/selected-work/peace-ambassadors-back.jpg";
import peaceFront from "@/assets/selected-work/peace-ambassadors-front.jpg";
import planCook from "@/assets/selected-work/plan-and-cook.png";
import type { ProjectCategoryId } from "@/components/ProjectFolder";
import type { FolderCardTone } from "@/components/FolderCard";

export const categories: {
  id: ProjectCategoryId;
  title: string;
  description: string;
  tone: FolderCardTone;
}[] = [
  {
    id: "print",
    title: "Print Design",
    description: "Flyers, editorial layouts and multilingual visual materials.",
    tone: "accent",
  },
  {
    id: "ui-ux",
    title: "UI/UX & Web Design",
    description: "Website design, mobile interfaces and digital experiences.",
    tone: "tint",
  },
  {
    id: "social-media",
    title: "Social Media Design",
    description: "Visual storytelling and social content.",
    tone: "deep",
  },
  {
    id: "ai-content",
    title: "AI & Content Creation",
    description: "AI visuals, music and educational content.",
    tone: "soft",
  },
];

export type ProjectImage = { src: StaticImageData; alt: string };

/** How the decorative cover of a card is composed. */
export type ProjectCover =
  | { type: "flyer"; images: StaticImageData[] }
  | { type: "site"; image: StaticImageData }
  | { type: "phones"; images: StaticImageData[] }
  | { type: "full"; image: StaticImageData }
  | { type: "school" }
  | { type: "portfolio" };

export type Project = {
  id: string;
  name: string;
  categories: ProjectCategoryId[];
  label: string;
  description: string;
  detail: string;
  cover: ProjectCover;
  images: ProjectImage[];
  /** The images are tall phone mockups: shown narrower and without a border. */
  phoneMockups?: boolean;
  links?: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    id: "myturn-print",
    name: "MY TURN",
    categories: ["print"],
    label: "Print Design",
    description:
      "Informational flyer in 10 languages for a social initiative supporting women with migration backgrounds.",
    detail:
      "An informational flyer for the MY TURN initiative, presenting its services and career support for women with migration backgrounds. The flyer was developed in 10 languages, and I was responsible for the complete design.",
    cover: { type: "flyer", images: [myTurnPrint, myTurnPrintTurkish] },
    images: [
      { src: myTurnPrint, alt: "MY TURN informational flyer, German version" },
      { src: myTurnPrintTurkish, alt: "MY TURN informational flyer, Turkish version" },
    ],
  },
  {
    id: "myturn-web",
    name: "MY TURN",
    categories: ["ui-ux"],
    label: "Web Design · WordPress",
    description:
      "A WordPress landing page for a social initiative supporting women with migration backgrounds.",
    detail:
      "Designed and independently developed the WordPress landing page for the MY TURN initiative.",
    cover: { type: "site", image: myTurnWeb },
    images: [{ src: myTurnWeb, alt: "Full-page screenshot of the MY TURN landing page" }],
  },
  {
    id: "deutsch",
    name: "Deutsch & Musik",
    categories: ["social-media", "ai-content"],
    label: "AI & Content Creation · 45.5K combined followers",
    description: "German learning through music, AI visuals and creative storytelling.",
    detail:
      "An educational content project across TikTok and Instagram. 30.1K TikTok followers, 15.4K Instagram followers, and 104K TikTok likes (from the supplied screenshots).",
    cover: { type: "phones", images: [deutschReel1, deutschReel2, deutschReel3] },
    phoneMockups: true,
    images: [
      { src: deutschTiktok, alt: "Screenshot of the Deutsch & Musik TikTok profile" },
      { src: deutschInstagram, alt: "Screenshot of the Deutsch & Musik Instagram profile" },
    ],
    links: [
      { label: "TikTok", href: "https://www.tiktok.com/@yuliyacherepanova_music" },
      { label: "Instagram", href: "https://www.instagram.com/art.aigallery/" },
    ],
  },
  {
    id: "aibs-social",
    name: "Courses & Events",
    categories: ["social-media"],
    label: "Social Media Design",
    description: "Social media announcements for a German course and a library visit.",
    detail:
      "Creation of promotional social media content for educational programs and community events. The designs focus on visual storytelling, clear information hierarchy, brand consistency, and audience engagement, combining creative visuals with effective calls to action.",
    cover: { type: "flyer", images: [aibsLibrary, aibsCourse] },
    images: [
      { src: aibsLibrary, alt: "Announcement of a joint library visit in Erfurt, in German" },
      { src: aibsCourse, alt: "Announcement of a free German course for women, in German" },
    ],
  },
  {
    id: "mira",
    name: "MIRA",
    categories: ["print"],
    label: "Print Design",
    description: "Flyer and visual communication materials.",
    detail: "Print design — front and reverse flyer.",
    cover: { type: "flyer", images: [miraFront, miraBack] },
    images: [
      { src: miraFront, alt: "MIRA flyer, front side" },
      { src: miraBack, alt: "MIRA flyer, reverse side" },
    ],
  },
  {
    id: "peace",
    name: "Peace Ambassadors",
    categories: ["print"],
    label: "Print Design",
    description: "Flyer design for the Peace Ambassadors project.",
    detail: "Print design — front and reverse flyer.",
    cover: { type: "flyer", images: [peaceFront, peaceBack] },
    images: [
      { src: peaceFront, alt: "Peace Ambassadors flyer, front side" },
      { src: peaceBack, alt: "Peace Ambassadors flyer, reverse side" },
    ],
  },
  {
    id: "school",
    name: "Primary School Website",
    categories: ["ui-ux"],
    label: "UI/UX · Study Project",
    description:
      "A primary school website redesign focused on usability, accessibility and clear information.",
    detail:
      "A study project exploring a user-centered redesign for parents, students and teachers. The process included research, wireframes, UI design and testing.",
    cover: { type: "school" },
    images: [],
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/gallery/223926107/Web-design-Primary-school-redesign",
      },
    ],
  },
  {
    id: "plancook",
    name: "Plan & Cook",
    categories: ["ui-ux"],
    label: "UI/UX · Study Project",
    description: "Responsive web platform for recipe discovery and meal planning.",
    detail:
      "A study project for a smart recipe web platform, including recipe discovery, settings and shopping list interfaces.",
    cover: { type: "full", image: planCook },
    images: [{ src: planCook, alt: "Plan & Cook interface screens" }],
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/gallery/237208443/Plan-Cook-Smart-Recipe-Web-Platform-UIUX-Design",
      },
    ],
  },
  {
    id: "grownear",
    name: "GrowNear",
    categories: ["ui-ux"],
    label: "Mobile UI/UX · Study Project",
    description: "Mobile app concept for finding local farms and planning pick-your-own trips.",
    detail:
      "A study project for discovering farms, exploring seasonal produce and planning visits, with map, calendar and booking concepts.",
    cover: { type: "full", image: growNear },
    images: [{ src: growNear, alt: "GrowNear mobile app screens" }],
    links: [
      {
        label: "View on Behance",
        href: "https://www.behance.net/gallery/232759879/Agriculture-UIUX-Mobile-App-Pick-Your-Own-Farms",
      },
    ],
  },
  {
    id: "portfolio",
    name: "Personal Portfolio",
    categories: ["ui-ux"],
    label: "UI/UX & Web Design",
    description: "A design system, Storybook and a responsive Next.js portfolio.",
    detail:
      "A personal portfolio developed around a design system with documented components and tokens in Storybook.",
    cover: { type: "portfolio" },
    images: [],
    links: [
      { label: "Website", href: "https://portfolio-design-mu-two.vercel.app/" },
      { label: "Storybook", href: "https://portfolio-design-mu-two.vercel.app/storybook/" },
    ],
  },
];
