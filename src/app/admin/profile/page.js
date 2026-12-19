import ProfileView from "@/components/ProfileView";
import RestaurantCard from "@/components/admin/RestaurantCard";

export const metadata = { title: "Profile | HungryMania" };

export default function AdminProfilePage() {
  return (
    <ProfileView>
      <RestaurantCard />
    </ProfileView>
  );
}
