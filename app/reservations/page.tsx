export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import ReservationForm from "@/components/ReservationForm"
import StatsCounter from "@/components/StatsCounter"
import ScrollReveal from "@/components/ScrollReveal"

export default function ReservationsPage() {
  return (
    <main>
      <HeroAurora
        badge="Same-day reservations welcome (subject to availability)"
        title="Reserve your table at Grillz."
        subtitle="Quick booking for dinner, weekend brunch, and special occasions. For parties of 8+, we’ll confirm details by phone."
        primaryCta={{ label: "Book Now", href: "#reservation-form" }}
        secondaryCta={{ label: "Call (555) 013-4477", href: "tel:+15550134477" }}
      />
      <ScrollReveal>
        <section id="reservation-form" className="py-20 md:py-28">
          <ReservationForm />
        </section>
      </ScrollReveal>
      <ScrollReveal>
        <StatsCounter
          stats={[
            { value: "Mon–Thu", label: "5:00 PM – 10:00 PM" },
            { value: "Fri", label: "5:00 PM – 11:00 PM" },
            { value: "Sat", label: "12:00 PM – 11:00 PM" },
            { value: "Sun", label: "12:00 PM – 9:30 PM" },
          ]}
          bgColor="bg-muted"
        />
      </ScrollReveal>
    </main>
  )
}
