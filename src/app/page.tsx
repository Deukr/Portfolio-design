import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { HeroScreen } from "./HeroScreen";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <main>
        <HeroScreen />
        <div className={`${styles.frame} px-4 py-8 md:px-8 md:py-section`}>
          <div className="mx-auto max-w-page">
            <SelectedWork />
          </div>
        </div>
        {/* The same panel as on the first screen. */}
        <div className={`${styles.panel} justify-center rounded-card border border-line px-4 py-8 md:px-8`}>
          <div className="mx-auto w-full max-w-page">
            <Contact />
          </div>
        </div>
      </main>
      <div className={`${styles.frame} px-4 pt-8 md:px-8 md:pt-section`}>
        <div className="mx-auto max-w-page">
          <Footer />
        </div>
      </div>
    </>
  );
}
