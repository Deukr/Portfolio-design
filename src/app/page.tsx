import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { SkillsToolkit } from "@/components/sections/SkillsToolkit";
import { HeroScreen } from "./HeroScreen";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <main>
        <HeroScreen />
        <div className={`${styles.frame} px-4 py-section md:px-8`}>
          <div className="mx-auto flex max-w-page flex-col gap-section">
            <About />
            <SelectedWork />
            <SkillsToolkit />
          </div>
        </div>
        {/* The same panel as on the first screen, without its full-screen height. */}
        <div className={`${styles.panel} ${styles.compact} rounded-card border border-line px-4 py-8 md:px-8`}>
          <div className="mx-auto w-full max-w-page">
            <Contact />
          </div>
        </div>
      </main>
      <div className={`${styles.frame} px-4 pt-section md:px-8`}>
        <div className="mx-auto max-w-page">
          <Footer />
        </div>
      </div>
    </>
  );
}
