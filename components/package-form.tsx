"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import type { Package } from "@/lib/types"

interface PackageFormProps {
  workoutTitles: string[]
  onSubmit: (pkg: Package) => void
  initialData?: Package
  isLoading?: boolean
}

export function PackageForm({ workoutTitles, onSubmit, initialData, isLoading }: PackageFormProps) {
  const [formData, setFormData] = useState<Partial<Package>>(
    initialData || {
      name: "",
      goal: "",
      description: "",
      duration: 30,
      price: 0,
      imageUrl: "",
      workoutIds: [],
      dietPlan: "",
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
    if (formData.name && formData.goal) {
      onSubmit({
        id: initialData?.id || `package-${Date.now()}`,
        name: formData.name,
        goal: formData.goal,
        description: formData.description || "",
        duration: formData.duration || 30,
        price: formData.price || 0,
        imageUrl: formData.imageUrl || "",
        workoutIds: selectedWorkouts,
        dietPlan: formData.dietPlan,
        createdAt: initialData?.createdAt || new Date().toISOString(),
      })
    }
  }

  const goals = [
    "Weight Loss Journey",
    "Endurance Builder",
    "Flexibility",
    "Muscle Gain",
    "Athletic Performance",
    "Stress Relief",
  ]

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>{initialData ? "Edit Package" : "Create New Package"}</CardTitle>
        <CardDescription>Create fitness packages tailored to user goals</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Package Name</label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., 30-Day Starter"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Goal</label>
              <select
                required
                value={formData.goal}
                onChange={(e) => setFormData((prev) => ({ ...prev, goal: e.target.value }))}
                className="w-full px-3 py-2 border rounded-md border-input bg-background"
              >
                <option value="">Select a goal...</option>
                {goals.map((goal) => (
                  <option key={goal} value={goal}>
                    {goal}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="What does this package include?"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium">Duration (days)</label>
              <Input
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData((prev) => ({ ...prev, duration: Number.parseInt(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Price ($)</label>
              <Input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData((prev) => ({ ...prev, price: Number.parseFloat(e.target.value) }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Image URL</label>
              <Input
                value={formData.imageUrl}
                onChange={(e) => setFormData((prev) => ({ ...prev, imageUrl: e.target.value }))}
                placeholder="https://..."
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Diet Plan (Optional)</label>
            <Textarea
              value={formData.dietPlan}
              onChange={(e) => setFormData((prev) => ({ ...prev, dietPlan: e.target.value }))}
              placeholder="Describe the diet plan included in this package..."
              rows={3}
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
            {isLoading ? "Saving..." : initialData ? "Update Package" : "Create Package"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
