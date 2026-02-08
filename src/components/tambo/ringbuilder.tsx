"use client";
import { z } from "zod";
import { useState } from "react";

export const ringBuilderSchema = z.object({
  metal: z.enum(["gold", "rose-gold", "silver", "platinum"]).optional(),
  stone: z.enum(["diamond", "emerald", "ruby", "sapphire"]).optional(),
  style: z.enum(["solitaire", "halo", "vintage", "modern"]).optional(),
  message: z.string().optional(),
});

export function RingBuilder({
  metal: initialMetal,
  stone: initialStone,
  style: initialStyle,
  message,
}: z.infer<typeof ringBuilderSchema>) {
  const [metal, setMetal] = useState(initialMetal || "gold");
  const [stone, setStone] = useState(initialStone || "diamond");
  const [style, setStyle] = useState(initialStyle || "solitaire");

  const metalColors = {
    gold: "bg-yellow-400",
    "rose-gold": "bg-pink-300",
    silver: "bg-gray-300",
    platinum: "bg-gray-400",
  };

  const stoneColors = {
    diamond: "bg-white border-2 border-gray-400",
    emerald: "bg-green-500",
    ruby: "bg-red-600",
    sapphire: "bg-blue-600",
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Interactive Ring Designer 💍</h2>
      
      {message && <p className="text-gray-600 mb-4">{message}</p>}

      {/* Ring Preview */}
      <div className="flex justify-center mb-8">
        <div className="relative">
          <div className={`w-40 h-40 rounded-full ${metalColors[metal]} flex items-center justify-center shadow-2xl transition-all duration-300`}>
            <div className={`w-20 h-20 rounded-full ${stoneColors[stone]} shadow-xl transition-all duration-300`}></div>
          </div>
        </div>
      </div>

      {/* Metal Selection */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Choose Metal:</h3>
        <div className="grid grid-cols-4 gap-3">
          {(["gold", "rose-gold", "silver", "platinum"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMetal(m)}
              className={`p-3 rounded-lg border-2 transition-all ${
                metal === m ? "border-pink-500 scale-105" : "border-gray-300"
              }`}
            >
              <div className={`w-full h-12 rounded ${metalColors[m]} mb-2`}></div>
              <p className="text-sm capitalize">{m.replace("-", " ")}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Stone Selection */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Choose Stone:</h3>
        <div className="grid grid-cols-4 gap-3">
          {(["diamond", "emerald", "ruby", "sapphire"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStone(s)}
              className={`p-3 rounded-lg border-2 transition-all ${
                stone === s ? "border-pink-500 scale-105" : "border-gray-300"
              }`}
            >
              <div className={`w-full h-12 rounded-full ${stoneColors[s]} mb-2`}></div>
              <p className="text-sm capitalize">{s}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Style Selection */}
      <div className="mb-6">
        <h3 className="font-bold mb-3">Choose Style:</h3>
        <div className="grid grid-cols-4 gap-3">
          {(["solitaire", "halo", "vintage", "modern"] as const).map((st) => (
            <button
              key={st}
              onClick={() => setStyle(st)}
              className={`p-3 rounded-lg border-2 transition-all ${
                style === st ? "border-pink-500 scale-105" : "border-gray-300"
              }`}
            >
              <p className="text-sm capitalize">{st}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 p-4 bg-pink-50 rounded text-center">
        <p className="font-bold text-lg">Your Custom Ring</p>
        <p className="text-sm">{metal.replace("-", " ")} • {stone} • {style}</p>
        <p className="text-xs mt-2">Perfect for Valentine&apos;s Day! 💝</p>
      </div>
    </div>
  );
}