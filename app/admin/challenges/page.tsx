"use client"

import { NavBar } from "@/components/nav-bar"
import { ChallengeForm } from "@/components/challenge-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState, useEffect } from "react"
import type { Challenge } from "@/lib/types"
import { Trash2, Edit2 } from "lucide-react"
import { db, id } from "@/lib/db"

export default function ChallengesPage() {
  const { data: queryData, isLoading: queryLoading } = db.useQuery({
    challenges: {},
    workouts: {},
  })

  const [challenges, setChallenges] = useState<Challenge[]>([])
  const [workoutTitles, setWorkoutTitles] = useState<string[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const isLoading = queryLoading

  useEffect(() => {
    if (queryData?.challenges) {
      setChallenges(Object.values(queryData.challenges))
    }
    if (queryData?.workouts) {
      const workouts = Object.values(queryData.workouts) as any[]
      setWorkoutTitles(workouts.map((w) => w.id || w.name))
    }
  }, [queryData])

  const handleSave = async (challenge: Challenge) => {
    setIsSaving(true)
    try {
      if (editingId) {
        await db.transact(
          db.tx.challenges[editingId].update({
            name: challenge.name,
            description: challenge.description,
            startDate: challenge.startDate,
            endDate: challenge.endDate,
            imageUrl: challenge.imageUrl,
            workoutIds: challenge.workoutIds,
          }),
        )
        setEditingId(null)
      } else {
        await db.transact(
          db.tx.challenges[id()].update({
            name: challenge.name,
            description: challenge.description,
            startDate: challenge.startDate,
            endDate: challenge.endDate,
            imageUrl: challenge.imageUrl,
            workoutIds: challenge.workoutIds,
            createdAt: new Date().toISOString(),
          }),
        )
      }
      setShowForm(false)
    } catch (error) {
      console.error("Error saving challenge:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (challengeId: string) => {
    try {
      await db.transact(db.tx.challenges[challengeId].delete())
    } catch (error) {
      console.error("Error deleting challenge:", error)
    }
  }

  const editingChallenge = editingId ? challenges.find((c) => c.id === editingId) : undefined

  return (
    <>
      <NavBar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Challenges</h1>
            <p className="text-muted-foreground mt-2">Create and manage fitness challenges</p>
          </div>
          {!showForm && <Button onClick={() => setShowForm(true)}>Create Challenge</Button>}
        </div>

        {showForm ? (
          <div className="mb-8">
            <ChallengeForm
              workoutTitles={workoutTitles}
              onSubmit={handleSave}
              initialData={editingChallenge}
              isLoading={isSaving}
            />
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
            {challenges.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No challenges yet. Create your first challenge!
                </CardContent>
              </Card>
            ) : (
              challenges.map((challenge) => (
                <Card key={challenge.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{challenge.name}</CardTitle>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingId(challenge.id)
                            setShowForm(true)
                          }}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(challenge.id)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{challenge.description}</p>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">{challenge.startDate}</span>
                        <p className="text-muted-foreground">start date</p>
                      </div>
                      <div>
                        <span className="font-semibold">{challenge.endDate}</span>
                        <p className="text-muted-foreground">end date</p>
                      </div>
                      <div>
                        <span className="font-semibold">{challenge.workoutIds.length}</span>
                        <p className="text-muted-foreground">workouts</p>
                      </div>
                    </div>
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
