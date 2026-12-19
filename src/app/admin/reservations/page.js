"use client";

import { useState } from "react";
import { CalendarDays, CircleCheck, CircleX, Clock } from "lucide-react";
import Modal from "@/components/admin/Modal";
import PageTitle from "@/components/admin/PageTitle";
import Pager from "@/components/admin/Pager";
import StatusFilter from "@/components/admin/StatusFilter";
import Table from "@/components/admin/Table";
import ListState from "@/components/ListState";
import ReservationForm from "@/components/ReservationForm";
import SearchBox from "@/components/SearchBox";
import StatCards from "@/components/StatCards";
import { Button } from "@/components/ui/button";
import { deleteData, patchData } from "@/lib/api";
import { changeNote, formatDate, formatTime, today } from "@/lib/format";
import { askFirst } from "@/lib/notify";
import { useAction } from "@/lib/useAction";
import { useList } from "@/lib/useList";
import { matches, usePages } from "@/lib/useTable";
import { t } from "@/lib/text";

const STATUSES = ["pending", "confirmed", "cancelled"];

export default function AdminReservationsPage() {
  const reservations = useList("/reservations");
  const { changes } = useList("/stats").items;
  const action = useAction();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [onlyToday, setOnlyToday] = useState(false);
  // null: closed, "new": adding, otherwise the reservation being edited
  const [editing, setEditing] = useState(null);

  const all = reservations.items;
  const found = all.filter(
    (r) =>
      (!status || r.status === status) &&
      (!onlyToday || r.date === today()) &&
      matches(search, r.name, r.email, r.phone, formatDate(r.date)),
  );
  const { visible, pager } = usePages(found);
  const count = (wanted) =>
    reservations.loading ? undefined : all.filter((r) => r.status === wanted).length;

  const change = (request, done = "Updated successfully") =>
    action.run(async () => {
      await request();
      await reservations.reload();
    }, done);

  async function remove(reservation) {
    if (!(await askFirst(t("Delete the reservation of {0}?", reservation.name)))) return;
    change(() => deleteData(`/reservations/${reservation.id}`), "Deleted successfully");
  }

  return (
    <>
      <PageTitle title="Manage Reservations" text="All table bookings">
        <Button
          variant={onlyToday ? "default" : "outline"}
          aria-pressed={onlyToday}
          onClick={() => setOnlyToday(!onlyToday)}
        >
          {t("Today")}
        </Button>
        <Button onClick={() => setEditing("new")}>{t("Add reservation")}</Button>
      </PageTitle>

      <StatCards
        cards={[
          {
            label: "Total Reservations",
            value: reservations.loading ? undefined : all.length,
            note: changeNote(changes?.reservations),
            icon: CalendarDays,
          },
          { label: "Confirmed", value: count("confirmed"), icon: CircleCheck },
          { label: "Pending", value: count("pending"), note: "waiting for you", icon: Clock },
          { label: "Cancelled", value: count("cancelled"), icon: CircleX },
        ]}
      />

      <div className="flex flex-wrap gap-3">
        <SearchBox value={search} onChange={setSearch} label="Search reservations" />
        <StatusFilter value={status} onChange={setStatus} options={STATUSES} />
      </div>

      <ListState
        loading={reservations.loading}
        error={reservations.error}
        empty={found.length === 0}
        emptyText={all.length === 0 ? t("No reservations yet.") : t("No reservation matches.")}
      />

      {visible.length > 0 && (
        <Table columns={["Customer", "Date", "Time", "Guests", "Status", "Actions"]}>
          {visible.map((reservation) => (
            <tr key={reservation.id}>
              <td>
                <p className="font-semibold text-ink">{reservation.name}</p>
                <p className="text-xs text-ink/60">
                  {reservation.phone} · {reservation.email}
                </p>
                {reservation.note && (
                  <p className="max-w-64 text-xs text-ink/70">“{reservation.note}”</p>
                )}
              </td>
              <td className="whitespace-nowrap">{formatDate(reservation.date)}</td>
              <td className="whitespace-nowrap">{formatTime(reservation.time)}</td>
              <td>{reservation.guests}</td>
              <td>
                <select
                  aria-label={t("Status of {0}", reservation.name)}
                  value={reservation.status}
                  disabled={action.busy}
                  onChange={(event) =>
                    change(() =>
                      patchData(`/reservations/${reservation.id}`, { status: event.target.value }),
                    )
                  }
                  className="h-8 rounded-lg border border-input bg-card px-2 text-sm capitalize disabled:opacity-60"
                >
                  {STATUSES.map((option) => (
                    <option key={option} value={option}>
                      {t(option)}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    aria-label={t("Edit the reservation of {0}", reservation.name)}
                    onClick={() => setEditing(reservation)}
                  >
                    {t("Edit")}
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    disabled={action.busy}
                    aria-label={t("Delete the reservation of {0}", reservation.name)}
                    onClick={() => remove(reservation)}
                  >
                    {t("Delete")}
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </Table>
      )}
      <Pager {...pager} />

      <Modal
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === "new" ? t("Add reservation") : t("Edit reservation")}
      >
        {editing !== null && (
          <ReservationForm
            blank
            reservation={editing === "new" ? undefined : editing}
            onSaved={async () => {
              setEditing(null);
              await reservations.reload();
            }}
          />
        )}
      </Modal>
    </>
  );
}
