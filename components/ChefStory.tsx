"use client";

import Image from "next/image";
import { Award, Leaf, Flame } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

export default function ChefStory() {
  return (
    <section className="bg-[#FEFAE0] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 md:grid-cols-2 md:px-6 lg:px-8">
        <div className="relative h-[460px] overflow-hidden rounded-2xl">
          <Image
            src="https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577363/site-images/team-people/12903169.jpg"
            alt="Chef portrait"
            fill
            width={1200}
            height={800}
            className="object-cover"
            unoptimized
          />
        </div>
        <div className="space-y-6">
          <SectionHeading align="left" eyebrow="Meet the Chef" title="Chef Armaan’s Culinary Story" description="Two decades of mastering regional Indian flavors with modern presentation." />
          <ul className="space-y-3 font-lato text-[#4A3A32]">
            <li className="flex items-center gap-2"><Award className="h-4 w-4 text-[#DDA15E]" /> Award-winning signature curries</li>
            <li className="flex items-center gap-2"><Leaf className="h-4 w-4 text-[#DDA15E]" /> Seasonal, responsibly sourced ingredients</li>
            <li className="flex items-center gap-2"><Flame className="h-4 w-4 text-[#DDA15E]" /> Authentic charcoal tandoor craftsmanship</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
