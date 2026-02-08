"use client";
import { z } from "zod";
import { useState } from "react";

export const handSketchDesignerSchema = z.object({
  nailColor: z.string(),
  nailDesign: z.enum(["solid", "french-tip", "ombre", "glitter"]),
  message: z.string().optional(),
});

export function HandSketchDesigner({
  nailColor,
  nailDesign,
  message,
}: z.infer<typeof handSketchDesignerSchema>) {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [showSketch, setShowSketch] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-2xl">
      <h2 className="text-2xl font-bold mb-4">Hand Sketch Nail Designer 💅</h2>
      
      {message && <p className="text-gray-600 mb-4">{message}</p>}

      {!uploadedImage ? (
        <div className="border-4 border-dashed border-pink-300 rounded-lg p-12 text-center">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="hand-upload"
          />
          <label
            htmlFor="hand-upload"
            className="cursor-pointer bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 inline-block"
          >
            📸 Upload Hand Photo
          </label>
          <p className="text-gray-500 mt-4">Take a photo of your hand to see nail designs!</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative">
            <img
  src={uploadedImage}
  alt="Your hand"
  className={showSketch ? "filter grayscale contrast-200 brightness-90 invert" : ""}
  style={showSketch ? { 
    filter: "grayscale(100%) contrast(200%) brightness(90%) invert(1)",
    mixBlendMode: "multiply",
    maxWidth: "100%",
    borderRadius: "8px"
  } : {
    maxWidth: "100%",
    borderRadius: "8px"
  }}
/>
            {showSketch && (
              <div className="absolute inset-0 pointer-events-none">
                {/* Nail overlays would go here */}
                <div className="text-center mt-4 text-pink-600 font-bold">
                  ✨ {nailColor} {nailDesign} nails applied! ✨
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setShowSketch(!showSketch)}
              className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600"
            >
              {showSketch ? "Show Original" : "Convert to Sketch"}
            </button>
            <button
              onClick={() => setUploadedImage(null)}
              className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600"
            >
              Upload New Photo
            </button>
          </div>

          <div className="bg-pink-50 p-4 rounded">
            <p className="font-semibold">Selected Design:</p>
            <p>Color: {nailColor}</p>
            <p>Style: {nailDesign}</p>
          </div>
        </div>
      )}
    </div>
  );
}