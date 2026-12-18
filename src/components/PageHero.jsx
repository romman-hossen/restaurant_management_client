import T from "@/components/T";

// The dark band at the top of a public page
export default function PageHero({ eyebrow, title, text }) {
  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 text-center sm:py-16">
        <p className="text-sm font-bold uppercase tracking-widest text-sand"><T>{eyebrow}</T></p>
        <h1 className="mt-2 text-3xl font-extrabold text-balance sm:text-5xl"><T>{title}</T></h1>
        <p className="mx-auto mt-4 max-w-xl text-cream/80"><T>{text}</T></p>
      </div>
    </section>
  );
}
