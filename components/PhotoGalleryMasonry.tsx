"use client";

import * as React from "react";
import Image from "next/image";

interface PhotoGalleryMasonryProps {
  images?: string[];
}

export default function PhotoGalleryMasonry({
  images = [
    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577071/site-images/restaurant/10875172.jpg",
    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577084/site-images/restaurant/10918168.jpg",
    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577075/site-images/restaurant/11526866.jpg",
    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1200,h_800,g_auto/v1771577064/site-images/restaurant/11236818.jpg",
  ],
}: Partial<PhotoGalleryMasonryProps>) {
  const [active, setActive] = React.useState<string | null>(null);

  return (
    <section className="py-20 md:py-28">
      <div className="columns-1 gap-4 space-y-4 md:columns-2">
        {images.map((src, i) => (
          <button key={src + i} onClick={() => setActive(src)} className="relative block w-full overflow-hidden rounded-xl">
            <Image src={src} alt={"Gallery image " + String(i + 1)} width={1200} height={800} className="h-auto w-full object-cover" unoptimized />
          </button>
        ))}
      </div>
      {active ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4" onClick={() => setActive(null)}>
          <Image src={active} alt="Selected gallery image" width={1200} height={800} className="max-h-[90vh] w-auto rounded-xl object-contain" unoptimized />
        </div>
      ) : null}
    </section>
  );
}
