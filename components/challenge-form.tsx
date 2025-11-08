"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { Challenge } from "@/lib/types"

interface ChallengeFormProps {
  workoutTitles: string[]
  onSubmit: (challenge: Challenge) => void
  initialData?: Challenge
  isLoading?: boolean
}

export function ChallengeForm({ workoutTitles, onSubmit, initialData, isLoading }: ChallengeFormProps) {
  const [formData, setFormData] = useState<Partial<Challenge>>(
    initialData || {
      name: "",
      description: "",
      startDate: "",
      endDate: "",
      imageUrl: "",
      workoutIds: [],
    },
  )

  const [selectedWorkouts, setSelectedWorkouts] = useState<string[]>(initialData?.workoutIds || [])

  const handleToggleWorkout = (workoutId: string) => {
    setSelectedWorkouts((prev) =>
      prev.includes(workoutId) ? prev.filter((id) => id !== workoutId) : [...prev, workoutId],
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.startDate && formData.endDate) {
      onSubmit({
        id: initialData?.id || `challenge-${Date.now()}`,
        name: formData.name,
        description: formData.description || "",
        startDate: formData.startDate,
        endDate: formData.endDate,
        imageUrl: formData.imageUrl || "",
        workoutIds: selectedWorkouts,
        createdAt: initialData?.createdAt || new Date().toISOString(),
      })
    }
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>{initialData ? "Edit Challenge" : "Create New Challenge"}</CardTitle>
        <CardDescription>Create fitness challenges for different occasions</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-sm font-medium">Challenge Name</label>
            <Input
              required
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="e.g., Dashain Fitness, Sagarmatha Challenge"
            />
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your challenge..."
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Start Date</label>
              <Input
                type="date"
                required
                value={formData.startDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, startDate: e.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">End Date</label>
              <Input
                type="date"
                required
                value={formData.endDate}
                onChange={(e) => setFormData((prev) => ({ ...prev, endDate: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Challenge Image URL</label>
            <Input
              value={formData.imageUrl}
              onChange={(e) => setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))}
              placeholder="https://..."
            />
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-4">Select Workouts</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {workoutTitles.map((title, idx) => (
                <label key={idx} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedWorkouts.includes(title)}
                    onChange={() => handleToggleWorkout(title)}
                    className="rounded"
                  />
                  <span className="text-sm">{title}</span>
                </label>
              ))}
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Saving..." : initialData ? "Update Challenge" : "Create Challenge"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
