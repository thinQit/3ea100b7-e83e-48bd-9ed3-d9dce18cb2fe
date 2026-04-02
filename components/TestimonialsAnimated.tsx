"use client";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  headline: string;
  subheadline?: string;
  testimonials: TestimonialItem[];
  autoplay?: boolean;
}

export default function TestimonialsAnimated({
  headline = "What Our Guests Are Saying",
  subheadline = "Memorable evenings, exceptional flavors, and service that feels personal.",
  testimonials = [
    {
      quote: "Every plate felt intentional and beautifully balanced. Saffron & Vine has become our go-to for celebrations.",
      name: "Elena Rodriguez",
      designation: "Anniversary Guest",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg",
    },
    {
      quote: "From the welcome to dessert, the team made our evening effortless. The tasting menu was outstanding.",
      name: "Marcus Hale",
      designation: "Local Food Enthusiast",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577327/site-images/team-people/12899112.jpg",
    },
    {
      quote: "Warm ambiance, polished service, and unforgettable flavor pairings. A true gem in the neighborhood.",
      name: "Priya Sen",
      designation: "Weekend Brunch Guest",
      src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577357/site-images/team-people/1181738.jpg",
    },
  ],
  autoplay = true,
}: Partial<TestimonialsAnimatedProps>) {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up mx-auto max-w-2xl text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="rounded-xl border border-border bg-card/40">
          <AnimatedTestimonials testimonials={testimonials} autoplay={autoplay} />
        </div>
      </div>
    </section>
  );
}
