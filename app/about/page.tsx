export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import ChefStory from "@/components/ChefStory"
import GalleryMasonry from "@/components/GalleryMasonry"
import CTAVortex from "@/components/CTAVortex"
import ScrollReveal from "@/components/ScrollReveal"

export default function AboutPage() {
  return (
    <main>
      <HeroAurora
        title="A premium Indian grill house for modern foodies."
        subtitle="Grillz is where tandoor tradition meets a warm, light-brown luxe atmosphere—crafted plates, thoughtful spice, and hospitality that feels personal."
        primaryCta={{ label: "Reserve a Table", href: "/reservations" }}
        secondaryCta={{ label: "View Menu", href: "/menu" }}
      />
      <ScrollReveal>
        <ChefStory />
      </ScrollReveal>
      <ScrollReveal>
        <GalleryMasonry
          headline="Meet the people behind the flame."
          subheadline="A small team obsessed with details—from marinade to plating to service."
          images={[
            {
              url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg",
              alt: "Executive chef portrait",
              caption: "Aarav Mehta — Executive Chef",
            },
            {
              url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577327/site-images/team-people/12899112.jpg",
              alt: "General manager portrait",
              caption: "Neha Kapoor — General Manager",
            },
            {
              url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577357/site-images/team-people/1181738.jpg",
              alt: "Bar lead portrait",
              caption: "Rohan Singh — Bar Lead",
            },
            {
              url: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577351/site-images/team-people/12903244.jpg",
              alt: "Kitchen team in action",
              caption: "Service with warmth and precision",
            },
          ]}
        />
      </ScrollReveal>
      <ScrollReveal>
        <CTAVortex
          title="Come hungry. Leave impressed."
          subtitle="Reserve your table and experience premium Indian grills in a warm, modern space."
          ctaLabel="Reserve a Table"
          ctaHref="/reservations"
          secondaryCtaLabel="Contact Us"
          secondaryCtaHref="/contact"
        />
      </ScrollReveal>
    </main>
  )
}
