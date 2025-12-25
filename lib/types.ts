export type FitnessGoal = "weight-loss" | "muscle-gain" | "recomp" | "endurance"
export type FitnessLevel = "beginner" | "intermediate" | "advanced"
export type WorkoutLocation = "home" | "gym" | "outdoor"
export type DietPreference = "veg" | "non-veg" | "vegan" | "keto"

export interface UserProfile {
  name: string
  age: number
  gender: string
  heightCm: number
  weightKg: number
  fitnessGoal: FitnessGoal
  level: FitnessLevel
  location: WorkoutLocation
  diet: DietPreference
  medicalHistory?: string
  stressLevel?: string
}

export interface GeneratedPlan {
  id: string
  createdAt: string
  profile: UserProfile
  workout: string
  diet: string
  tips: string
  motivation: string
}
