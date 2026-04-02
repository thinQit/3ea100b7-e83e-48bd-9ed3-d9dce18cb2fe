"use client";

import { Clock3, Sparkles, Gift } from "lucide-react";
import PrimaryButton from "@/components/PrimaryButton";
import SiteContainer from "@/components/SiteContainer";

export default function ReservationCta() {
  return (
    <section className="bg-[#606C38] py-20 text-[#FEFAE0]">
      <SiteContainer className="grid items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-['Playfair_Display'] text-4xl font-bold">Reserve Your Table at Grillz</h3>
          <p className="font-lato text-[#FEFAE0]/85">Priority seating, curated tasting recommendations, and festive ambience.</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <span className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4" /> 12 PM - 11 PM</span>
            <span className="inline-flex items-center gap-2"><Sparkles className="h-4 w-4" /> Premium Service</span>
            <span className="inline-flex items-center gap-2"><Gift className="h-4 w-4" /> Celebration Setup</span>
          </div>
        </div>
        <div className="md:justify-self-end">
          <PrimaryButton>Book Now</PrimaryButton>
        </div>
      </SiteContainer>
    </section>
  );
}
