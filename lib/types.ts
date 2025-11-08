export interface Exercise {
  id: string
  name: string
  duration?: number
  reps?: string
  videoUrl?: string
  instructions: string[]
}

export interface Workout {
  id: string
  title: string
  culturalName?: string
  description: string
  duration: number
  difficulty: "beginner" | "intermediate" | "advanced"
  equipment: string[]
  category: string
  caloriesBurn: number
  imageUrl: string
  exercises: Exercise[]
  createdAt: string
}

export interface Challenge {
  id: string
  name: string
  description: string
  startDate: string
  endDate: string
  imageUrl: string
  workoutIds: string[]
  participants?: number
  createdAt: string
}

export interface Package {
  id: string
  name: string
  goal: string
  description: string
  duration: number
  price: number
  imageUrl: string
  workoutIds: string[]
  dietPlan?: string
  createdAt: string
}
