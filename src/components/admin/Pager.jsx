import { Button } from "@/components/ui/button";
import { t } from "@/lib/text";

// "Showing 1-10 of 25" with the buttons to move through the pages
export default function Pager({ page, pages, setPage, start, shown, total }) {
  if (total === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink/70">
      <p>
        {t("Showing {0}–{1} of {2}", start + 1, start + shown, total)}
      </p>
      {pages > 1 && (
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>
            {t("Previous")}
          </Button>
          <span>
            {page} / {pages}
          </span>
          <Button
            size="sm"
            variant="outline"
            disabled={page === pages}
            onClick={() => setPage(page + 1)}
          >
            {t("Next")}
          </Button>
        </div>
      )}
    </div>
  );
}
