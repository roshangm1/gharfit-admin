"use client"

import { NavBar } from "@/components/nav-bar"
import { PackageForm } from "@/components/package-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import type { Package } from "@/lib/types"
import { Trash2, Edit2 } from "lucide-react"
import { db, id } from "@/lib/db"

export default function PackagesPage() {
  const { isLoading, error, data } = db.useQuery({
    packages: {},
    workouts: {},
  })

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  const packages = data?.packages ? Object.values(data.packages) : []
  const workoutTitles = data?.workouts ? Object.values(data.workouts).map((w: any) => w.title) : []

  const handleSave = async (pkg: Package) => {
    setIsSaving(true)
    try {
      if (editingId) {
        await db.transact(
          db.tx.packages[editingId].update({
            name: pkg.name,
            goal: pkg.goal,
            description: pkg.description,
            duration: pkg.duration,
            price: pkg.price,
            imageUrl: pkg.imageUrl,
            workoutIds: pkg.workoutIds,
            dietPlan: pkg.dietPlan,
          }),
        )
        setEditingId(null)
      } else {
        await db.transact(
          db.tx.packages[id()].update({
            name: pkg.name,
            goal: pkg.goal,
            description: pkg.description,
            duration: pkg.duration,
            price: pkg.price,
            imageUrl: pkg.imageUrl,
            workoutIds: pkg.workoutIds,
            dietPlan: pkg.dietPlan,
            createdAt: new Date().toISOString(),
          }),
        )
      }
      setShowForm(false)
    } catch (error) {
      console.error("Error saving package:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (packageId: string) => {
    try {
      await db.transact(db.tx.packages[packageId].delete())
    } catch (error) {
      console.error("Error deleting package:", error)
    }
  }

  const editingPackage = editingId ? (packages as Package[]).find((p) => p.id === editingId) : undefined

  if (isLoading) {
    return (
      <>
        <NavBar />
        <main className="container mx-auto px-4 py-8">
          <p className="text-muted-foreground">Loading packages...</p>
        </main>
      </>
    )
  }

  if (error) {
    return (
      <>
        <NavBar />
        <main className="container mx-auto px-4 py-8">
          <p className="text-destructive">Error loading packages: {error.message}</p>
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
            <h1 className="text-3xl font-bold">Packages</h1>
            <p className="text-muted-foreground mt-2">Manage fitness packages and memberships</p>
          </div>
          {!showForm && <Button onClick={() => setShowForm(true)}>Create Package</Button>}
        </div>

        {showForm ? (
          <div className="mb-8">
            <PackageForm
              workoutTitles={workoutTitles}
              onSubmit={handleSave}
              initialData={editingPackage}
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
            {packages.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  No packages yet. Create your first package!
                </CardContent>
              </Card>
            ) : (
              (packages as Package[]).map((pkg) => (
                <Card key={pkg.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>{pkg.name}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{pkg.goal}</p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingId(pkg.id)
                            setShowForm(true)
                          }}
                        >
                          <Edit2 size={16} />
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(pkg.id)}>
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
                    <div className="grid grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="font-semibold">${pkg.price}</span>
                        <p className="text-muted-foreground">price</p>
                      </div>
                      <div>
                        <span className="font-semibold">{pkg.duration}</span>
                        <p className="text-muted-foreground">days</p>
                      </div>
                      <div>
                        <span className="font-semibold">{(pkg.workoutIds as any)?.length || 0}</span>
                        <p className="text-muted-foreground">workouts</p>
                      </div>
                      <div>
                        <span className="font-semibold">{pkg.dietPlan ? "Yes" : "No"}</span>
                        <p className="text-muted-foreground">diet plan</p>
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
