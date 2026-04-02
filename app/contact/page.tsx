export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import ContactForm from "@/components/ContactForm"
import LocationMapSection from "@/components/LocationMapSection"
import ScrollReveal from "@/components/ScrollReveal"

export default function ContactPage() {
  return (
    <main>
      <HeroAurora
        title="Contact Grillz"
        subtitle="Questions, catering, events, or reservation help—send a note and we’ll get back to you quickly."
        primaryCta={{ label: "Send a Message", href: "#contact-form" }}
        secondaryCta={{ label: "Call (555) 013-4477", href: "tel:+15550134477" }}
      />
      <ScrollReveal>
        <section id="contact-form" className="py-20 md:py-28">
          <ContactForm
            headline="Send us a message"
            subheadline="We respond within 24 hours (often sooner during service hours)."
            contactInfo={[
              { icon: "MapPin", label: "Address", value: "124 Saffron Ave, Austin, TX 78701" },
              { icon: "Phone", label: "Phone", value: "(555) 013-4477" },
              { icon: "Mail", label: "Email", value: "hello@grillzrestaurant.com" },
            ]}
          />
        </section>
      </ScrollReveal>
      <ScrollReveal>
        <LocationMapSection />
      </ScrollReveal>
    </main>
  )
}
