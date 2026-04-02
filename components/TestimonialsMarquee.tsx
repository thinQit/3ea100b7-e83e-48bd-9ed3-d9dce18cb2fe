"use client";

import { Star } from "lucide-react";

export default function TestimonialsMarquee() {
  const items = [
    "The butter chicken is extraordinary and service is flawless.",
    "Best Indian fine dining experience in the city.",
    "Beautiful ambience for date nights and family celebrations.",
  ];

  return (
    <section className="overflow-hidden bg-[#FEFAE0] py-16">
      <div className="animate-[marquee_22s_linear_infinite] whitespace-nowrap">
        {items.concat(items).map((text, idx) => (
          <div key={idx} className="mx-3 inline-flex items-center gap-3 rounded-xl border bg-white px-5 py-3 shadow-sm">
            <div className="flex gap-1">{[1, 2, 3, 4, 5].map((s) => <Star key={s} className="h-4 w-4 fill-[#DDA15E] text-[#DDA15E]" />)}</div>
            <p className="font-lato text-sm text-[#4A3A32]">{text}</p>
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0%); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
