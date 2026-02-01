"use client";

import { useState } from "react";
import Image from "next/image";

interface ImageGalleryProps {
  images: string[];
  productName: string;
}

export function ImageGallery({ images, productName }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const hasImages = images.length > 0;
  const placeholderCount = Math.max(4 - images.length, 0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-square rounded overflow-hidden bg-khon-dark shadow-lg shadow-black/30 border border-khon-gold/10">
        {hasImages ? (
          <Image
            src={images[selectedIndex]}
            alt={`${productName} — view ${selectedIndex + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="w-40 h-40 bg-khon-gold/10 rounded-full mb-4" />
            <p className="text-sm text-khon-ivory/30 italic">
              {productName}
            </p>
          </div>
        )}
      </div>

      {/* Thumbnail Row */}
      <div className="grid grid-cols-4 gap-3">
        {hasImages
          ? images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedIndex(i)}
                className={`relative aspect-square rounded overflow-hidden bg-khon-dark transition-all ${
                  selectedIndex === i
                    ? "ring-2 ring-khon-gold"
                    : "ring-1 ring-khon-gold/20 hover:ring-khon-gold/50"
                }`}
                aria-label={`View image ${i + 1} of ${productName}`}
              >
                <Image
                  src={img}
                  alt={`${productName} — thumbnail ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </button>
            ))
          : Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className={`aspect-square rounded bg-khon-dark-surface flex items-center justify-center transition-all ${
                  selectedIndex === i
                    ? "ring-2 ring-khon-gold"
                    : "ring-1 ring-khon-gold/10"
                }`}
              >
                <div className="w-8 h-8 rounded-full bg-khon-gold/10" />
              </div>
            ))}
        {placeholderCount > 0 &&
          hasImages &&
          Array.from({ length: placeholderCount }).map((_, i) => (
            <div
              key={`placeholder-${i}`}
              className="aspect-square rounded bg-khon-dark-surface/50 ring-1 ring-khon-gold/10"
            />
          ))}
      </div>
    </div>
  );
}
