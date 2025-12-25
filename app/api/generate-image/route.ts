import { NextRequest, NextResponse } from "next/server"
import { generateImage } from "@/lib/gemini"

export const maxDuration = 30

export async function POST(req: NextRequest) {
  try {
    const { label, type } = await req.json()

    if (!label) {
      return NextResponse.json({ error: "Label required" }, { status: 400 })
    }

    const prompt =
      type === "meal"
        ? `Create a high-quality, professional food photography image of ${label}. 
           Overhead shot, natural lighting, white marble background, restaurant quality presentation, 
           vibrant colors, appetizing, detailed, 8K quality, photorealistic.`
        : `Create a professional fitness photography image showing ${label} exercise. 
           Athletic person demonstrating proper form, side angle view, gym setting with equipment, 
           clear technique demonstration, motivational, high quality, photorealistic, 8K quality.`

    console.log("Generating image for:", label)
    const imageBase64 = await generateImage(prompt)

    return NextResponse.json(
      { url: imageBase64 },
      {
        headers: {
          "Cache-Control": "public, max-age=3600",
        },
      }
    )
  } catch (error: any) {
    console.error("Image generation API error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to generate image" },
      { status: 500 }
    )
  }
}
