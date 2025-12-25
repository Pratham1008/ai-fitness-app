import { NextRequest, NextResponse } from "next/server"
import { elevenlabs, VOICE_ID } from "@/lib/elevanlabs"

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json()

    if (!text) {
      return NextResponse.json({ error: "Text required" }, { status: 400 })
    }

    if (!process.env.ELEVENLABS_API_KEY) {
      return NextResponse.json(
        { error: "ElevenLabs API key not configured" },
        { status: 500 }
      )
    }

    const audioStream = await elevenlabs.textToSpeech.convert(VOICE_ID, {
      text: text.slice(0, 5000),
      modelId: "eleven_multilingual_v2",
      outputFormat: "mp3_44100_128",
    })

    return new NextResponse(audioStream as any, {
      headers: {
        "Content-Type": "audio/mpeg",
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    })
  } catch (error: any) {
    console.error("TTS error:", error)
    return NextResponse.json(
      { error: error.message || "Audio generation failed" },
      { status: 500 }
    )
  }
}
