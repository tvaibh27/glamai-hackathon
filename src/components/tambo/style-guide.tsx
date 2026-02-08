"use client";
import { z } from "zod";

export const styleGuideSchema = z.object({
  message: z.string().optional(),
});

export function StyleGuide({ message }: z.infer<typeof styleGuideSchema>) {
  return (
    <div className="p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-lg shadow-lg max-w-2xl">
      <h2 className="text-3xl font-bold mb-4 text-center">✨ GlamAI Style Guide ✨</h2>
      
      {message && <p className="text-gray-700 mb-6 text-center">{message}</p>}

      <div className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold text-lg mb-2">📸 Step 1: Upload Your Hand</h3>
          <p className="text-sm text-gray-600">Say: "Upload my hand photo" or "Show hand sketch designer"</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold text-lg mb-2">💅 Step 2: Design Your Nails</h3>
          <p className="text-sm text-gray-600">Say: "Design nails" or "Show me nail designer"</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold text-lg mb-2">💍 Step 3: Match Your Ring</h3>
          <p className="text-sm text-gray-600">Say: "Design a ring" or "Show ring builder"</p>
        </div>
      </div>

      <div className="mt-6 p-4 bg-pink-100 rounded-lg text-center">
        <p className="font-semibold">💝 Perfect for Valentine's Day!</p>
        <p className="text-sm text-gray-600 mt-2">Create your complete glamorous look</p>
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">Just chat naturally - I'll show you the right tools! ✨</p>
      </div>
    </div>
  );
}