import Image from "next/image";
import portrait from "@/assets/about-portrait.jpg";
import rolePicture from "@/assets/experience-role.webp";
import backgroundPicture from "@/assets/experience-background.webp";
import journeyPicture from "@/assets/experience-journey.webp";
import approachPicture from "@/assets/experience-approach.webp";
import { Button } from "@/components/Button";
import { FolderTabs } from "@/components/FolderTabs";
import { pageMetadata } from "@/lib/seo";
import layout from "../layout.module.css";
import styles from "../page.module.css";

export const metadata = pageMetadata({ title: "About" });

// The same gradient panel as the Contact section of the home page.
const softPanel = `${styles.panel} ${styles.compact} rounded-card px-4 py-8 md:px-8`;
const panel = `${softPanel} border border-line`;

// Heading levels: h1 > h2 > h3 on every screen width.
const h2 = "font-display text-heading md:text-stat";

const paragraphs = "flex flex-col gap-4 text-body text-muted";

const experience = [
  {
    label: "Role",
    title: "Current role",
    image: rolePicture,
    text: "I currently work as a Digital Specialist at Private Akademie für Interkulturelle Bildung und Soziales gGmbH.",
  },
  {
    label: "Experience",
    title: "Professional background",
    image: backgroundPicture,
    text: "With over 15 years of professional experience in business, client relations, international education and social projects, I bring a broader perspective to digital work.",
  },
  {
    label: "Journey",
    title: "Digital journey",
    image: journeyPicture,
    text: "My digital journey began in 2008, when I started developing a regional branch in international education, using digital tools to grow the business, reach clients and manage communication.",
  },
  {
    label: "Approach",
    title: "My approach",
    image: approachPicture,
    text: "I combine business thinking, creativity and technology to create digital solutions that bring real value to businesses and people.",
  },
];

const approaches = [
  {
    title: "Customer-centric mindset",
    text: "Years of working with clients have shaped the way I approach communication and digital experiences.",
  },
  {
    title: "Curiosity & innovation",
    text: "I continue to explore design, web technologies and AI, bringing new knowledge into my work.",
  },
];

/** The "About" page. The header and the footer come from the root layout. */
export default function AboutPage() {
  return (
    <main id="content" tabIndex={-1}>
      <div className={panel}>
        <section
          id="about-intro"
          aria-labelledby="about-intro-title"
          className="mx-auto grid w-full max-w-page items-center gap-8 md:grid-cols-5 xl:grid-cols-2"
        >
          <div className="group relative mx-auto flex w-5/6 max-w-reading items-center px-6 py-6 sm:w-1/2 md:col-span-2 md:w-full lg:w-5/6 xl:col-span-1 xl:w-2/3">
            {/* Decorations, as in the About section of the home page. They move on hover, the photo stays. */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 inset-y-2 rotate-3 rounded-card border-2 border-accent/50 transition-transform duration-500 ease-out motion-reduce:transition-none motion-safe:group-hover:-rotate-2"
            />
            <div className="relative w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 -translate-x-6 -rotate-3 rounded-card bg-accent-soft transition-transform duration-500 ease-out motion-reduce:transition-none motion-safe:group-hover:-rotate-6"
              />
              <Image
                src={portrait}
                alt="Portrait of Yuliya Cherepanova"
                sizes="(min-width: 1280px) 341px, (min-width: 768px) 30vw, (min-width: 640px) 40vw, 65vw"
                preload
                className="relative aspect-portrait w-full rounded-card object-cover"
              />
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinejoin="round"
              className="absolute -top-4 -right-6 size-16 text-accent/60 transition-transform duration-500 ease-out motion-reduce:transition-none motion-safe:group-hover:rotate-45"
            >
              <path d="M12 1c1 7 4 10 11 11-7 1-10 4-11 11-1-7-4-10-11-11 7-1 10-4 11-11Z" />
            </svg>
          </div>

          <div className="min-w-0 md:col-span-3 xl:col-span-1">
            <h1
              id="about-intro-title"
              className="mb-6 font-display text-stat font-black md:text-display"
            >
              Creative by nature. <span className="text-accent">Digital by choice.</span>
            </h1>
            <div className={paragraphs}>
              <p>
                Hi, I’m Yuliya, a Digital Specialist based in Erfurt, Germany. My work combines
                visual design, social media, web content and AI technologies.
              </p>
              <p>
                I enjoy transforming ideas into meaningful digital experiences that connect
                creativity, technology and people.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="pt-8">
        {/* The same panel without its border. */}
        <div className={softPanel}>
          <section
            id="about-experience"
            aria-labelledby="about-experience-title"
            className="mx-auto w-full max-w-page"
          >
            <h2 id="about-experience-title" className={`${h2} mb-8`}>
              Professional <span className="text-accent">experience</span>
            </h2>
            <FolderTabs aria-label="Professional experience" items={experience} />
          </section>
        </div>
      </div>

      <div className={`${layout.frame} px-4 py-8 md:px-8`}>
        <div className="mx-auto flex max-w-page flex-col gap-section">
          <section id="about-approach" aria-labelledby="about-approach-title">
            <h2 id="about-approach-title" className={`${h2} mb-8`}>
              What drives my <span className="text-accent">work</span>
            </h2>
            <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
              {approaches.map(({ title, text }) => (
                <div key={title} className="rounded-card border border-line bg-surface p-6 md:p-8">
                  <h3 className="font-display text-card-title md:text-heading">{title}</h3>
                  <p className="mt-3 text-body text-muted">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <div className={softPanel}>
        <section
          id="about-cta"
          aria-labelledby="about-cta-title"
          className="mx-auto w-full max-w-page text-center"
        >
          <h2 id="about-cta-title" className={h2}>
            Open to new <span className="text-accent">opportunities</span>
          </h2>
          <p className="mx-auto mt-6 max-w-reading text-body text-muted">
            I look forward to bringing my experience, creativity and digital skills to new
            professional challenges, collaborations and freelance projects.
          </p>
          {/* A grid stretches the button to the full width below md. */}
          <div className="mt-6 grid md:flex md:justify-center">
            {/* A full load: a client-side transition keeps this page hidden in the DOM
                (cacheComponents), and the next Tab after it skips to the footer. */}
            <Button href="/contact" size="lg" reloadDocument>
              Let’s connect
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
