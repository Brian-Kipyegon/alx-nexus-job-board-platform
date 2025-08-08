"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import { TrendingUp, Users, Briefcase, Eye, Clock, DollarSign, MapPin, Building, Calendar, Target, Award, Activity } from 'lucide-react'

interface AnalyticsData {
  profileViews: number
  applicationsSubmitted: number
  responseRate: number
  avgResponseTime: number
  savedJobs: number
  interviewsScheduled: number
}

interface JobSeekerMetrics {
  applicationTrends: Array<{ month: string; applications: number; responses: number }>
  topCategories: Array<{ category: string; applications: number }>
  salaryInsights: Array<{ range: string; count: number }>
  locationTrends: Array<{ location: string; jobs: number }>
}

interface RecruiterMetrics {
  jobPerformance: Array<{ title: string; views: number; applications: number }>
  applicationFunnel: Array<{ stage: string; count: number }>
  timeToHire: Array<{ month: string; days: number }>
  sourceEffectiveness: Array<{ source: string; applications: number; hires: number }>
}

export default function AnalyticsPage() {
  const [userType, setUserType] = useState<"jobseeker" | "recruiter">("jobseeker")
  const [timeRange, setTimeRange] = useState("6months")
  const [loading, setLoading] = useState(true)
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    profileViews: 0,
    applicationsSubmitted: 0,
    responseRate: 0,
    avgResponseTime: 0,
    savedJobs: 0,
    interviewsScheduled: 0
  })

  // Mock data for demonstration
  const jobSeekerMetrics: JobSeekerMetrics = {
    applicationTrends: [
      { month: "Jan", applications: 12, responses: 4 },
      { month: "Feb", applications: 18, responses: 7 },
      { month: "Mar", applications: 15, responses: 6 },
      { month: "Apr", applications: 22, responses: 9 },
      { month: "May", applications: 28, responses: 12 },
      { month: "Jun", applications: 25, responses: 11 }
    ],
    topCategories: [
      { category: "Software Engineering", applications: 45 },
      { category: "Data Science", applications: 32 },
      { category: "Product Management", applications: 28 },
      { category: "Design", applications: 18 },
      { category: "Marketing", applications: 12 }
    ],
    salaryInsights: [
      { range: "$50k-$70k", count: 25 },
      { range: "$70k-$90k", count: 35 },
      { range: "$90k-$120k", count: 42 },
      { range: "$120k-$150k", count: 28 },
      { range: "$150k+", count: 15 }
    ],
    locationTrends: [
      { location: "San Francisco", jobs: 156 },
      { location: "New York", jobs: 134 },
      { location: "Remote", jobs: 98 },
      { location: "Seattle", jobs: 87 },
      { location: "Austin", jobs: 65 }
    ]
  }

  const recruiterMetrics: RecruiterMetrics = {
    jobPerformance: [
      { title: "Senior React Developer", views: 245, applications: 32 },
      { title: "Product Manager", views: 189, applications: 28 },
      { title: "UX Designer", views: 167, applications: 24 },
      { title: "Data Scientist", views: 134, applications: 19 },
      { title: "DevOps Engineer", views: 98, applications: 15 }
    ],
    applicationFunnel: [
      { stage: "Applied", count: 120 },
      { stage: "Screened", count: 85 },
      { stage: "Interview", count: 45 },
      { stage: "Final Round", count: 18 },
      { stage: "Hired", count: 8 }
    ],
    timeToHire: [
      { month: "Jan", days: 28 },
      { month: "Feb", days: 32 },
      { month: "Mar", days: 25 },
      { month: "Apr", days: 30 },
      { month: "May", days: 22 },
      { month: "Jun", days: 26 }
    ],
    sourceEffectiveness: [
      { source: "Job Board", applications: 45, hires: 8 },
      { source: "LinkedIn", applications: 38, hires: 6 },
      { source: "Referrals", applications: 22, hires: 7 },
      { source: "Company Website", applications: 15, hires: 3 }
    ]
  }

  useEffect(() => {
    // Simulate loading analytics data
    setTimeout(() => {
      setAnalyticsData({
        profileViews: 1247,
        applicationsSubmitted: 34,
        responseRate: 28,
        avgResponseTime: 5.2,
        savedJobs: 18,
        interviewsScheduled: 6
      })
      setLoading(false)
    }, 1000)
  }, [])

  const chartConfig = {
    applications: {
      label: "Applications",
      color: "hsl(var(--chart-1))",
    },
    responses: {
      label: "Responses",
      color: "hsl(var(--chart-2))",
    },
    views: {
      label: "Views",
      color: "hsl(var(--chart-3))",
    },
    hires: {
      label: "Hires",
      color: "hsl(var(--chart-4))",
    },
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8']

  const jobSeekerStats = [
    {
      title: "Profile Views",
      value: analyticsData.profileViews.toLocaleString(),
      icon: Eye,
      color: "text-blue-600",
      change: "+12%"
    },
    {
      title: "Applications Submitted",
      value: analyticsData.applicationsSubmitted,
      icon: Briefcase,
      color: "text-green-600",
      change: "+8%"
    },
    {
      title: "Response Rate",
      value: `${analyticsData.responseRate}%`,
      icon: TrendingUp,
      color: "text-purple-600",
      change: "+5%"
    },
    {
      title: "Avg Response Time",
      value: `${analyticsData.avgResponseTime} days`,
      icon: Clock,
      color: "text-orange-600",
      change: "-2 days"
    }
  ]

  const recruiterStats = [
    {
      title: "Active Job Posts",
      value: "12",
      icon: Briefcase,
      color: "text-blue-600",
      change: "+3"
    },
    {
      title: "Total Applications",
      value: "248",
      icon: Users,
      color: "text-green-600",
      change: "+15%"
    },
    {
      title: "Interviews Scheduled",
      value: "18",
      icon: Calendar,
      color: "text-purple-600",
      change: "+6"
    },
    {
      title: "Successful Hires",
      value: "8",
      icon: Award,
      color: "text-orange-600",
      change: "+2"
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
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
              <Link href="/analytics" className="text-blue-600 font-medium">Analytics</Link>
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
            <h1 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h1>
            <p className="text-gray-600">Track your job search performance and insights</p>
          </div>
          <div className="flex gap-4">
            <Select value={userType} onValueChange={(value: "jobseeker" | "recruiter") => setUserType(value)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jobseeker">Job Seeker</SelectItem>
                <SelectItem value="recruiter">Recruiter</SelectItem>
              </SelectContent>
            </Select>
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">1 Month</SelectItem>
                <SelectItem value="3months">3 Months</SelectItem>
                <SelectItem value="6months">6 Months</SelectItem>
                <SelectItem value="1year">1 Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {(userType === "jobseeker" ? jobSeekerStats : recruiterStats).map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-1">{stat.change} from last period</p>
                  </div>
                  <stat.icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <Tabs defaultValue="trends" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="insights">Market Insights</TabsTrigger>
            <TabsTrigger value="funnel">Process Funnel</TabsTrigger>
          </TabsList>

          {/* Trends Tab */}
          <TabsContent value="trends">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>
                    {userType === "jobseeker" ? "Application Trends" : "Time to Hire Trends"}
                  </CardTitle>
                  <CardDescription>
                    {userType === "jobseeker" 
                      ? "Your application activity and response rates over time"
                      : "Average days to complete hiring process"
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={userType === "jobseeker" ? jobSeekerMetrics.applicationTrends : recruiterMetrics.timeToHire}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="month" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        {userType === "jobseeker" ? (
                          <>
                            <Line type="monotone" dataKey="applications" stroke="var(--color-applications)" strokeWidth={2} />
                            <Line type="monotone" dataKey="responses" stroke="var(--color-responses)" strokeWidth={2} />
                          </>
                        ) : (
                          <Line type="monotone" dataKey="days" stroke="var(--color-applications)" strokeWidth={2} />
                        )}
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>
                    {userType === "jobseeker" ? "Top Categories Applied" : "Application Sources"}
                  </CardTitle>
                  <CardDescription>
                    {userType === "jobseeker" 
                      ? "Job categories you've applied to most"
                      : "Where your applications are coming from"
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={userType === "jobseeker" ? jobSeekerMetrics.topCategories : recruiterMetrics.sourceEffectiveness}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey={userType === "jobseeker" ? "category" : "source"} />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey={userType === "jobseeker" ? "applications" : "applications"} fill="var(--color-applications)" />
                        {userType === "recruiter" && (
                          <Bar dataKey="hires" fill="var(--color-hires)" />
                        )}
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>
                    {userType === "jobseeker" ? "Application Success Rate" : "Job Performance"}
                  </CardTitle>
                  <CardDescription>
                    {userType === "jobseeker" 
                      ? "Your success rate across different job categories"
                      : "Views and applications for your job postings"
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      {userType === "jobseeker" ? (
                        <PieChart>
                          <Pie
                            data={jobSeekerMetrics.topCategories}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="applications"
                          >
                            {jobSeekerMetrics.topCategories.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <ChartTooltip content={<ChartTooltipContent />} />
                        </PieChart>
                      ) : (
                        <BarChart data={recruiterMetrics.jobPerformance}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="title" />
                          <YAxis />
                          <ChartTooltip content={<ChartTooltipContent />} />
                          <Bar dataKey="views" fill="var(--color-views)" />
                          <Bar dataKey="applications" fill="var(--color-applications)" />
                        </BarChart>
                      )}
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                  <CardDescription>Key performance indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {userType === "jobseeker" ? (
                      <>
                        <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                          <div className="flex items-center">
                            <Target className="h-5 w-5 text-blue-600 mr-2" />
                            <span className="font-medium">Application to Response Rate</span>
                          </div>
                          <span className="text-lg font-bold text-blue-600">28%</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                          <div className="flex items-center">
                            <Activity className="h-5 w-5 text-green-600 mr-2" />
                            <span className="font-medium">Interview Conversion Rate</span>
                          </div>
                          <span className="text-lg font-bold text-green-600">15%</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                          <div className="flex items-center">
                            <Award className="h-5 w-5 text-purple-600 mr-2" />
                            <span className="font-medium">Offer Acceptance Rate</span>
                          </div>
                          <span className="text-lg font-bold text-purple-600">85%</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                          <div className="flex items-center">
                            <Eye className="h-5 w-5 text-blue-600 mr-2" />
                            <span className="font-medium">Avg Views per Job</span>
                          </div>
                          <span className="text-lg font-bold text-blue-600">167</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                          <div className="flex items-center">
                            <Users className="h-5 w-5 text-green-600 mr-2" />
                            <span className="font-medium">Applications per Job</span>
                          </div>
                          <span className="text-lg font-bold text-green-600">24</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-purple-50 rounded-lg">
                          <div className="flex items-center">
                            <Award className="h-5 w-5 text-purple-600 mr-2" />
                            <span className="font-medium">Hire Success Rate</span>
                          </div>
                          <span className="text-lg font-bold text-purple-600">18%</span>
                        </div>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Market Insights Tab */}
          <TabsContent value="insights">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Salary Distribution</CardTitle>
                  <CardDescription>Salary ranges in your target market</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={jobSeekerMetrics.salaryInsights}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="range" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="count" fill="var(--color-applications)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Location Trends</CardTitle>
                  <CardDescription>Job opportunities by location</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer config={chartConfig} className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={jobSeekerMetrics.locationTrends}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="location" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="jobs" fill="var(--color-views)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Process Funnel Tab */}
          <TabsContent value="funnel">
            <Card>
              <CardHeader>
                <CardTitle>
                  {userType === "jobseeker" ? "Application Journey" : "Hiring Funnel"}
                </CardTitle>
                <CardDescription>
                  {userType === "jobseeker" 
                    ? "Track your progress through the application process"
                    : "Candidate progression through your hiring process"
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={recruiterMetrics.applicationFunnel} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="stage" type="category" />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="count" fill="var(--color-applications)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
