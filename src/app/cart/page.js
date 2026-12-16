import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Cart | HungryMania" };

export default function CartPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-extrabold text-ink">Your cart is empty</h1>
      <p className="text-sm text-ink/70">Ordering is coming soon.</p>
      <Button asChild>
        <Link href="/">Browse categories</Link>
      </Button>
    </main>
  );
}
