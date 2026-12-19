"use client";

import { useState } from "react";
import Field from "@/components/Field";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { patchData, postData } from "@/lib/api";
import { fullName, today } from "@/lib/format";
import { useAction } from "@/lib/useAction";
import { t } from "@/lib/text";

// Books a table, or edits "reservation" when one is given. "blank" leaves the
// contact fields empty, for an admin who books for somebody else.
export default function ReservationForm({ reservation, blank, onSaved }) {
  const { user } = useAuth();
  const { busy, error, run } = useAction();
  const start = {
    name: blank ? "" : fullName(user),
    email: blank ? "" : user.email,
    phone: blank ? "" : user.phone_number,
    date: "",
    time: "",
    guests: 2,
    note: "",
  };
  const [form, setForm] = useState(() =>
    reservation
      ? Object.fromEntries(Object.keys(start).map((field) => [field, reservation[field]]))
      : start,
  );

  const bind = (field) => ({
    value: form[field],
    onChange: (event) => setForm({ ...form, [field]: event.target.value }),
  });

  function handleSubmit(event) {
    event.preventDefault();
    run(async () => {
      const data = { ...form, guests: Number(form.guests) };
      if (reservation) await patchData(`/reservations/${reservation.id}`, data);
      else await postData("/reservations", data);
      setForm(start);
      await onSaved();
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Name" minLength={2} maxLength={80} required {...bind("name")} />
        <Field
          label="Phone"
          type="tel"
          pattern="\+?[0-9]{7,15}"
          title="7 to 15 digits, optionally starting with +"
          required
          {...bind("phone")}
        />
      </div>
      <Field label="Email" type="email" required {...bind("email")} />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field
          label="Date"
          type="date"
          min={reservation ? undefined : today()}
          className="col-span-2 sm:col-span-1"
          required
          {...bind("date")}
        />
        <Field label="Time" type="time" required {...bind("time")} />
        <Field label="Guests" type="number" min={1} max={20} required {...bind("guests")} />
      </div>
      <Field label="Note (optional)" as="textarea" maxLength={300} {...bind("note")} />
      {error && <p role="alert" className="text-sm font-medium text-coral">{t(error)}</p>}
      <Button type="submit" className="w-full" disabled={busy}>
        {busy ? t("Please wait...") : reservation ? t("Save changes") : t("Book table")}
      </Button>
    </form>
  );
}
