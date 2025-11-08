"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Workout, Exercise } from "@/lib/types"
import { X } from "lucide-react"

interface WorkoutFormProps {
  onSubmit: (workout: Workout) => void
  initialData?: Workout
  isLoading?: boolean
}

export function WorkoutForm({ onSubmit, initialData, isLoading }: WorkoutFormProps) {
  const [formData, setFormData] = useState<Partial<Workout>>(
    initialData || {
      title: "",
      culturalName: "",
      description: "",
      duration: 30,
      difficulty: "intermediate",
      equipment: [],
      category: "cardio",
      caloriesBurn: 200,
      imageUrl: "",
      exercises: [],
    },
  )

  const [newExercise, setNewExercise] = useState<Partial<Exercise>>({
    name: "",
    duration: 0,
    reps: "",
    videoUrl: "",
    instructions: [],
  })

  const [newInstruction, setNewInstruction] = useState("")

  const handleAddExercise = () => {
    if (newExercise.name) {
      const exercise: Exercise = {
        id: `ex-${Date.now()}`,
        name: newExercise.name,
        duration: newExercise.duration,
        reps: newExercise.reps,
        videoUrl: newExercise.videoUrl,
        instructions: newExercise.instructions || [],
      }
      setFormData((prev) => ({
        ...prev,
        exercises: [...(prev.exercises || []), exercise],
      }))
      setNewExercise({
        name: "",
        duration: 0,
        reps: "",
        videoUrl: "",
        instructions: [],
      })
    }
  }

  const handleAddInstruction = () => {
    if (newInstruction.trim()) {
      setNewExercise((prev) => ({
        ...prev,
        instructions: [...(prev.instructions || []), newInstruction],
      }))
      setNewInstruction("")
    }
  }

  const handleRemoveExercise = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      exercises: prev.exercises?.filter((ex) => ex.id !== id),
    }))
  }

  const handleRemoveInstruction = (index: number) => {
    setNewExercise((prev) => ({
      ...prev,
      instructions: prev.instructions?.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.title && formData.exercises?.length) {
      onSubmit({
        id: initialData?.id || `workout-${Date.now()}`,
        title: formData.title,
        culturalName: formData.culturalName,
        description: formData.description || "",
        duration: formData.duration || 30,
        difficulty: formData.difficulty as any,
        equipment: formData.equipment || [],
        category: formData.category || "cardio",
        caloriesBurn: formData.caloriesBurn || 200,
        imageUrl: formData.imageUrl || "",
        exercises: formData.exercises || [],
        createdAt: initialData?.createdAt || new Date().toISOString(),
      })
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>{initialData ? "Edit Workout" : "Create New Workout"}</CardTitle>
        <CardDescription>Add exercises and details for your workout</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Workout Title</label>
              <Input
                required
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Himalayan HIIT"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Cultural Name</label>
              <Input
                value={formData.culturalName}
                onChange={(e) => setFormData((prev) => ({ ...prev, culturalName: e.target.value }))}
                placeholder="e.g., हिमालयन HIIT"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your workout..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Duration (minutes)</label>
              <Input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData((prev) => ({ ...prev, duration: Number.parseInt(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Calories Burn</label>
              <Input
                type="number"
                value={formData.caloriesBurn}
                onChange={(e) => setFormData((prev) => ({ ...prev, caloriesBurn: Number.parseInt(e.target.value) }))}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Difficulty</label>
              <Select
                value={formData.difficulty}
                onValueChange={(val) => setFormData((prev) => ({ ...prev, difficulty: val as any }))}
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
            <div>
              <label className="text-sm font-medium">Category</label>
              <Select
                value={formData.category}
                onValueChange={(val) => setFormData((prev) => ({ ...prev, category: val }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cardio">Cardio</SelectItem>
                  <SelectItem value="strength">Strength</SelectItem>
                  <SelectItem value="flexibility">Flexibility</SelectItem>
                  <SelectItem value="hiit">HIIT</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Image URL</label>
            <Input
              value={formData.imageUrl}
              onChange={(e) => setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))}
              placeholder="https://..."
            />
          </div>

          {/* Exercises Section */}
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-4">Exercises ({formData.exercises?.length || 0})</h3>

            {/* Add Exercise Form */}
            <div className="space-y-3 mb-4">
              <Input
                placeholder="Exercise name"
                value={newExercise.name}
                onChange={(e) => setNewExercise((prev) => ({ ...prev, name: e.target.value }))}
              />

              <div className="grid grid-cols-2 gap-2">
                <Input
                  type="number"
                  placeholder="Duration (seconds)"
                  value={newExercise.duration || ""}
                  onChange={(e) => setNewExercise((prev) => ({ ...prev, duration: Number.parseInt(e.target.value) }))}
                />
                <Input
                  placeholder="Reps (e.g., 3 sets of 12)"
                  value={newExercise.reps}
                  onChange={(e) => setNewExercise((prev) => ({ ...prev, reps: e.target.value }))}
                />
              </div>

              <Input
                placeholder="Video URL"
                value={newExercise.videoUrl}
                onChange={(e) => setNewExercise((prev) => ({ ...prev, videoUrl: e.target.value }))}
              />

              {/* Instructions */}
              <div>
                <div className="flex gap-2 mb-2">
                  <Input
                    placeholder="Add instruction step..."
                    value={newInstruction}
                    onChange={(e) => setNewInstruction(e.target.value)}
                  />
                  <Button type="button" onClick={handleAddInstruction} className="whitespace-nowrap">
                    Add Step
                  </Button>
                </div>
                {newExercise.instructions?.map((instr, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-muted p-2 rounded mb-1">
                    <span className="text-sm">
                      {idx + 1}. {instr}
                    </span>
                    <button type="button" onClick={() => handleRemoveInstruction(idx)} className="text-destructive">
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <Button type="button" onClick={handleAddExercise} className="w-full">
                Add Exercise
              </Button>
            </div>

            {/* Listed Exercises */}
            <div className="space-y-2">
              {formData.exercises?.map((exercise) => (
                <div key={exercise.id} className="bg-muted p-3 rounded flex justify-between items-start">
                  <div>
                    <p className="font-medium">{exercise.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {exercise.duration && `${exercise.duration}s`} {exercise.reps && `• ${exercise.reps}`}
                    </p>
                    {exercise.instructions?.length > 0 && (
                      <p className="text-xs text-muted-foreground mt-1">{exercise.instructions.length} steps</p>
                    )}
                  </div>
                  <button type="button" onClick={() => handleRemoveExercise(exercise.id)} className="text-destructive">
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Saving..." : initialData ? "Update Workout" : "Create Workout"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
