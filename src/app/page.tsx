import { SelectedWork } from "@/components/sections/SelectedWork";
import { HeroScreen } from "./HeroScreen";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <HeroScreen />
      <div className={`${styles.frame} px-4 py-8 md:px-8 md:py-section`}>
        <div className="mx-auto max-w-page">
          <SelectedWork />
        </div>
      </div>
    </main>
  );
}
