import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js"

export const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
})

export const VOICE_ID = "pFZP5JQG7iQjIQuC4Bku"

