"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import SiteContainer from "@/components/SiteContainer";
import PrimaryButton from "@/components/PrimaryButton";

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const links = ["Home", "Menu", "Reservations", "About", "Contact"];

  return (
    <header className="sticky top-0 z-50 border-b border-[#722F37]/10 bg-[#FEFAE0]/90 backdrop-blur">
      <SiteContainer className="flex h-20 items-center justify-between">
        <div className="font-['Playfair_Display'] text-2xl font-bold text-[#722F37]">Grillz</div>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a key={link} href="#" className="font-lato text-sm font-medium text-[#4A3A32] hover:text-[#722F37]">
              {link}
            </a>
          ))}
          <PrimaryButton>Reserve</PrimaryButton>
        </nav>
        <button onClick={() => setOpen((v) => !v)} className="md:hidden">
          {open ? <X className="h-6 w-6 text-[#722F37]" /> : <Menu className="h-6 w-6 text-[#722F37]" />}
        </button>
      </SiteContainer>
      <div className={cn("md:hidden", open ? "block" : "hidden")}>
        <SiteContainer className="space-y-4 py-4">
          {links.map((link) => (
            <a key={link} href="#" className="block font-lato text-[#4A3A32]">
              {link}
            </a>
          ))}
          <PrimaryButton className="w-full">Reserve</PrimaryButton>
        </SiteContainer>
      </div>
    </header>
  );
}
