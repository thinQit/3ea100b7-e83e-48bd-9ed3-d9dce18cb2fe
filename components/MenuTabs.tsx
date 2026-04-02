"use client";

import * as React from "react";
import DishCard from "@/components/DishCard";
import SectionHeading from "@/components/SectionHeading";

const data = {
  Starters: [
    { name: "Paneer Tikka", price: "₹380" },
    { name: "Lamb Seekh Kebab", price: "₹460" },
  ],
  Mains: [
    { name: "Butter Chicken", price: "₹620" },
    { name: "Dal Makhani", price: "₹420" },
  ],
  Breads: [
    { name: "Garlic Naan", price: "₹120" },
    { name: "Laccha Paratha", price: "₹140" },
  ],
};

export default function MenuTabs() {
  const [active, setActive] = React.useState<keyof typeof data>("Starters");
  const tabs = Object.keys(data) as Array<keyof typeof data>;

  return (
    <section className="py-20 md:py-28">
      <SectionHeading title="Our Signature Menu" description="Explore best-loved Grillz dishes." />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={"rounded-full px-4 py-2 text-sm " + (active === tab ? "bg-[#722F37] text-white" : "bg-[#FEFAE0] text-[#722F37]")}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data[active].map((dish) => (
          <DishCard key={dish.name} name={dish.name} price={dish.price} />
        ))}
      </div>
    </section>
  );
}
