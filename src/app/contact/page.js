import ContactForm from "@/components/forms/ContactForm";

export const metadata = {
  title: "Contact Us",
  description: "Get in touch with Tropicare for orders, distribution and enquiries.",
};

export default function ContactPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <ContactForm />
    </main>
  );
}
