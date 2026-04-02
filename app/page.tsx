export const dynamic = 'force-dynamic';

import HeroAurora from "@/components/HeroAurora"
import MenuTabs from "@/components/MenuTabs"
import ReservationCta from "@/components/ReservationCta"
import ChefStory from "@/components/ChefStory"
import PhotoGalleryMasonry from "@/components/PhotoGalleryMasonry"
import TestimonialsAnimated from "@/components/TestimonialsAnimated"
import LocationMapSection from "@/components/LocationMapSection"
import ScrollReveal from "@/components/ScrollReveal"

export default function HomePage() {
  return (
    <main>
      <HeroAurora
        badge="Now serving dinner + weekend brunch"
        title="Premium Indian flavors, grilled to perfection."
        subtitle="Grillz brings modern Indian dining to foodies—tandoor-fired kebabs, slow-simmered curries, and saffron-kissed desserts in a warm, light-brown luxe space."
        primaryCta={{ label: "Reserve a Table", href: "/reservations" }}
        secondaryCta={{ label: "View Menu", href: "/menu" }}
      />
      <ScrollReveal>
        <MenuTabs />
      </ScrollReveal>
      <ScrollReveal>
        <ReservationCta />
      </ScrollReveal>
      <ScrollReveal>
        <ChefStory />
      </ScrollReveal>
      <ScrollReveal>
        <PhotoGalleryMasonry />
      </ScrollReveal>
      <ScrollReveal>
        <TestimonialsAnimated
          title="Loved by foodies who chase flavor."
          subtitle="Real words from guests who come for the grills—and return for the hospitality."
          testimonials={[
            {
              quote:
                "The chicken tikka had that perfect smoky char and the butter chicken was silky without being heavy. Service was polished and warm.",
              name: "Maya R.",
              designation: "Local foodie",
              src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg",
            },
            {
              quote:
                "Ambience is premium—warm tones, great music, and the garlic naan is unreal. The staff helped us pick spice levels perfectly.",
              name: "Daniel K.",
              designation: "Date night regular",
              src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577327/site-images/team-people/12899112.jpg",
            },
            {
              quote:
                "Rogan josh was deeply flavorful and the cocktails were surprisingly good. This place feels elevated but still comforting.",
              name: "Priya S.",
              designation: "Spice lover",
              src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577357/site-images/team-people/1181738.jpg",
            },
            {
              quote:
                "We booked for 10 and everything was smooth—timing, recommendations, and the food came out hot and consistent.",
              name: "Hassan A.",
              designation: "Family dinner host",
              src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577351/site-images/team-people/12903244.jpg",
            },
          ]}
          autoplay
        />
      </ScrollReveal>
      <ScrollReveal>
        <LocationMapSection />
      </ScrollReveal>
    </main>
  )
}
