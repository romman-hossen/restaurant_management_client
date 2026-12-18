import Link from "next/link";
import { Award, CircleCheck, Heart, Leaf, Users, Utensils } from "lucide-react";
import AboutNumbers from "@/components/AboutNumbers";
import PageHero from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import T from "@/components/T";

export const metadata = { title: "About | HungryMania" };

const photos = [
  { id: "photo-1414235077428-338989a2e8c0", alt: "A table set for dinner" },
  { id: "photo-1559339352-11d035aa65de", alt: "Inside a restaurant" },
];

const purpose = [
  {
    icon: Heart,
    title: "Our Mission",
    text: "To serve fresh, tasty and affordable food, with kind service for every guest.",
  },
  {
    icon: Award,
    title: "Our Vision",
    text: "To be the restaurant people trust for good food and a good time together.",
  },
];

const reasons = [
  { icon: Utensils, title: "Quality Food", text: "Every dish is prepared with care." },
  { icon: Leaf, title: "Fresh Ingredients", text: "We cook with fresh, good ingredients." },
  { icon: Users, title: "Expert Team", text: "Friendly people who know their work." },
  { icon: CircleCheck, title: "Best Service", text: "We want you to leave happy." },
];

function Cards({ items, className }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${className ?? ""}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <li
          key={title}
          className="rounded-2xl border border-ink/10 bg-white p-6 text-center shadow-sm"
        >
          <Icon className="mx-auto size-8 text-coral" />
          <h3 className="mt-3 font-bold text-ink"><T>{title}</T></h3>
          <p className="mt-1 text-sm text-ink/70"><T>{text}</T></p>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About Our Restaurant"
        title="Welcome To Our Restaurant"
        text="Good food, fresh ingredients and service that makes you feel at home."
      />

      <div className="mx-auto w-full max-w-6xl space-y-16 px-4 py-12">
        <section className="grid items-center gap-8 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            {photos.map(({ id, alt }) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={id}
                src={`https://images.unsplash.com/${id}?w=600`}
                alt={alt}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-2xl object-cover"
              />
            ))}
          </div>
          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-widest text-coral"><T>Our Story</T></p>
            <h2 className="text-3xl font-extrabold text-ink"><T>We care about every plate</T></h2>
            <p className="text-ink/75">
              <T>We believe a good meal brings people together. That is why we cook
              with fresh ingredients and prepare every order when you ask for it.</T>
            </p>
            <p className="text-ink/75">
              <T>From the kitchen to your table, our team looks after the small
              things so that you can simply enjoy your food.</T>
            </p>
            <AboutNumbers />
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-center text-2xl font-extrabold text-ink"><T>Mission &amp; Vision</T></h2>
          <Cards items={purpose} />
        </section>

        <section className="space-y-5">
          <h2 className="text-center text-2xl font-extrabold text-ink"><T>What Makes Us Special</T></h2>
          <Cards items={reasons} className="lg:grid-cols-4" />
        </section>

        <section className="rounded-3xl bg-sand/50 px-4 py-10 text-center">
          <h2 className="text-2xl font-extrabold text-ink"><T>Hungry now?</T></h2>
          <p className="mt-2 text-ink/70"><T>Have a look at what we are cooking today.</T></p>
          <Button size="lg" className="mt-5" asChild>
            <Link href="/menu"><T>Explore Our Menu</T></Link>
          </Button>
        </section>
      </div>
    </main>
  );
}
