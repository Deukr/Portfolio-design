import { draftMode } from "next/headers";
import { Button } from "@/components/Button";
import styles from "./layout.module.css";

/** The strip at the top of every page while the Preview mode is on. */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;

  return (
    <aside aria-label="Preview" className={`${styles.frame} px-4 pt-4 md:px-8`}>
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-3 rounded-card border border-line bg-accent-soft px-4 py-3">
        <p className="text-body">Preview mode</p>
        {/* A plain form: the exit is a full load, so nothing of the draft stays in the page. */}
        <form method="post" action="/preview/exit">
          <Button type="submit" variant="secondary">
            Exit preview
          </Button>
        </form>
      </div>
    </aside>
  );
}
