"use client"

import { NavBar } from "@/components/nav-bar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState, useEffect } from "react"

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    workouts: 0,
    challenges: 0,
    packages: 0,
  })

  useEffect(() => {
    const loadStats = async () => {
      try {
        // Note: Actual Instabase API usage would go here
        // This is a placeholder showing the structure
        setStats({
          workouts: 8,
          challenges: 3,
          packages: 5,
        })
      } catch (error) {
        console.error("Error loading stats:", error)
      }
    }

    loadStats()
  }, [])

  return (
    <>
      <NavBar />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Manage your fitness app content</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.workouts}</div>
                <p className="text-xs text-muted-foreground mt-1">Active workouts</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Challenges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.challenges}</div>
                <p className="text-xs text-muted-foreground mt-1">Running challenges</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Packages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.packages}</div>
                <p className="text-xs text-muted-foreground mt-1">Available packages</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quick Start</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="/admin/workouts" className="p-4 border rounded-lg hover:bg-muted transition-colors">
                <h3 className="font-semibold mb-2">Create Workout</h3>
                <p className="text-sm text-muted-foreground">Add a new workout routine</p>
              </a>
              <a href="/admin/challenges" className="p-4 border rounded-lg hover:bg-muted transition-colors">
                <h3 className="font-semibold mb-2">Start Challenge</h3>
                <p className="text-sm text-muted-foreground">Launch a new fitness challenge</p>
              </a>
              <a href="/admin/packages" className="p-4 border rounded-lg hover:bg-muted transition-colors">
                <h3 className="font-semibold mb-2">Create Package</h3>
                <p className="text-sm text-muted-foreground">Build a fitness package</p>
              </a>
            </CardContent>
          </Card>
        </div>
      </main>
    </>
  )
}
