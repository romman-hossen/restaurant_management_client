import { formatPrice, paymentMethods } from "@/lib/format";
import { t } from "@/lib/text";

// The food of one order and what it costs
export default function OrderDetails({ order }) {
  return (
    <div className="space-y-3 text-sm text-ink">
      <ul className="space-y-1.5">
        {order.items.map((item, index) => (
          <li key={index} className="flex justify-between gap-3">
            <span>
              {item.quantity}× {item.name}
              {item.variant && ` (${item.variant})`}
            </span>
            <span>{formatPrice(item.unitPrice * item.quantity)}</span>
          </li>
        ))}
      </ul>
      <dl className="space-y-1 border-t border-ink/10 pt-3">
        <div className="flex justify-between text-ink/70">
          <dt>{t("Tax")}</dt>
          <dd>{formatPrice(order.tax)}</dd>
        </div>
        <div className="flex justify-between text-ink/70">
          <dt>{t("Payment")}</dt>
          <dd>{t(paymentMethods[order.paymentMethod])}</dd>
        </div>
        <div className="flex justify-between font-extrabold">
          <dt>{t("Total")}</dt>
          <dd>{formatPrice(order.total)}</dd>
        </div>
      </dl>
    </div>
  );
}
