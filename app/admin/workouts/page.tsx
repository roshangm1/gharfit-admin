"use client"

import { NavBar } from "@/components/nav-bar"
import { WorkoutForm } from "@/components/workout-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState, useMemo } from "react"
import type { Workout } from "@/lib/types"
import { Trash2, Edit2, ChevronDown, ChevronUp } from "lucide-react"
import { db, id } from "@/lib/db"

export default function WorkoutsPage() {
  const [expandedWorkouts, setExpandedWorkouts] = useState<Set<string>>(new Set())
  
  // Query exercises only when workouts are expanded
  const queryConfig = useMemo(() => {
    const config: any = {
      workouts: {},
    }
    if (expandedWorkouts.size > 0) {
      config.exercises = {}
    }
    return config
  }, [expandedWorkouts])

  const { isLoading, error, data } = db.useQuery(queryConfig)

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const workouts = (data as any)?.workouts ? Object.values((data as any).workouts) : []
  
  // Get exercises grouped by workoutId, filtered to only expanded workouts
  const exercisesByWorkoutId = useMemo(() => {
    if (!(data as any)?.exercises || expandedWorkouts.size === 0) return {}
    const exercises = Object.values((data as any).exercises) as any[]
    const grouped: Record<string, any[]> = {}
    exercises.forEach((exercise: any) => {
      // Only include exercises for expanded workouts
      if (expandedWorkouts.has(exercise.workoutId)) {
        if (!grouped[exercise.workoutId]) {
          grouped[exercise.workoutId] = []
        }
        grouped[exercise.workoutId].push(exercise)
      }
    })
    // Sort exercises by order if available
    Object.keys(grouped).forEach((workoutId) => {
      grouped[workoutId].sort((a, b) => (a.order || 0) - (b.order || 0))
    })
    return grouped
  }, [data, expandedWorkouts])

  const handleSave = async (workout: Workout) => {
    setIsSaving(true)
    try {
      if (editingId) {
        await db.transact(
          db.tx.workouts[editingId].update({
            title: workout.title,
            culturalName: workout.culturalName,
            description: workout.description,
            duration: workout.duration,
            difficulty: workout.difficulty,
            equipment: workout.equipment,
            category: workout.category,
            caloriesBurn: workout.caloriesBurn,
            imageUrl: workout.imageUrl,
            exercises: workout.exercises,
          }),
        )
        setEditingId(null)
      } else {
        await db.transact(
          db.tx.workouts[id()].update({
            title: workout.title,
            culturalName: workout.culturalName,
            description: workout.description,
            duration: workout.duration,
            difficulty: workout.difficulty,
            equipment: workout.equipment,
            category: workout.category,
            caloriesBurn: workout.caloriesBurn,
            imageUrl: workout.imageUrl,
            exercises: workout.exercises,
            createdAt: new Date().toISOString(),
          }),
        )
      }
      setShowForm(false)
    } catch (error) {
      console.error("Error saving workout:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (workoutId: string) => {
    try {
      await db.transact(db.tx.workouts[workoutId].delete())
    } catch (error) {
      console.error("Error deleting workout:", error)
    }
  }

  const toggleExpanded = (workoutId: string) => {
    const newExpanded = new Set(expandedWorkouts)
    if (newExpanded.has(workoutId)) {
      newExpanded.delete(workoutId)
    } else {
      newExpanded.add(workoutId)
    }
    setExpandedWorkouts(newExpanded)
  }

  const editingWorkout = editingId ? (workouts as Workout[]).find((w) => w.id === editingId) : undefined

  if (isLoading) {
    return (
      <>
        <NavBar />
        <main className="container mx-auto px-4 py-8">
          <p className="text-muted-foreground">Loading workouts...</p>
        </main>
      </>
    )
  }

  if (error) {
    return (
      <>
        <NavBar />
        <main className="container mx-auto px-4 py-8">
          <p className="text-destructive">Error loading workouts: {error.message}</p>
        </main>
      </>
    )
  }

  return (
    <>
      <NavBar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Workouts</h1>
            <p className="text-muted-foreground mt-2">Manage your fitness workouts</p>
          </div>
          {!showForm && <Button onClick={() => setShowForm(true)}>Create Workout</Button>}
        </div>

        {showForm ? (
          <div className="mb-8">
            <WorkoutForm onSubmit={handleSave} initialData={editingWorkout} isLoading={isSaving} />
            <Button
              onClick={() => {
                setShowForm(false)
                setEditingId(null)
              }}
              variant="outline"
              className="mt-4"
            >
              Cancel
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {workouts.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No workouts yet. Create your first workout!
                </CardContent>
              </Card>
            ) : (
              (workouts as Workout[]).map((workout) => (
                <Card key={workout.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle>{workout.title}</CardTitle>
                        {workout.culturalName && (
                          <p className="text-sm text-muted-foreground mt-1">{workout.culturalName}</p>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => toggleExpanded(workout.id)}>
                          {expandedWorkouts.has(workout.id) ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingId(workout.id)
                            setShowForm(true)
                          }}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(workout.id)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{workout.description}</p>
                    <div className="grid grid-cols-4 gap-4 text-sm mb-4">
                      <div>
                        <span className="font-semibold">{workout.duration}</span>
                        <p className="text-muted-foreground">min</p>
                      </div>
                      <div>
                        <span className="font-semibold capitalize">{workout.difficulty}</span>
                        <p className="text-muted-foreground">difficulty</p>
                      </div>
                      <div>
                        <span className="font-semibold">{workout.caloriesBurn}</span>
                        <p className="text-muted-foreground">calories</p>
                      </div>
                      <div>
                        <span className="font-semibold">{exercisesByWorkoutId[workout.id]?.length || 0}</span>
                        <p className="text-muted-foreground">exercises</p>
                      </div>
                    </div>

                    {expandedWorkouts.has(workout.id) && exercisesByWorkoutId[workout.id] && exercisesByWorkoutId[workout.id].length > 0 && (
                      <div className="mt-4 pt-4 border-t">
                        <h4 className="font-semibold mb-3">Exercises</h4>
                        <div className="space-y-3">
                          {exercisesByWorkoutId[workout.id].map((exercise, index) => (
                            <div key={exercise.id} className="bg-muted p-3 rounded-lg">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <p className="font-medium">
                                    {index + 1}. {exercise.name}
                                  </p>
                                  {exercise.duration && exercise.reps && (
                                    <p className="text-xs text-muted-foreground mt-1">
                                      {exercise.duration}s • {exercise.reps}
                                    </p>
                                  )}
                                </div>
                              </div>
                              {exercise.videoUrl && (
                                <p className="text-xs text-blue-600 mb-2 truncate">
                                  Video:{" "}
                                  <a
                                    href={exercise.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline"
                                  >
                                    View
                                  </a>
                                </p>
                              )}
                              {exercise.instructions && Array.isArray(exercise.instructions) && exercise.instructions.length > 0 && (
                                <div className="mt-2">
                                  <p className="text-xs font-semibold text-muted-foreground mb-1">Instructions:</p>
                                  <ol className="text-xs space-y-1 ml-4">
                                    {exercise.instructions.map((instruction: string, i: number) => (
                                      <li key={i} className="list-decimal text-muted-foreground">
                                        {instruction}
                                      </li>
                                    ))}
                                  </ol>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}
      </main>
    </>
  )
}
