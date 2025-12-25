import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"
import { generateFitnessPlan } from "@/lib/gemini"

const profileSchema = z.object({
  name: z.string().min(1),
  age: z.number().int().min(12).max(90),
  gender: z.string().min(1),
  heightCm: z.number().min(100).max(250),
  weightKg: z.number().min(30).max(300),
  fitnessGoal: z.enum(["weight-loss", "muscle-gain", "recomp", "endurance"]),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  location: z.enum(["home", "gym", "outdoor"]),
  diet: z.enum(["veg", "non-veg", "vegan", "keto"]),
  medicalHistory: z.string().optional(),
  stressLevel: z.string().optional(),
})

export async function POST(req: NextRequest) {
  try {
    const json = await req.json()
    const profile = profileSchema.parse(json.profile)

    const planContent = await generateFitnessPlan(profile)

    const plan = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      profile,
      ...planContent,
    }

    return NextResponse.json(plan, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    })
  } catch (error: any) {
    console.error("Plan generation error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to generate plan" },
      { status: 500 }
    )
  }
}
