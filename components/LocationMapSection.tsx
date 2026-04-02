"use client";

import { MapPin, Car, Clock3 } from "lucide-react";
import SecondaryButton from "@/components/SecondaryButton";
import SiteContainer from "@/components/SiteContainer";

export default function LocationMapSection() {
  return (
    <section className="py-20 md:py-28">
      <SiteContainer className="grid gap-8 md:grid-cols-2">
        <iframe
          title="Grillz location map"
          src="https://maps.google.com/maps?q=Mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="h-[380px] w-full rounded-xl border"
          loading="lazy"
        />
        <div className="space-y-4">
          <h3 className="font-['Playfair_Display'] text-3xl font-bold text-[#722F37]">Visit Grillz</h3>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#DDA15E]" /> 24 Spice Street, Bandra, Mumbai</p>
          <p className="flex items-center gap-2"><Clock3 className="h-4 w-4 text-[#DDA15E]" /> Open daily: 12:00 PM - 11:00 PM</p>
          <p className="flex items-center gap-2"><Car className="h-4 w-4 text-[#DDA15E]" /> Complimentary valet parking available</p>
          <SecondaryButton>Get Directions</SecondaryButton>
        </div>
      </SiteContainer>
    </section>
  );
}
