"use client";

import { Instagram, Facebook, MapPin, Clock } from "lucide-react";
import SiteContainer from "@/components/SiteContainer";
import NewsletterForm from "@/components/NewsletterForm";

export default function Footer() {
  return (
    <footer className="border-t bg-[#722F37] py-16 text-[#FEFAE0]">
      <SiteContainer className="grid gap-10 md:grid-cols-4">
        <div className="space-y-3">
          <h3 className="font-['Playfair_Display'] text-2xl font-bold">Grillz</h3>
          <p className="font-lato text-sm text-[#FEFAE0]/80">Premium Indian dining for foodies.</p>
        </div>
        <div>
          <h4 className="mb-3 font-semibold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-[#FEFAE0]/85">
            <li>Home</li>
            <li>Menu</li>
            <li>Reservations</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> 24 Spice Street, Mumbai</div>
          <div className="flex items-center gap-2"><Clock className="h-4 w-4" /> Daily 12:00 PM - 11:00 PM</div>
          <div className="flex gap-3 pt-2"><Instagram className="h-5 w-5" /><Facebook className="h-5 w-5" /></div>
        </div>
        <div className="space-y-3">
          <h4 className="font-semibold">Weekly Culinary Notes</h4>
          <NewsletterForm />
        </div>
      </SiteContainer>
    </footer>
  );
}
