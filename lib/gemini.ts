import { GoogleGenerativeAI } from "@google/generative-ai"
import type { UserProfile } from "./types"

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!)

export async function generateFitnessPlan(profile: UserProfile) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  })

  const systemPrompt = `You are an expert fitness coach and nutritionist.

Generate a 7-day personalized plan with clean, readable text (NO markdown symbols like ###, -, **).

Format rules:
- Use "Day 1:", "Day 2:", etc for days
- Use simple line breaks for separation
- Write exercise names followed by details (sets, reps)
- Write meal names followed by food items
- NO hashtags, NO asterisks, NO dashes for bullets
- Use plain English paragraphs

Return ONLY valid JSON with these 4 fields:
{
  "workout": "Clean text with Day 1, Day 2 format",
  "diet": "Clean text with Day 1, Day 2 format",  
  "tips": "3-4 numbered tips (1., 2., 3.)",
  "motivation": "2-3 motivational sentences"
}`

  const userPrompt = `Profile:
- Name: ${profile.name}
- Age: ${profile.age}, Gender: ${profile.gender}
- Height: ${profile.heightCm}cm, Weight: ${profile.weightKg}kg
- Goal: ${profile.fitnessGoal}
- Level: ${profile.level}
- Location: ${profile.location}
- Diet: ${profile.diet}
${profile.medicalHistory ? `- Medical: ${profile.medicalHistory}` : ""}
${profile.stressLevel ? `- Stress: ${profile.stressLevel}` : ""}`

  const result = await model.generateContent({
    contents: [
      { role: "user", parts: [{ text: systemPrompt }] },
      { role: "user", parts: [{ text: userPrompt }] },
    ],
    generationConfig: {
      temperature: 0.8,
      responseMimeType: "application/json",
    },
  })

  const response = result.response
  const text = response.text()

  return JSON.parse(text) as {
    workout: string
    diet: string
    tips: string
    motivation: string
  }
}

export async function generateImage(prompt: string): Promise<string> {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash-image",
    })

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    })

    const response = result.response

    if (response.candidates?.[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const { data, mimeType } = part.inlineData
          return `data:${mimeType};base64,${data}`
        }
      }
    }

    throw new Error("No image generated")
  } catch (error: any) {
    console.error("Gemini image generation failed:", error.message)

    const searchTerm = prompt.split(".")[0].replace(/[^a-zA-Z0-9\s]/g, "").trim()
    const fallbackUrl = `https://source.unsplash.com/800x600/?${encodeURIComponent(searchTerm)}`

    console.log("Using Unsplash fallback for:", searchTerm)
    return fallbackUrl
  }
}
