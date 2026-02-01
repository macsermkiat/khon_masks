"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  max: number;
  onChange?: (quantity: number) => void;
}

export function QuantitySelector({ max, onChange }: QuantitySelectorProps) {
  const [quantity, setQuantity] = useState(1);

  function update(newQty: number) {
    const clamped = Math.max(1, Math.min(newQty, max));
    setQuantity(clamped);
    onChange?.(clamped);
  }

  return (
    <div className="flex items-center gap-0 border border-khon-gold/20 rounded w-fit">
      <button
        onClick={() => update(quantity - 1)}
        disabled={quantity <= 1}
        className="px-3 py-2.5 text-khon-ivory/50 hover:text-khon-gold disabled:opacity-30 disabled:pointer-events-none transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus className="w-4 h-4" />
      </button>
      <span className="px-4 py-2.5 text-sm font-medium text-khon-ivory min-w-[3rem] text-center border-x border-khon-gold/20">
        {quantity}
      </span>
      <button
        onClick={() => update(quantity + 1)}
        disabled={quantity >= max}
        className="px-3 py-2.5 text-khon-ivory/50 hover:text-khon-gold disabled:opacity-30 disabled:pointer-events-none transition-colors"
        aria-label="Increase quantity"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
