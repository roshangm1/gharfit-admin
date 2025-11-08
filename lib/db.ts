"use client"

import { id, i, init, type InstaQLEntity } from "@instantdb/react"

// Declare schema for the database
const schema = i.schema({
  entities: {
    workouts: i.entity({
      title: i.string(),
      culturalName: i.string().optional(),
      description: i.string(),
      duration: i.number(),
      difficulty: i.string(), // "beginner" | "intermediate" | "advanced"
      equipment: i.json(),
      category: i.string(),
      caloriesBurn: i.number(),
      imageUrl: i.string(),
      exercises: i.json(), // Array of exercises
      createdAt: i.string(),
    }),
    challenges: i.entity({
      name: i.string(),
      description: i.string(),
      startDate: i.string(),
      endDate: i.string(),
      imageUrl: i.string(),
      workoutIds: i.json(), // Array of workout IDs
      participants: i.number().optional(),
      createdAt: i.string(),
    }),
    packages: i.entity({
      name: i.string(),
      goal: i.string(),
      description: i.string(),
      duration: i.number(),
      price: i.number(),
      imageUrl: i.string(),
      workoutIds: i.json(), // Array of workout IDs
      dietPlan: i.string().optional(),
      createdAt: i.string(),
    }),
    exercises: i.entity({
      workoutId: i.string(),
      name: i.string(),
      reps: i.string().optional(),
      duration: i.number().optional(),
      instructions: i.json(), // Array of strings
      videoUrl: i.string().optional(),
      imageUrl: i.string().optional(),
      order: i.number(),
    }),
  },
})

type Workout = InstaQLEntity
type Challenge = InstaQLEntity
type Package = InstaQLEntity

const db = init({
  appId: "f69eae61-f5b0-4a15-b7ba-dffea0fa17fa",
  schema,
})

export { db, id }
export type { Workout, Challenge, Package }
