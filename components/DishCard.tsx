"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DishCardProps {
  name?: string;
  description?: string;
  price?: string;
  imageSrc?: string;
  className?: string;
  spicyLevel?: "Mild" | "Medium" | "Hot";
}

export default function DishCard({
  name = "Butter Chicken",
  description = "Chargrilled chicken simmered in creamy tomato fenugreek gravy.",
  price = "₹620",
  imageSrc = "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577090/site-images/restaurant/11368919.jpg",
  className = "",
  spicyLevel = "Medium",
}: Partial<DishCardProps>) {
  return (
    <Card
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg",
        className
      )}
    >
      <div className="relative h-48 w-full">
        <Image src={imageSrc} alt={name} fill width={1200} height={800} className="object-cover" unoptimized />
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-['Playfair_Display'] text-xl font-semibold text-[#722F37]">{name}</h3>
          <p className="font-lato text-base font-bold text-[#606C38]">{price}</p>
        </div>
        <p className="font-lato text-sm leading-relaxed text-muted-foreground">{description}</p>
        <span className="inline-flex rounded-full bg-[#DDA15E]/20 px-3 py-1 font-lato text-xs font-semibold text-[#7a4f22]">
          {spicyLevel}
        </span>
      </div>
    </Card>
  );
}
