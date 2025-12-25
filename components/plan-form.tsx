"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { GeneratedPlan } from "@/lib/types"

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  age: z.number().min(12).max(90),
  gender: z.string().min(1),
  heightCm: z.number().min(100).max(250),
  weightKg: z.number().min(30).max(300),
  fitnessGoal: z.enum(["weight-loss", "muscle-gain", "recomp", "endurance"]),
  level: z.enum(["beginner", "intermediate", "advanced"]),
  location: z.enum(["home", "gym", "outdoor"]),
  diet: z.enum(["veg", "non-veg", "vegan", "keto"]),
})

type FormData = z.infer<typeof formSchema>

interface Props {
  onPlanGenerated: (plan: GeneratedPlan) => void
  onStartGenerating: () => void
}

export function PlanForm({ onPlanGenerated, onStartGenerating }: Props) {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      age: 25,
      gender: "Male",
      heightCm: 175,
      weightKg: 70,
      fitnessGoal: "recomp" as const,
      level: "intermediate" as const,
      location: "gym" as const,
      diet: "non-veg" as const,
    },
  })

  const onSubmit = async (data: FormData) => {
    onStartGenerating()

    try {
      const res = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: data }),
      })

      if (!res.ok) throw new Error("Generation failed")

      const newPlan = await res.json()
      onPlanGenerated(newPlan)
      toast.success("Your fitness plan is ready")
    } catch (error) {
      toast.error("Failed to generate plan. Please try again.")
      window.location.reload()
    }
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold text-foreground">
            Trainwise
          </h1>
          <p className="text-muted-foreground">
            AI-powered personalized fitness and nutrition planning
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Create Your Fitness Plan</CardTitle>
            <CardDescription>
              Fill in your details to receive a customized workout and diet plan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      {...form.register("name")}
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.name.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      {...form.register("age", { valueAsNumber: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Input
                      id="gender"
                      placeholder="Male/Female/Other"
                      {...form.register("gender")}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="heightCm">Height (cm)</Label>
                    <Input
                      id="heightCm"
                      type="number"
                      {...form.register("heightCm", { valueAsNumber: true })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weightKg">Weight (kg)</Label>
                    <Input
                      id="weightKg"
                      type="number"
                      {...form.register("weightKg", { valueAsNumber: true })}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Fitness Goals
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Primary Goal</Label>
                    <Select
                      value={form.watch("fitnessGoal")}
                      onValueChange={(val) =>
                        form.setValue("fitnessGoal", val as FormData["fitnessGoal"])
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="weight-loss">Weight Loss</SelectItem>
                        <SelectItem value="muscle-gain">Muscle Gain</SelectItem>
                        <SelectItem value="recomp">Body Recomposition</SelectItem>
                        <SelectItem value="endurance">Endurance</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Experience Level</Label>
                    <Select
                      value={form.watch("level")}
                      onValueChange={(val) =>
                        form.setValue("level", val as FormData["level"])
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Preferences
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Workout Location</Label>
                    <Select
                      value={form.watch("location")}
                      onValueChange={(val) =>
                        form.setValue("location", val as FormData["location"])
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="home">Home</SelectItem>
                        <SelectItem value="gym">Gym</SelectItem>
                        <SelectItem value="outdoor">Outdoor</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Diet Preference</Label>
                    <Select
                      value={form.watch("diet")}
                      onValueChange={(val) =>
                        form.setValue("diet", val as FormData["diet"])
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="veg">Vegetarian</SelectItem>
                        <SelectItem value="non-veg">Non-Vegetarian</SelectItem>
                        <SelectItem value="vegan">Vegan</SelectItem>
                        <SelectItem value="keto">Keto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Generate My Fitness Plan
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
