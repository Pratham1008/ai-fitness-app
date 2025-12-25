"use client"

import { useState, useEffect } from "react"
import { PlanForm } from "@/components/plan-form"
import { PlanDisplay } from "@/components/plan-display"
import { LoadingScreen } from "@/components/loading-screen"
import type { GeneratedPlan } from "@/lib/types"

const STORAGE_KEY = "trainwise-fitness-plan"

export function FitnessApp() {
  const [plan, setPlan] = useState<GeneratedPlan | null>(null)
  const [loading, setLoading] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    try {
      const savedPlan = localStorage.getItem(STORAGE_KEY)
      if (savedPlan) {
        const parsedPlan = JSON.parse(savedPlan)
        setPlan(parsedPlan)
      }
    } catch (error) {
      console.error("Error loading saved plan:", error)
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  const handlePlanGenerated = (newPlan: GeneratedPlan) => {
    setPlan(newPlan)
    setLoading(false)

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newPlan))
    } catch (error) {
      console.error("Error saving plan:", error)
    }
  }

  const handleStartGenerating = () => {
    setLoading(true)
  }

  const handleRestart = () => {
    setPlan(null)
    setLoading(false)

    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch (error) {
      console.error("Error clearing plan:", error)
    }
  }

  if (!mounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="h-12 w-12 border-4 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  if (loading) {
    return <LoadingScreen />
  }

  if (plan) {
    return <PlanDisplay plan={plan} onRestart={handleRestart} />
  }

  return (
    <PlanForm
      onPlanGenerated={handlePlanGenerated}
      onStartGenerating={handleStartGenerating}
    />
  )
}
