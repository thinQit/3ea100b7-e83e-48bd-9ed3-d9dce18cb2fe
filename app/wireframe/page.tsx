export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import SiteContainer from "@/components/SiteContainer"
import Card from "@/components/ui/card"
import ScrollReveal from "@/components/ScrollReveal"

export default function WireframePage() {
  const pages = [
    { name: "Home", path: "/", sections: "HeroAurora → MenuGrid → ReservationCTA → ChefStory → Gallery → Testimonials → Map" },
    { name: "Menu", path: "/menu", sections: "HeroAurora → Menu Categories → Catering CTA" },
    { name: "Reservations", path: "/reservations", sections: "HeroAurora → Reservation Form → Hours/Location" },
    { name: "About", path: "/about", sections: "HeroAurora → Story Split → Team → CTA" },
    { name: "Contact", path: "/contact", sections: "HeroAurora → Contact Form → Contact Details + Map" },
  ]

  return (
    <main>
      <HeroAurora
        badge="Planning view (content-first)"
        title="Wireframe preview"
        subtitle="A structured overview of page sections and conversion flow for Grillz."
        primaryCta={{ label: "Go to Home", href: "/" }}
        secondaryCta={{ label: "View Menu", href: "/menu" }}
      />
      <ScrollReveal>
        <section className="py-20 md:py-28 bg-muted">
          <SiteContainer>
            <div className="grid gap-6 md:gap-8">
              {pages.map((page) => (
                <Card key={page.path} className="rounded-xl border border-border bg-card p-6">
                  <h2 className="text-2xl font-semibold text-foreground">{page.name}</h2>
                  <p className="text-sm text-muted-foreground">{page.path}</p>
                  <p className="mt-3 text-muted-foreground">{page.sections}</p>
                </Card>
              ))}
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>
    </main>
  )
}
