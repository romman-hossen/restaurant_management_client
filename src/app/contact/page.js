import ContactView from "@/components/ContactView";
import PageHero from "@/components/PageHero";

export const metadata = { title: "Contact | HungryMania" };

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Us"
        text="A question or an idea? Write to us, we read every message."
      />
      <ContactView />
    </main>
  );
}
