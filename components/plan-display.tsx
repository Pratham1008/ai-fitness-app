"use client"

import { useRef, useState } from "react"
import { toast } from "sonner"
import {
  Download,
  Loader2,
  Volume2,
  VolumeX,
  RotateCcw,
  X,
  ZoomIn,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import type { GeneratedPlan } from "@/lib/types"
import jsPDF from "jspdf"

interface Props {
  plan: GeneratedPlan
  onRestart: () => void
}

export function PlanDisplay({ plan, onRestart }: Props) {
  const [playing, setPlaying] = useState<string | null>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [imageLabel, setImageLabel] = useState<string | null>(null)
  const [imageLoading, setImageLoading] = useState(false)
  const [audioLoading, setAudioLoading] = useState(false)
  const [imageFullscreen, setImageFullscreen] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  const speakSection = async (section: "workout" | "diet") => {
    if (audioRef.current && playing === section) {
      audioRef.current.pause()
      audioRef.current = null
      setPlaying(null)
      toast.info("Audio stopped")
      return
    }

    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }

    setAudioLoading(true)
    setPlaying(section)

    try {
      const res = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: plan[section] }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "TTS failed")
      }

      const blob = await res.blob()
      const audioUrl = URL.createObjectURL(blob)

      const audio = new Audio(audioUrl)
      audioRef.current = audio

      audio.onended = () => {
        setPlaying(null)
        audioRef.current = null
        URL.revokeObjectURL(audioUrl)
      }

      audio.onerror = () => {
        toast.error("Audio playback failed")
        setPlaying(null)
        audioRef.current = null
      }

      await audio.play()
      toast.success("Playing audio")
    } catch (error: any) {
      console.error("TTS Error:", error)
      toast.error(error.message || "Failed to generate audio")
      setPlaying(null)
    } finally {
      setAudioLoading(false)
    }
  }

  const generateImage = async (label: string, type: "exercise" | "meal") => {
    setImageLoading(true)
    setImageLabel(label)
    setImageUrl(null)

    try {
      const res = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ label, type }),
      })

      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.error || "Image generation failed")
      }

      const data = await res.json()
      setImageUrl(data.url)
      toast.success("Image loaded")
    } catch (error: any) {
      console.error("Image generation error:", error)
      toast.error(error.message || "Failed to generate image")
    } finally {
      setImageLoading(false)
    }
  }

  const exportPDF = () => {
    try {
      const doc = new jsPDF()
      let y = 20

      doc.setFontSize(22)
      doc.setFont("helvetica", "bold")
      doc.text(`Fitness Plan - ${plan.profile.name}`, 105, y, { align: "center" })
      y = 35

      doc.setFontSize(10)
      doc.setFont("helvetica", "normal")
      doc.text(
        `Goal: ${plan.profile.fitnessGoal} | Level: ${plan.profile.level} | Location: ${plan.profile.location}`,
        105,
        y,
        { align: "center" }
      )
      y = 50

      const addSection = (title: string, content: string) => {
        doc.setFontSize(16)
        doc.setFont("helvetica", "bold")
        doc.text(title, 20, y)
        y += 8

        doc.setFontSize(10)
        doc.setFont("helvetica", "normal")
        const lines = doc.splitTextToSize(content, 170)
        lines.forEach((line: string) => {
          if (y > 280) {
            doc.addPage()
            y = 20
          }
          doc.text(line, 20, y)
          y += 5
        })
        y += 10
      }

      addSection("Workout Plan", plan.workout)
      addSection("Diet Plan", plan.diet)
      addSection("Professional Tips", plan.tips)
      addSection("Motivation", plan.motivation)

      const pageCount = doc.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setFontSize(8)
        doc.setTextColor(150)
        doc.text(`Trainwise AI | Page ${i} of ${pageCount}`, 105, 290, {
          align: "center",
        })
      }

      doc.save(`${plan.profile.name.replace(/\s+/g, "-")}-fitness-plan.pdf`)
      toast.success("PDF downloaded")
    } catch (error) {
      toast.error("Failed to generate PDF")
      console.error("PDF generation error:", error)
    }
  }

  const renderContent = (content: string) => {
    const lines = content.split("\n").filter((l) => l.trim())

    return lines.map((line, idx) => {
      const cleanLine = line.trim()

      if (!cleanLine) return null

      if (cleanLine.match(/^Day\s+\d+:/i)) {
        return (
          <h3 key={idx} className="text-base font-semibold mt-6 mb-3 first:mt-0">
            {cleanLine}
          </h3>
        )
      }

      if (cleanLine.match(/^\d+\./)) {
        return (
          <p key={idx} className="text-sm leading-relaxed mb-2 pl-4">
            {cleanLine}
          </p>
        )
      }

      let displayLine = cleanLine
        .replace(/^###\s*/, "")
        .replace(/^##\s*/, "")
        .replace(/^\*\*/, "")
        .replace(/\*\*$/, "")
        .replace(/^[-*]\s*/, "")

      if (
        line.startsWith("###") ||
        line.startsWith("##") ||
        displayLine.match(/^[A-Z][^.!?]*:$/)
      ) {
        return (
          <h4 key={idx} className="text-sm font-medium mt-4 mb-2 first:mt-0">
            {displayLine}
          </h4>
        )
      }

      if (line.startsWith("-") || line.startsWith("*")) {
        return (
          <p key={idx} className="text-sm leading-relaxed mb-2 pl-4">
            • {displayLine}
          </p>
        )
      }

      return (
        <p key={idx} className="text-sm leading-relaxed mb-2">
          {displayLine}
        </p>
      )
    })
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <CardTitle className="text-2xl">
                  Fitness Plan for {plan.profile.name}
                </CardTitle>
                <CardDescription>
                  {plan.profile.fitnessGoal.replace("-", " ")} • {plan.profile.level} •{" "}
                  {plan.profile.location}
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={exportPDF}>
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
                <Button variant="outline" size="sm" onClick={onRestart}>
                  <RotateCcw className="h-4 w-4 mr-2" />
                  New Plan
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <Tabs defaultValue="workout" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="workout">Workout</TabsTrigger>
                <TabsTrigger value="diet">Diet</TabsTrigger>
                <TabsTrigger value="tips">Tips</TabsTrigger>
              </TabsList>

              <TabsContent value="workout" className="space-y-4 mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">7-Day Workout Program</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => speakSection("workout")}
                    disabled={audioLoading}
                  >
                    {audioLoading && playing === "workout" ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : playing === "workout" ? (
                      <VolumeX className="h-4 w-4 mr-2" />
                    ) : (
                      <Volume2 className="h-4 w-4 mr-2" />
                    )}
                    {playing === "workout" ? "Stop" : "Listen"}
                  </Button>
                </div>

                <Separator />

                <div className="prose prose-sm max-w-none">
                  {renderContent(plan.workout)}
                </div>

                <Separator />

                <div className="space-y-3">
                  <p className="text-sm font-medium">Generate Exercise Images</p>
                  <div className="flex flex-wrap gap-2">
                    {["Push-ups", "Squats", "Deadlifts", "Lunges", "Plank"].map(
                      (exercise) => (
                        <Button
                          key={exercise}
                          variant="outline"
                          size="sm"
                          onClick={() => generateImage(exercise, "exercise")}
                          disabled={imageLoading}
                        >
                          {exercise}
                        </Button>
                      )
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="diet" className="space-y-4 mt-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">7-Day Nutrition Plan</h3>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => speakSection("diet")}
                    disabled={audioLoading}
                  >
                    {audioLoading && playing === "diet" ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : playing === "diet" ? (
                      <VolumeX className="h-4 w-4 mr-2" />
                    ) : (
                      <Volume2 className="h-4 w-4 mr-2" />
                    )}
                    {playing === "diet" ? "Stop" : "Listen"}
                  </Button>
                </div>

                <Separator />

                <div className="prose prose-sm max-w-none">
                  {renderContent(plan.diet)}
                </div>

                <Separator />

                <div className="space-y-3">
                  <p className="text-sm font-medium">Generate Meal Images</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Grilled Chicken",
                      "Salmon",
                      "Greek Salad",
                      "Oatmeal",
                      "Smoothie",
                    ].map((meal) => (
                      <Button
                        key={meal}
                        variant="outline"
                        size="sm"
                        onClick={() => generateImage(meal, "meal")}
                        disabled={imageLoading}
                      >
                        {meal}
                      </Button>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="tips" className="space-y-6 mt-6">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Professional Tips</h3>
                  <Separator className="mb-4" />
                  <div className="prose prose-sm max-w-none">
                    {renderContent(plan.tips)}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold mb-4">Motivation</h3>
                  <Separator className="mb-4" />
                  <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                    {plan.motivation}
                  </blockquote>
                </div>
              </TabsContent>
            </Tabs>

            {(imageUrl || imageLoading) && (
              <div className="mt-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-base">
                      {imageLabel || "Generated Image"}
                    </CardTitle>
                    {imageUrl && !imageLoading && (
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setImageFullscreen(true)}
                        >
                          <ZoomIn className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setImageUrl(null)
                            setImageLabel(null)
                          }}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    )}
                  </CardHeader>
                  <CardContent>
                    {imageLoading ? (
                      <div className="flex flex-col items-center justify-center h-64 bg-muted rounded">
                        <Loader2 className="h-12 w-12 animate-spin mb-4" />
                        <p className="text-sm text-muted-foreground">
                          Generating image...
                        </p>
                      </div>
                    ) : imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={imageLabel || "AI Generated"}
                        className="w-full h-auto rounded"
                        onError={() => {
                          toast.error("Failed to load image")
                          setImageUrl(null)
                        }}
                      />
                    ) : null}
                  </CardContent>
                </Card>
              </div>
            )}

            {imageFullscreen && imageUrl && (
              <div
                className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
                onClick={() => setImageFullscreen(false)}
              >
                <Button
                  variant="outline"
                  size="icon"
                  className="absolute top-4 right-4"
                  onClick={() => setImageFullscreen(false)}
                >
                  <X className="h-5 w-5" />
                </Button>
                <img
                  src={imageUrl}
                  alt={imageLabel || "AI Generated"}
                  className="max-w-full max-h-[90vh] object-contain"
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
