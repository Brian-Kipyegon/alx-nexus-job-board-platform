"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Briefcase, Plus, Eye, Edit, Trash2, Users, TrendingUp, Clock, Building } from 'lucide-react'

interface Job {
  id: number
  title: string
  company_name: string
  location: string
  salary: string
  job_type: string
  category_name: string
  description: string
  industry: string
  status: string
  posted_at: string
  expires_at: string | null
  view_count: number
}

interface JobApplication {
  id: number
  applicant: string
  status: string
  applied_at: string
  cover_letter: string
  job: number
}

interface JobCategory {
  id: number
  category_name: string
}

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [applications, setApplications] = useState<JobApplication[]>([])
  const [categories, setCategories] = useState<JobCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [showJobForm, setShowJobForm] = useState(false)
  const [editingJob, setEditingJob] = useState<Job | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    company_name: "",
    location: "",
    salary: "",
    job_type: "FT",
    category_name: "",
    description: "",
    industry: "",
    expires_at: ""
  })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const jobTypes = [
    { value: "FT", label: "Full-time" },
    { value: "PT", label: "Part-time" },
    { value: "CT", label: "Contract" },
    { value: "IN", label: "Internship" },
    { value: "FR", label: "Freelance" }
  ]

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

      // Fetch jobs (assuming recruiter's jobs)
      const jobsResponse = await fetch("https://mysite-z2xs.onrender.com/api/jobs/", {
        headers: { "Authorization": `Basic ${authToken}` }
      })
      if (jobsResponse.ok) {
        const jobsData = await jobsResponse.json()
        setJobs(jobsData.results || [])
      }

      // Fetch applications
      const appsResponse = await fetch("https://mysite-z2xs.onrender.com/api/applications/recruiter/", {
        headers: { "Authorization": `Basic ${authToken}` }
      })
      if (appsResponse.ok) {
        const appsData = await appsResponse.json()
        setApplications(appsData.results || [])
      }

      // Fetch categories
      const categoriesResponse = await fetch("https://mysite-z2xs.onrender.com/api/categories/")
      if (categoriesResponse.ok) {
        const categoriesData = await categoriesResponse.json()
        setCategories(categoriesData.results || [])
      }

    } catch (error) {
      setError("Error loading dashboard data")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmitJob = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")

    try {
      const authToken = localStorage.getItem("authToken")
      const url = editingJob 
        ? `https://mysite-z2xs.onrender.com/api/jobs/${editingJob.id}/update/`
        : "https://mysite-z2xs.onrender.com/api/jobs/create/"
      
      const method = editingJob ? "PUT" : "POST"

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${authToken}`
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        setSuccess(editingJob ? "Job updated successfully!" : "Job posted successfully!")
        setShowJobForm(false)
        setEditingJob(null)
        setFormData({
          title: "",
          company_name: "",
          location: "",
          salary: "",
          job_type: "FT",
          category_name: "",
          description: "",
          industry: "",
          expires_at: ""
        })
        fetchDashboardData()
      } else {
        setError("Failed to save job")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    }
  }

  const handleEditJob = (job: Job) => {
    setEditingJob(job)
    setFormData({
      title: job.title,
      company_name: job.company_name,
      location: job.location,
      salary: job.salary,
      job_type: job.job_type,
      category_name: job.category_name,
      description: job.description,
      industry: job.industry,
      expires_at: job.expires_at || ""
    })
    setShowJobForm(true)
  }

  const handleDeleteJob = async (jobId: number) => {
    if (!confirm("Are you sure you want to delete this job?")) return

    try {
      const authToken = localStorage.getItem("authToken")
      const response = await fetch(`https://mysite-z2xs.onrender.com/api/jobs/${jobId}/delete/`, {
        method: "DELETE",
        headers: { "Authorization": `Basic ${authToken}` }
      })

      if (response.ok) {
        setSuccess("Job deleted successfully!")
        fetchDashboardData()
      } else {
        setError("Failed to delete job")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    }
  }

  const updateApplicationStatus = async (applicationId: number, status: string) => {
    try {
      const authToken = localStorage.getItem("authToken")
      const response = await fetch(`https://mysite-z2xs.onrender.com/api/applications/${applicationId}/update/`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${authToken}`
        },
        body: JSON.stringify({ status })
      })

      if (response.ok) {
        setSuccess("Application status updated!")
        fetchDashboardData()
      } else {
        setError("Failed to update application status")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    })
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

  const stats = [
    {
      title: "Active Jobs",
      value: jobs.filter(job => job.status === "OPEN").length,
      icon: Briefcase,
      color: "text-blue-600"
    },
    {
      title: "Total Applications",
      value: applications.length,
      icon: Users,
      color: "text-green-600"
    },
    {
      title: "Pending Reviews",
      value: applications.filter(app => app.status === "PENDING").length,
      icon: Clock,
      color: "text-orange-600"
    },
    {
      title: "Total Views",
      value: jobs.reduce((sum, job) => sum + job.view_count, 0),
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
              <Link href="/jobs" className="text-gray-700 hover:text-blue-600">Browse Jobs</Link>
              <Link href="/recruiter/dashboard" className="text-blue-600 font-medium">Recruiter Dashboard</Link>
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
        {/* Header Section */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Recruiter Dashboard</h1>
            <p className="text-gray-600">Manage your job postings and applications</p>
          </div>
          <Dialog open={showJobForm} onOpenChange={setShowJobForm}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Post New Job
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingJob ? "Edit Job" : "Post New Job"}</DialogTitle>
                <DialogDescription>
                  {editingJob ? "Update job details" : "Create a new job posting to attract candidates"}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmitJob} className="space-y-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="title">Job Title *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="company_name">Company Name *</Label>
                    <Input
                      id="company_name"
                      value={formData.company_name}
                      onChange={(e) => setFormData({...formData, company_name: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">Location *</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({...formData, location: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="salary">Salary *</Label>
                    <Input
                      id="salary"
                      placeholder="e.g. $80,000 - $100,000"
                      value={formData.salary}
                      onChange={(e) => setFormData({...formData, salary: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="job_type">Job Type *</Label>
                    <Select value={formData.job_type} onValueChange={(value) => setFormData({...formData, job_type: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {jobTypes.map((type) => (
                          <SelectItem key={type.value} value={type.value}>
                            {type.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="category_name">Category *</Label>
                    <Select value={formData.category_name} onValueChange={(value) => setFormData({...formData, category_name: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.category_name}>
                            {category.category_name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="industry">Industry *</Label>
                    <Input
                      id="industry"
                      value={formData.industry}
                      onChange={(e) => setFormData({...formData, industry: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="expires_at">Application Deadline</Label>
                    <Input
                      id="expires_at"
                      type="date"
                      value={formData.expires_at}
                      onChange={(e) => setFormData({...formData, expires_at: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="description">Job Description *</Label>
                  <Textarea
                    id="description"
                    rows={6}
                    placeholder="Describe the role, responsibilities, requirements, and benefits..."
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    required
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="flex-1">
                    {editingJob ? "Update Job" : "Post Job"}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => {
                      setShowJobForm(false)
                      setEditingJob(null)
                      setFormData({
                        title: "",
                        company_name: "",
                        location: "",
                        salary: "",
                        job_type: "FT",
                        category_name: "",
                        description: "",
                        industry: "",
                        expires_at: ""
                      })
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <Alert className="mb-6">
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}
        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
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
        <Tabs defaultValue="jobs" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="jobs">My Job Postings</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
          </TabsList>

          {/* Jobs Tab */}
          <TabsContent value="jobs">
            <Card>
              <CardHeader>
                <CardTitle>Job Postings</CardTitle>
                <CardDescription>
                  Manage your active and closed job postings
                </CardDescription>
              </CardHeader>
              <CardContent>
                {jobs.length === 0 ? (
                  <div className="text-center py-8">
                    <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No job postings yet</h3>
                    <p className="text-gray-600 mb-4">Create your first job posting to start attracting candidates</p>
                    <Button onClick={() => setShowJobForm(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Post Your First Job
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {jobs.map((job) => (
                      <div key={job.id} className="border rounded-lg p-6 hover:bg-gray-50">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="secondary">{job.category_name}</Badge>
                              <Badge variant={job.status === "OPEN" ? "default" : "secondary"}>
                                {job.status}
                              </Badge>
                              <span className="text-sm text-gray-500">
                                Posted {formatDate(job.posted_at)}
                              </span>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                              {job.title}
                            </h3>
                            <div className="flex items-center text-gray-600 mb-2">
                              <Building className="h-4 w-4 mr-1" />
                              <span className="mr-4">{job.company_name}</span>
                              <span>{job.location}</span>
                            </div>
                            <p className="text-gray-700 mb-4 line-clamp-2">
                              {job.description}
                            </p>
                            <div className="flex items-center justify-between">
                              <span className="text-lg font-semibold text-green-600">
                                {job.salary}
                              </span>
                              <div className="flex items-center text-sm text-gray-500">
                                <Eye className="h-4 w-4 mr-1" />
                                {job.view_count} views
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Link href={`/jobs/${job.id}`}>
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </Button>
                          </Link>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleEditJob(job)}
                          >
                            <Edit className="h-4 w-4 mr-2" />
                            Edit
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => handleDeleteJob(job.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications">
            <Card>
              <CardHeader>
                <CardTitle>Job Applications</CardTitle>
                <CardDescription>
                  Review and manage applications from candidates
                </CardDescription>
              </CardHeader>
              <CardContent>
                {applications.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No applications yet</h3>
                    <p className="text-gray-600">Applications will appear here once candidates start applying</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((application) => (
                      <div key={application.id} className="border rounded-lg p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge className={getStatusColor(application.status)}>
                                {application.status}
                              </Badge>
                              <span className="text-sm text-gray-500">
                                Applied {formatDate(application.applied_at)}
                              </span>
                            </div>
                            <h4 className="font-semibold text-gray-900 mb-2">
                              {application.applicant}
                            </h4>
                            <p className="text-gray-700 mb-4">
                              {application.cover_letter}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Select 
                            value={application.status} 
                            onValueChange={(value) => updateApplicationStatus(application.id, value)}
                          >
                            <SelectTrigger className="w-40">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="PENDING">Pending</SelectItem>
                              <SelectItem value="REVIEWED">Reviewed</SelectItem>
                              <SelectItem value="INTERVIEW">Interview</SelectItem>
                              <SelectItem value="HIRED">Hired</SelectItem>
                              <SelectItem value="REJECTED">Rejected</SelectItem>
                            </SelectContent>
                          </Select>
                          <Button variant="outline" size="sm">
                            View Profile
                          </Button>
                          <Button variant="outline" size="sm">
                            Contact
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
