import Link from "next/link";
import T from "@/components/T";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 py-16 text-center">
      <h1 className="text-2xl font-extrabold text-ink">
        <T>This page could not be found.</T>
      </h1>
      <Button asChild>
        <Link href="/">
          <T>Back to home</T>
        </Link>
      </Button>
    </main>
  );
}
