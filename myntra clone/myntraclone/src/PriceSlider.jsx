import React, { useState } from "react";

function PriceSlider() {
  const [minPrice, setMinPrice] = useState(500);
  const [maxPrice, setMaxPrice] = useState(5000);

  const handleMinChange = (e) => {
    const value = Math.min(Number(e.target.value), maxPrice - 500);
    setMinPrice(value);
  };

  const handleMaxChange = (e) => {
    const value = Math.max(Number(e.target.value), minPrice + 500);
    setMaxPrice(value);
  };

  const min = 500;
  const max = 10000;

  // calculate fill range percentage
  const rangeStyle = {
    left: `${((minPrice - min) / (max - min)) * 100}%`,
    width: `${((maxPrice - minPrice) / (max - min)) * 100}%`,
  };

  return (
    <div className="p-2 w-full">
      <label className="block mb-3 text-gray-700 font-medium text-sm">
        Price Range: ₹{minPrice} – ₹{maxPrice}
      </label>

      <div className="relative w-full h-2">
        {/* base track */}
        <div className="absolute w-full h-1 bg-pink-200 rounded-full"></div>

        {/* filled range */}
        <div
          className="absolute h-1 bg-pink-500 rounded-full"
          style={rangeStyle}
        ></div>

        {/* min thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={minPrice}
          onChange={handleMinChange}
          className="absolute w-full h-2 bg-transparent appearance-none pointer-events-none"
          style={{ pointerEvents: "auto" }}
        />

        {/* max thumb */}
        <input
          type="range"
          min={min}
          max={max}
          value={maxPrice}
          onChange={handleMaxChange}
          className="absolute w-full h-2 bg-transparent appearance-none pointer-events-none"
          style={{ pointerEvents: "auto" }}
        />
      </div>

      {/* Slider styling */}
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          appearance: none;
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #ff3f6c;
          cursor: pointer;
          margin-top: -6px;
          position: relative;
          z-index: 3;
        }
        input[type="range"]::-moz-range-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: #ff3f6c;
          cursor: pointer;
          position: relative;
          z-index: 3;
        }
      `}</style>
    </div>
  );
}

export default PriceSlider;
