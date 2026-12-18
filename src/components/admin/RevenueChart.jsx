"use client";

import { useState } from "react";
import { formatPrice } from "@/lib/format";
import { t } from "@/lib/text";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const WIDTH = 640;
const HEIGHT = 240;
const LEFT = 52;
const RIGHT = 16;
const TOP = 16;
const BOTTOM = 28;
const STEP = (WIDTH - LEFT - RIGHT) / 11;

// The next round number above the highest month: 1, 2 or 5 with zeros
function roundUp(value) {
  const power = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 5, 10].map((n) => n * power).find((n) => n >= value);
}

const short = (value) => (value >= 1000 ? `${value / 1000}K` : String(value));

// Revenue per month as a line. The months that are still to come stay empty.
export default function RevenueChart({ values, monthsSoFar }) {
  const [hovered, setHovered] = useState(null);
  const months = values.slice(0, monthsSoFar);
  const top = roundUp(Math.max(100, ...months));

  const x = (index) => LEFT + index * STEP;
  const y = (value) => TOP + (1 - value / top) * (HEIGHT - TOP - BOTTOM);
  const line = months.map((value, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(value)}`).join(" ");
  const last = months.length - 1;
  const area = `${line} L${x(last)},${y(0)} L${x(0)},${y(0)} Z`;
  const active = hovered ?? last;

  function handleMove(event) {
    const box = event.currentTarget.getBoundingClientRect();
    const position = ((event.clientX - box.left) / box.width) * WIDTH;
    setHovered(Math.min(last, Math.max(0, Math.round((position - LEFT) / STEP))));
  }

  return (
    <div>
      {/* Without hovering it shows the current month */}
      <p className="mb-2 text-sm text-ink/70" aria-live="polite">
        {t(MONTHS[active])}: <span className="font-bold text-ink">{formatPrice(months[active])}</span>
      </p>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={t("Revenue per month. The numbers are in the table below.")}
          className="w-full min-w-[30rem]"
          onPointerMove={handleMove}
          onPointerLeave={() => setHovered(null)}
        >
          {[0, 0.5, 1].map((part) => (
            <g key={part}>
              <line
                x1={LEFT}
                x2={WIDTH - RIGHT}
                y1={y(top * part)}
                y2={y(top * part)}
                className="stroke-ink/15"
              />
              <text
                x={LEFT - 8}
                y={y(top * part) + 4}
                textAnchor="end"
                className="fill-ink/70 text-[11px]"
              >
                {short(top * part)}
              </text>
            </g>
          ))}
          {MONTHS.map((month, index) => (
            <text
              key={month}
              x={x(index)}
              y={HEIGHT - 8}
              textAnchor="middle"
              className="fill-ink/70 text-[11px]"
            >
              {t(month)}
            </text>
          ))}

          <path d={area} className="fill-coral/10" />
          <path
            d={line}
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-coral"
          />
          {hovered !== null && (
            <line
              x1={x(hovered)}
              x2={x(hovered)}
              y1={TOP}
              y2={y(0)}
              className="stroke-ink/40"
            />
          )}
          <circle
            cx={x(active)}
            cy={y(months[active])}
            r="5"
            strokeWidth="2"
            className="fill-coral stroke-white"
          />
        </svg>
      </div>

      <details className="mt-2 text-sm text-ink/70">
        <summary className="cursor-pointer">{t("Show as a table")}</summary>
        <table className="mt-2 w-full max-w-xs">
          <tbody>
            {months.map((value, index) => (
              <tr key={MONTHS[index]} className="border-b border-ink/10">
                <th scope="row" className="py-1 text-left font-medium">
                  {t(MONTHS[index])}
                </th>
                <td className="py-1 text-right tabular-nums">{formatPrice(value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </div>
  );
}
