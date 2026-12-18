import MyReservations from "@/components/MyReservations";
import RequireLogin from "@/components/RequireLogin";

export const metadata = { title: "Reservations | HungryMania" };

export default function ReservationsPage() {
  return (
    <RequireLogin>
      <MyReservations />
    </RequireLogin>
  );
}
