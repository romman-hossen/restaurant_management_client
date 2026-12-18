import PageHero from "@/components/PageHero";
import { FoodCategories, PopularItems } from "@/components/ShopSections";

export const metadata = { title: "Menu | HungryMania" };

export default function MenuPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our Menu"
        title="Explore Our Delicious Food"
        text="Pick a category or start with the dishes our guests love."
      />
      <div className="mx-auto w-full max-w-6xl space-y-14 px-4 py-12">
        <FoodCategories />
        <PopularItems limit={8} />
      </div>
    </main>
  );
}
