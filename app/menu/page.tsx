export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import MenuTabs from "@/components/MenuTabs"
import CTAVortex from "@/components/CTAVortex"
import ScrollReveal from "@/components/ScrollReveal"

export default function MenuPage() {
  return (
    <main>
      <HeroAurora
        badge="Vegetarian & vegan options available"
        title="The Grillz Menu"
        subtitle="Tandoor-fired grills, comforting curries, and fresh-baked naan—crafted with premium ingredients and balanced spice."
        primaryCta={{ label: "Reserve a Table", href: "/reservations" }}
        secondaryCta={{ label: "Contact for Catering", href: "/contact?reason=catering" }}
      />
      <ScrollReveal>
        <MenuTabs />
      </ScrollReveal>
      <ScrollReveal>
        <CTAVortex
          title="Planning a celebration or office dinner?"
          subtitle="We can tailor a premium spread for groups and events. Tell us your headcount and preferences."
          ctaLabel="Inquire About Catering"
          ctaHref="/contact?reason=catering"
          secondaryCtaLabel="Reserve a Table"
          secondaryCtaHref="/reservations"
        />
      </ScrollReveal>
    </main>
  )
}
