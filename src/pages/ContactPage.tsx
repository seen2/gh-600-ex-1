import { SectionHeader } from '../components/ui/SectionHeader';
import { ContactForm } from '../features/contact/ContactForm';
import { ContactInfo } from '../features/contact/ContactInfo';
import '../features/contact/contact.css';

export function ContactPage() {
  return (
    <section>
      <SectionHeader
        eyebrow="Get in Touch"
        title="Let's Work Together"
        subtitle="Have a product idea, architecture challenge, or advisory inquiry? Drop a note below."
      />

      <div className="contact-layout">
        <ContactForm />
        <ContactInfo />
      </div>
    </section>
  );
}
