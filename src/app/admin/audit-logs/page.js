"use client";

import { useState } from "react";
import Table from "@/components/admin/Table";
import ListState from "@/components/ListState";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDateTime } from "@/lib/format";
import { useList } from "@/lib/useList";
import { t } from "@/lib/text";

const ACTIONS = ["CREATE", "UPDATE", "DELETE", "STATUS_CHANGE"];
const ENTITIES = ["MenuItem", "Category", "Order", "Reservation", "Customer", "Settings"];
const noFilter = { user: "", action: "", entity: "", from: "", to: "" };
const fieldClass = "h-9 w-full rounded-lg border border-input bg-white px-2 text-sm";

const show = (value) => {
  if (Array.isArray(value)) {
    return value.map((v) => `${v.name} ${v.price}`).join(", ") || t("none");
  }
  return value === "" || value === undefined ? t("empty") : String(value);
};

function Filter({ id, label, value, onChange, allText, options }) {
  return (
    <div className="space-y-1">
      <Label htmlFor={id}>{t(label)}</Label>
      <select id={id} value={value} onChange={onChange} className={fieldClass}>
        <option value="">{t(allText)}</option>
        {options.map(([key, text]) => (
          <option key={key} value={key}>
            {t(text)}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function AuditLogsPage() {
  const [filter, setFilter] = useState(noFilter);
  const query = new URLSearchParams(Object.entries(filter).filter(([, value]) => value));
  const logs = useList(`/audit-logs?${query}`);
  const users = useList("/audit-logs/users");

  const set = (field) => (event) => setFilter({ ...filter, [field]: event.target.value });

  return (
    <>
      <h1 className="text-2xl font-extrabold text-ink">{t("Audit Logs")}</h1>

      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-ink/10 bg-white p-4 shadow-sm lg:grid-cols-5">
        <Filter
          id="filterUser"
          label="Admin user"
          allText="All users"
          value={filter.user}
          onChange={set("user")}
          options={users.items.map((user) => [user.id, user.name])}
        />
        <Filter
          id="filterAction"
          label="Action"
          allText="All actions"
          value={filter.action}
          onChange={set("action")}
          options={ACTIONS.map((action) => [action, action])}
        />
        <Filter
          id="filterEntity"
          label="Entity"
          allText="All entities"
          value={filter.entity}
          onChange={set("entity")}
          options={ENTITIES.map((entity) => [entity, entity])}
        />

        <div className="space-y-1">
          <Label htmlFor="filterFrom">{t("From")}</Label>
          <Input id="filterFrom" type="date" value={filter.from} onChange={set("from")} />
        </div>

        <div className="space-y-1">
          <Label htmlFor="filterTo">{t("To")}</Label>
          <Input id="filterTo" type="date" value={filter.to} onChange={set("to")} />
        </div>

        <Button
          variant="outline"
          className="col-span-2 lg:col-span-5 lg:justify-self-start"
          onClick={() => setFilter(noFilter)}
        >
          {t("Clear filters")}
        </Button>
      </div>

      <ListState
        loading={logs.loading}
        error={logs.error}
        empty={logs.items.length === 0}
        emptyText="No activity found."
      />
      {logs.items.length === 200 && (
        <p className="text-sm text-ink/60">
          {t("Showing the newest 200. Pick dates to see older entries.")}
        </p>
      )}

      {logs.items.length > 0 && (
        <Table columns={["Date & time", "Admin user", "Action", "Entity", "Record", "Changes"]}>
          {logs.items.map((log) => (
            <tr key={log.id}>
              <td className="whitespace-nowrap">{formatDateTime(log.createdAt)}</td>
              <td>{log.user}</td>
              <td className="font-semibold">{t(log.action)}</td>
              <td>{t(log.entity)}</td>
              <td>{log.entityName}</td>
              <td className="max-w-72 break-words text-xs text-ink/70">
                {log.changes.map((c) => (
                  <p key={c.field}>
                    <span className="font-semibold">{c.field}:</span> {show(c.from)} → {show(c.to)}
                  </p>
                ))}
              </td>
            </tr>
          ))}
        </Table>
      )}
    </>
  );
}
