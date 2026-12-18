import ProfileView from "@/components/ProfileView";
import RequireLogin from "@/components/RequireLogin";

export const metadata = { title: "My Profile | HungryMania" };

export default function ProfilePage() {
  return (
    <RequireLogin>
      <main className="mx-auto w-full max-w-5xl px-4 py-10">
        <ProfileView />
      </main>
    </RequireLogin>
  );
}
