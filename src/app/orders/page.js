import MyOrders from "@/components/MyOrders";
import RequireLogin from "@/components/RequireLogin";

export const metadata = { title: "My Orders | HungryMania" };

export default function OrdersPage() {
  return (
    <RequireLogin>
      <MyOrders />
    </RequireLogin>
  );
}
