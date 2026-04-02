export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import SiteContainer from "@/components/SiteContainer"
import SectionHeading from "@/components/SectionHeading"
import ScrollReveal from "@/components/ScrollReveal"

export default function PrivacyPage() {
  return (
    <main>
      <HeroAurora
        badge="Last updated: 2026-04-02"
        title="Privacy Policy"
        subtitle="How Grillz uses information submitted through our contact and reservation forms."
        primaryCta={{ label: "Contact Us", href: "/contact" }}
        secondaryCta={{ label: "Reserve", href: "/reservations" }}
      />
      <ScrollReveal>
        <section className="py-20 md:py-28 bg-background">
          <SiteContainer>
            <SectionHeading />
            <div className="space-y-8 text-muted-foreground">
              <div>
                <h2 className="text-2xl font-semibold text-foreground">Information you provide</h2>
                <p>
                  When you submit a reservation request or contact form, we collect the information you
                  enter (such as name, email, phone number, and message) to respond and coordinate your
                  request.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-foreground">How we use it</h2>
                <p>
                  We use your information only to confirm reservations, reply to inquiries, and coordinate
                  catering or events. We do not sell your personal information.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-foreground">Retention</h2>
                <p>
                  We retain messages as needed for customer service and operational recordkeeping.
                </p>
              </div>
              <div>
                <h2 className="text-2xl font-semibold text-foreground">Contact</h2>
                <p>
                  If you have questions about this policy, email hello@grillzrestaurant.com.
                </p>
              </div>
            </div>
          </SiteContainer>
        </section>
      </ScrollReveal>
    </main>
  )
}
