import { WorkCard } from "@/components/WorkCard";
import type { WorkSummary } from "@/lib/work";

/** The cards of the cases, in the order they are given. */
export function WorkGrid({
  cases,
  onAccent,
  compact,
}: {
  cases: WorkSummary[];
  onAccent?: boolean;
  compact?: boolean;
}) {
  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
      {cases.map(({ slug, title, summary, role, year, tags, cover }) => (
        <li key={slug} data-intro-item="card" data-reveal="item">
          {/* A full load keeps the keyboard focus order (cacheComponents). */}
          <WorkCard
            reloadDocument
            onAccent={onAccent}
            compact={compact}
            href={`/work/${slug}`}
            cover={cover}
            title={title}
            role={role}
            year={year}
            tags={tags}
            description={summary}
          />
        </li>
      ))}
    </ul>
  );
}
