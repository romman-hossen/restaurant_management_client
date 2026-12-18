import { Suspense } from "react";
import ItemsBrowser from "@/components/ItemsBrowser";
import ListState from "@/components/ListState";
import T from "@/components/T";

export const metadata = { title: "Food Items | HungryMania" };

export default function ItemsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-5 px-4 py-10">
      <h1 className="text-2xl font-extrabold text-ink"><T>Food Items</T></h1>
      <Suspense fallback={<ListState loading />}>
        <ItemsBrowser />
      </Suspense>
    </main>
  );
}
