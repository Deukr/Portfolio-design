import Image from "next/image";
import styles from "./ProjectCoverArt.module.css";
import type { ProjectCover } from "./selected-work.data";

const sizes = "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw";

/** Decorative cover of a gallery card, drawn inside the 4:3 area of `GalleryCard`. */
export function ProjectCoverArt({ cover }: { cover: ProjectCover }) {
  switch (cover.type) {
    case "flyer": {
      const pair = cover.images.length > 1;
      return cover.images.map((image, index) => (
        <Image
          key={image.src}
          src={image}
          alt=""
          sizes={sizes}
          className={`object-contain ${styles.shadow} ${
            pair ? `h-full w-auto min-w-0 max-w-1/2 ${index ? "translate-y-2 rotate-3" : ""}` : "h-full w-auto"
          }`}
        />
      ));
    }
    case "site":
      return (
        <Image
          src={cover.image}
          alt=""
          sizes={sizes}
          className={`h-full w-full rounded-control border-4 border-surface object-cover object-top ${styles.shadow}`}
        />
      );
    case "phones":
      return cover.images.map((image, index) => (
        <span
          key={image.src}
          className={`relative block w-1/4 overflow-hidden rounded-control border-4 border-surface ${styles.shadow} ${
            ["h-11/12 -rotate-6", "h-full", "h-11/12 rotate-6"][index]
          }`}
        >
          <Image src={image} alt="" fill sizes="120px" className="object-cover" />
        </span>
      ));
    case "full":
      return (
        <Image src={cover.image} alt="" sizes={sizes} className="h-full w-full object-contain" />
      );
    case "school":
      return (
        <span className="flex w-full flex-col gap-2 px-3">
          <span className="text-caption font-bold text-accent-hover">WEBSITE REDESIGN</span>
          <span className="text-stat text-text">
            Primary
            <br />
            School<span className="text-accent">.</span>
          </span>
          <span className="text-caption text-muted">UI/UX study project</span>
        </span>
      );
    case "portfolio":
      return (
        <span
          className={`flex w-full flex-col gap-2 rounded-control border border-line bg-surface p-4 xl:p-2 ${styles.shadow}`}
        >
          <span className="text-caption text-muted">PORTFOLIO</span>
          <span className="text-heading text-text">
            Digital <span className="text-accent">Specialist</span>
          </span>
          <span className="h-2 w-2/3 rounded-control bg-accent-soft" />
          <span className="flex gap-2">
            <span className="h-4 w-8 rounded-control bg-accent" />
            <span className="h-4 w-8 rounded-control bg-accent-soft" />
            <span className="h-4 w-8 rounded-control bg-text" />
          </span>
        </span>
      );
  }
}
