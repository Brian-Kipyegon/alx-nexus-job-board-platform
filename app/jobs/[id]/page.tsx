"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Building, MapPin, Clock, DollarSign, Users, Calendar, Heart, Share2, Briefcase, ArrowLeft } from 'lucide-react'

interface Job {
  id: number
  title: string
  company_name: string
  location: string
  salary: string
  job_type: string
  category: string
  description: string
  industry: string
  posted_at: string
  expires_at: string | null
  view_count: number
  status: string
  posted_by: string
}

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [job, setJob] = useState<Job | null>(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [coverLetter, setCoverLetter] = useState("")
  const [applicationSuccess, setApplicationSuccess] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (params.id) {
      fetchJob()
    }
  }, [params.id])

  const fetchJob = async () => {
    try {
      const response = await fetch(`https://mysite-z2xs.onrender.com/api/jobs/${params.id}/`)
      if (response.ok) {
        const data = await response.json()
        setJob(data)
      } else {
        setError("Job not found")
      }
    } catch (error) {
      setError("Error loading job details")
    } finally {
      setLoading(false)
    }
  }

  const handleApply = async () => {
    setApplying(true)
    setError("")

    try {
      const authToken = localStorage.getItem("authToken")
      if (!authToken) {
        router.push("/auth/login")
        return
      }

      const response = await fetch(`https://mysite-z2xs.onrender.com/api/jobs/${params.id}/apply/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${authToken}`
        },
        body: JSON.stringify({
          job: job?.id,
          cover_letter: coverLetter
        })
      })

      if (response.ok) {
        setApplicationSuccess(true)
        setCoverLetter("")
      } else {
        const errorData = await response.json()
        setError(errorData.message || "Failed to submit application")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setApplying(false)
    }
  }

  const formatJobType = (type: string) => {
    const typeMap: { [key: string]: string } = {
      FT: "Full-time",
      PT: "Part-time", 
      CT: "Contract",
      IN: "Internship",
      FR: "Freelance"
    }
    return typeMap[type] || type
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (error || !job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-2">Job Not Found</h2>
            <p className="text-gray-600 mb-4">The job you're looking for doesn't exist or has been removed.</p>
            <Link href="/jobs">
              <Button>Browse All Jobs</Button>
            </Link>
          </CardContent>
        </Card>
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
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="ghost">Sign In</Button>
              </Link>
              <Link href="/auth/register">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/jobs">
            <Button variant="ghost" className="mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Jobs
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="secondary">{job.category}</Badge>
                      <Badge variant="outline">{formatJobType(job.job_type)}</Badge>
                      <Badge variant={job.status === "OPEN" ? "default" : "secondary"}>
                        {job.status}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
                    <CardDescription className="text-lg">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center">
                          <Building className="h-4 w-4 mr-1" />
                          {job.company_name}
                        </span>
                        <span className="flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {job.location}
                        </span>
                      </div>
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div className="text-center">
                    <DollarSign className="h-5 w-5 mx-auto mb-1 text-green-600" />
                    <div className="text-sm font-medium">{job.salary}</div>
                    <div className="text-xs text-gray-500">Salary</div>
                  </div>
                  <div className="text-center">
                    <Clock className="h-5 w-5 mx-auto mb-1 text-blue-600" />
                    <div className="text-sm font-medium">{formatJobType(job.job_type)}</div>
                    <div className="text-xs text-gray-500">Type</div>
                  </div>
                  <div className="text-center">
                    <Users className="h-5 w-5 mx-auto mb-1 text-purple-600" />
                    <div className="text-sm font-medium">{job.view_count}</div>
                    <div className="text-xs text-gray-500">Views</div>
                  </div>
                  <div className="text-center">
                    <Calendar className="h-5 w-5 mx-auto mb-1 text-orange-600" />
                    <div className="text-sm font-medium">{formatDate(job.posted_at)}</div>
                    <div className="text-xs text-gray-500">Posted</div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3">Job Description</h3>
                    <div className="prose max-w-none">
                      <p className="text-gray-700 whitespace-pre-wrap">{job.description}</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Company Information</h3>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <Building className="h-4 w-4 mr-2 text-gray-500" />
                        <span className="font-medium mr-2">Company:</span>
                        <span>{job.company_name}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-2 text-gray-500" />
                        <span className="font-medium mr-2">Industry:</span>
                        <span>{job.industry}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                        <span className="font-medium mr-2">Location:</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                  </div>

                  {job.expires_at && (
                    <>
                      <Separator />
                      <div>
                        <h3 className="text-lg font-semibold mb-3">Application Deadline</h3>
                        <div className="flex items-center text-orange-600">
                          <Calendar className="h-4 w-4 mr-2" />
                          <span>{formatDate(job.expires_at)}</span>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card>
              <CardHeader>
                <CardTitle>Apply for this Job</CardTitle>
                <CardDescription>
                  Submit your application with a personalized cover letter
                </CardDescription>
              </CardHeader>
              <CardContent>
                {applicationSuccess ? (
                  <Alert>
                    <AlertDescription>
                      Your application has been submitted successfully! The recruiter will review it and get back to you.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full" size="lg">
                        Apply Now
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Apply for {job.title}</DialogTitle>
                        <DialogDescription>
                          Write a cover letter to introduce yourself and explain why you're interested in this position.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        {error && (
                          <Alert variant="destructive">
                            <AlertDescription>{error}</AlertDescription>
                          </Alert>
                        )}
                        <div>
                          <Label htmlFor="cover-letter">Cover Letter</Label>
                          <Textarea
                            id="cover-letter"
                            placeholder="Dear Hiring Manager,&#10;&#10;I am writing to express my interest in the position..."
                            value={coverLetter}
                            onChange={(e) => setCoverLetter(e.target.value)}
                            rows={8}
                            className="mt-2"
                          />
                        </div>
                        <div className="flex gap-2">
                          <Button 
                            onClick={handleApply} 
                            disabled={applying || !coverLetter.trim()}
                            className="flex-1"
                          >
                            {applying ? "Submitting..." : "Submit Application"}
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <Heart className="h-4 w-4 mr-2" />
                  Save Job
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share Job
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Building className="h-4 w-4 mr-2" />
                  View Company Profile
                </Button>
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                      <h4 className="font-medium text-sm">Frontend Developer</h4>
                      <p className="text-xs text-gray-600">TechCorp • San Francisco</p>
                      <p className="text-xs text-green-600 font-medium">$100k - $120k</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
