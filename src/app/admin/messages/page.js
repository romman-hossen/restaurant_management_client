"use client";

import PageTitle from "@/components/admin/PageTitle";
import Pager from "@/components/admin/Pager";
import ListState from "@/components/ListState";
import { Button } from "@/components/ui/button";
import { deleteData, patchData } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import { askFirst } from "@/lib/notify";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { usePages } from "@/lib/useTable";
import { t } from "@/lib/text";

export default function AdminMessagesPage() {
  const messages = useList("/messages");
  const action = useAction();
  const { visible, pager } = usePages(messages.items);

  const change = (request, done = "Updated successfully") =>
    action.run(async () => {
      await request();
      await messages.reload();
    }, done);

  async function remove(message) {
    if (!(await askFirst(t("Delete the message of {0}?", message.name)))) return;
    change(() => deleteData(`/messages/${message.id}`), "Deleted successfully");
  }

  return (
    <>
      <PageTitle title="Messages" text="What visitors wrote on the Contact page" />
      <ListState
        loading={messages.loading}
        error={messages.error}
        empty={messages.items.length === 0}
        emptyText="No messages yet."
      />

      <ul className="space-y-3">
        {visible.map((message) => (
          <li
            key={message.id}
            className={`rounded-2xl border bg-card p-4 shadow-sm ${
              message.isRead ? "border-ink/10" : "border-coral"
            }`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="font-bold break-words text-ink">
                  {message.subject}
                  {!message.isRead && (
                    <span className="ml-2 rounded-full bg-coral/15 px-2 py-0.5 text-xs text-coral">
                      {t("New")}
                    </span>
                  )}
                </h2>
                <p className="text-xs break-words text-ink/60">
                  {message.name} ·{" "}
                  <a href={`mailto:${message.email}`} className="hover:text-coral">
                    {message.email}
                  </a>{" "}
                  · {formatDateTime(message.createdAt)}
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={action.busy}
                  onClick={() =>
                    change(() => patchData(`/messages/${message.id}`, { isRead: !message.isRead }))
                  }
                >
                  {message.isRead ? t("Mark as new") : t("Mark as read")}
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  disabled={action.busy}
                  aria-label={t("Delete the message of {0}", message.name)}
                  onClick={() => remove(message)}
                >
                  {t("Delete")}
                </Button>
              </div>
            </div>
            <p className="mt-3 text-sm break-words whitespace-pre-wrap text-ink/80">
              {message.message}
            </p>
          </li>
        ))}
      </ul>
      <Pager {...pager} />
    </>
  );
}
