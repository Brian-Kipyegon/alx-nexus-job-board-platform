"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Briefcase, FileText, Heart, User, TrendingUp, Clock, CheckCircle, XCircle, Eye, Building, MapPin } from 'lucide-react'
import { NotificationSystem } from "@/components/notification-system"

interface Application {
  id: number
  job: number
  status: string
  applied_at: string
  cover_letter: string
}

interface SavedJob {
  id: number
  job: number
  job_title: string
  saved_at: string
}

interface Profile {
  id: number
  first_name: string
  last_name: string
  job_title: string
  profile_completed: boolean
  bio: string
  skills: string
}

export default function DashboardPage() {
  const [applications, setApplications] = useState<Application[]>([])
  const [savedJobs, setSavedJobs] = useState<SavedJob[]>([])
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const authToken = localStorage.getItem("authToken")
      if (!authToken) {
        window.location.href = "/auth/login"
        return
      }

      // Fetch applications
      const appsResponse = await fetch("https://mysite-z2xs.onrender.com/api/applications/recruiter/", {
        headers: { "Authorization": `Basic ${authToken}` }
      })
      if (appsResponse.ok) {
        const appsData = await appsResponse.json()
        setApplications(appsData.results || [])
      }

      // Fetch saved jobs
      const savedResponse = await fetch("https://mysite-z2xs.onrender.com/api/saved-jobs/", {
        headers: { "Authorization": `Basic ${authToken}` }
      })
      if (savedResponse.ok) {
        const savedData = await savedResponse.json()
        setSavedJobs(savedData.results || [])
      }

      // Fetch profile
      const profileResponse = await fetch("https://mysite-z2xs.onrender.com/api/users/profile/update/", {
        headers: { "Authorization": `Basic ${authToken}` }
      })
      if (profileResponse.ok) {
        const profileData = await profileResponse.json()
        setProfile(profileData)
      }

    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "PENDING":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "REVIEWED":
        return <Eye className="h-4 w-4 text-blue-500" />
      case "INTERVIEW":
        return <User className="h-4 w-4 text-purple-500" />
      case "HIRED":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "REJECTED":
        return <XCircle className="h-4 w-4 text-red-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-yellow-100 text-yellow-800"
      case "REVIEWED":
        return "bg-blue-100 text-blue-800"
      case "INTERVIEW":
        return "bg-purple-100 text-purple-800"
      case "HIRED":
        return "bg-green-100 text-green-800"
      case "REJECTED":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    })
  }

  const stats = [
    {
      title: "Applications Sent",
      value: applications.length,
      icon: FileText,
      color: "text-blue-600"
    },
    {
      title: "Saved Jobs",
      value: savedJobs.length,
      icon: Heart,
      color: "text-red-600"
    },
    {
      title: "Profile Views",
      value: 42,
      icon: Eye,
      color: "text-green-600"
    },
    {
      title: "Response Rate",
      value: "68%",
      icon: TrendingUp,
      color: "text-purple-600"
    }
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <Briefcase className="h-8 w-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">JobBoard</span>
            </Link>
            <nav className="hidden md:flex space-x-8">
              <Link href="/jobs" className="text-gray-700 hover:text-blue-600">Find Jobs</Link>
              <Link href="/companies" className="text-gray-700 hover:text-blue-600">Companies</Link>
              <Link href="/dashboard" className="text-blue-600 font-medium">Dashboard</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/profile">
                <Button variant="ghost">Profile</Button>
              </Link>
              <Button variant="outline">Sign Out</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Welcome back, {profile?.first_name || "User"}!
              </h1>
              <p className="text-gray-600">
                Track your applications and manage your job search
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/jobs">
                <Button>Browse Jobs</Button>
              </Link>
              <Link href="/profile">
                <Button variant="outline">Update Profile</Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Profile Completion Alert */}
        {profile && !profile.profile_completed && (
          <Card className="mb-8 border-orange-200 bg-orange-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-orange-800">Complete Your Profile</h3>
                  <p className="text-orange-700 text-sm">
                    Complete your profile to increase your chances of getting hired
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <Progress value={60} className="w-32" />
                  <Link href="/profile">
                    <Button size="sm">Complete Now</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="applications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="applications">My Applications</TabsTrigger>
            <TabsTrigger value="saved">Saved Jobs</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="profile">Profile Overview</TabsTrigger>
          </TabsList>

          {/* Applications Tab */}
          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>
                  Track the status of your job applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                {applications.length === 0 ? (
                  <div className="text-center py-8">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
                    <p className="text-gray-600 mb-4">Start applying to jobs to see them here</p>
                    <Link href="/jobs">
                      <Button>Browse Jobs</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((application) => (
                      <div key={application.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-3">
                            {getStatusIcon(application.status)}
                            <div>
                              <h4 className="font-medium">Job Application #{application.id}</h4>
                              <p className="text-sm text-gray-600">
                                Applied on {formatDate(application.applied_at)}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(application.status)}>
                            {application.status}
                          </Badge>
                        </div>
                        {application.cover_letter && (
                          <p className="text-sm text-gray-700 line-clamp-2">
                            {application.cover_letter}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Saved Jobs Tab */}
          <TabsContent value="saved">
            <Card>
              <CardHeader>
                <CardTitle>Saved Jobs</CardTitle>
                <CardDescription>
                  Jobs you've saved for later review
                </CardDescription>
              </CardHeader>
              <CardContent>
                {savedJobs.length === 0 ? (
                  <div className="text-center py-8">
                    <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No saved jobs</h3>
                    <p className="text-gray-600 mb-4">Save interesting jobs to review them later</p>
                    <Link href="/jobs">
                      <Button>Browse Jobs</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {savedJobs.map((savedJob) => (
                      <div key={savedJob.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium">{savedJob.job_title}</h4>
                            <p className="text-sm text-gray-600">
                              Saved on {formatDate(savedJob.saved_at)}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Link href={`/jobs/${savedJob.job}`}>
                              <Button size="sm">View Job</Button>
                            </Link>
                            <Button size="sm" variant="outline">Remove</Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <NotificationSystem />
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>
                    Your professional profile details
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {profile ? (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                          <AvatarImage src="/placeholder.svg?height=64&width=64" />
                          <AvatarFallback>
                            {profile.first_name?.[0]}{profile.last_name?.[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h3 className="text-lg font-semibold">
                            {profile.first_name} {profile.last_name}
                          </h3>
                          <p className="text-gray-600">{profile.job_title || "Job Title Not Set"}</p>
                        </div>
                      </div>
                      
                      {profile.bio && (
                        <div>
                          <h4 className="font-medium mb-2">Bio</h4>
                          <p className="text-gray-700">{profile.bio}</p>
                        </div>
                      )}
                      
                      {profile.skills && (
                        <div>
                          <h4 className="font-medium mb-2">Skills</h4>
                          <p className="text-gray-700">{profile.skills}</p>
                        </div>
                      )}
                      
                      <div className="pt-4">
                        <Link href="/profile">
                          <Button>Edit Profile</Button>
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <User className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Profile not found</h3>
                      <p className="text-gray-600 mb-4">Create your profile to get started</p>
                      <Link href="/profile">
                        <Button>Create Profile</Button>
                      </Link>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Link href="/jobs">
                      <Button variant="outline" className="w-full justify-start">
                        <Briefcase className="h-4 w-4 mr-2" />
                        Browse Jobs
                      </Button>
                    </Link>
                    <Link href="/profile">
                      <Button variant="outline" className="w-full justify-start">
                        <User className="h-4 w-4 mr-2" />
                        Update Profile
                      </Button>
                    </Link>
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Upload Resume
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Job Alerts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600 mb-4">
                      Get notified about new jobs matching your preferences
                    </p>
                    <Button variant="outline" className="w-full">
                      Set Up Alerts
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
