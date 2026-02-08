"use client";
import { z } from "zod";
import { useState } from "react";

export const nailDesignerSchema = z.object({
  shape: z.enum(["stiletto", "square", "almond", "coffin", "oval"]).optional(),
  baseColor: z.string().optional(),
  design: z.enum(["solid", "french-tip", "ombre", "glitter", "pattern"]).optional(),
  message: z.string().optional(),
});

export function NailDesigner({
  shape: initialShape,
  baseColor: initialColor,
  design: initialDesign,
  message,
}: z.infer<typeof nailDesignerSchema>) {
  const [shape, setShape] = useState(initialShape || "almond");
  const [baseColor, setBaseColor] = useState(initialColor || "#FF69B4");
  const [design, setDesign] = useState(initialDesign || "solid");
  const [selectedFinger, setSelectedFinger] = useState(0);
  
  const [fingerColors, setFingerColors] = useState<string[]>([
    baseColor, baseColor, baseColor, baseColor, baseColor
  ]);

  const colors = ["#FF69B4", "#FF1493", "#DC143C", "#FFD700", "#98FF98", "#87CEEB", "#9370DB", "#000000", "#FFFFFF"];

  const updateFingerColor = (color: string) => {
    const newColors = [...fingerColors];
    newColors[selectedFinger] = color;
    setFingerColors(newColors);
    setBaseColor(color);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Interactive Nail Designer 💅</h2>
      
      {message && <p className="text-gray-600 mb-4">{message}</p>}

      {/* Hand Preview */}
      <div className="flex justify-center gap-2 mb-6 p-6 bg-gradient-to-b from-pink-50 to-white rounded-lg">
        {[0, 1, 2, 3, 4].map((i) => (
          <button
            key={i}
            onClick={() => setSelectedFinger(i)}
            className={`flex flex-col items-center transition-all ${
              selectedFinger === i ? "scale-110" : ""
            }`}
          >
            <div
              className={`w-14 h-20 rounded-t-full shadow-lg cursor-pointer border-4 transition-all ${
                selectedFinger === i ? "border-pink-500" : "border-transparent"
              }`}
              style={{ backgroundColor: fingerColors[i] }}
            >
              {design === "french-tip" && (
                <div className="w-full h-6 bg-white rounded-t-full"></div>
              )}
              {design === "glitter" && (
                <div className="w-full h-full bg-gradient-to-b from-yellow-200 to-transparent opacity-50 rounded-t-full"></div>
              )}
            </div>
            <p className="text-xs mt-2">Finger {i + 1}</p>
          </button>
        ))}
      </div>

      <p className="text-center text-sm text-gray-600 mb-4">
        👆 Click on a finger to customize it!
      </p>

      {/* Color Selection */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Choose Color for Finger {selectedFinger + 1}:</h3>
        <div className="grid grid-cols-9 gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => updateFingerColor(color)}
              className={`w-12 h-12 rounded-full border-4 transition-all ${
                fingerColors[selectedFinger] === color ? "border-pink-500 scale-110" : "border-gray-300"
              }`}
              style={{ backgroundColor: color }}
            ></button>
          ))}
        </div>
      </div>

      {/* Design Type */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Choose Design:</h3>
        <div className="grid grid-cols-5 gap-3">
          {(["solid", "french-tip", "ombre", "glitter", "pattern"] as const).map((d) => (
            <button
              key={d}
              onClick={() => setDesign(d)}
              className={`p-3 rounded-lg border-2 transition-all ${
                design === d ? "border-pink-500 bg-pink-50" : "border-gray-300"
              }`}
            >
              <p className="text-sm capitalize">{d.replace("-", " ")}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Nail Shape */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Choose Shape:</h3>
        <div className="grid grid-cols-5 gap-3">
          {(["stiletto", "square", "almond", "coffin", "oval"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setShape(s)}
              className={`p-3 rounded-lg border-2 transition-all ${
                shape === s ? "border-pink-500 bg-pink-50" : "border-gray-300"
              }`}
            >
              <p className="text-sm capitalize">{s}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-pink-50 rounded text-center">
        <p className="font-bold text-lg">Your Custom Nails</p>
        <p className="text-sm">{shape} shape • {design} design</p>
        <p className="text-xs mt-2">Perfect for any occasion! 💖</p>
      </div>
    </div>
  );
}