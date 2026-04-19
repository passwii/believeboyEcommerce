'use client';

import { useState } from 'react';

export default function QuantitySelector() {
  const [qty, setQty] = useState(1);

  return (
    <div className="flex items-center border border-gray-300 w-max">
      <button
        onClick={() => setQty((q) => Math.max(1, q - 1))}
        className="px-3 py-2 text-lg font-bold hover:bg-gray-100 transition-colors text-gray-700"
        aria-label="Decrease quantity"
      >
        <i className="fa-solid fa-minus text-[10px]" />
      </button>
      <span className="px-5 py-2 text-sm font-bold min-w-[52px] text-center border-x border-gray-300">
        {qty}
      </span>
      <button
        onClick={() => setQty((q) => q + 1)}
        className="px-3 py-2 text-lg hover:bg-gray-100 transition-colors text-gray-700"
        aria-label="Increase quantity"
      >
        <i className="fa-solid fa-plus text-[10px]" />
      </button>
    </div>
  );
}
