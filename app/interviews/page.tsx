"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarIcon, Clock, Video, MapPin, Phone, User, Building, Plus, Edit, Trash2, CheckCircle, XCircle, AlertCircle, Briefcase } from 'lucide-react'

interface Interview {
  id: number
  jobTitle: string
  company: string
  companyLogo: string
  interviewer: string
  interviewerRole: string
  date: string
  time: string
  duration: number
  type: 'video' | 'phone' | 'in-person'
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled'
  location?: string
  meetingLink?: string
  notes?: string
  preparation?: string[]
}

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState<Interview[]>([])
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [loading, setLoading] = useState(true)
  const [showScheduleDialog, setShowScheduleDialog] = useState(false)

  // Mock data
  const mockInterviews: Interview[] = [
    {
      id: 1,
      jobTitle: "Senior Frontend Developer",
      company: "TechCorp Inc.",
      companyLogo: "/placeholder.svg?height=40&width=40&text=TC",
      interviewer: "Sarah Johnson",
      interviewerRole: "Engineering Manager",
      date: "2024-01-20",
      time: "14:00",
      duration: 60,
      type: "video",
      status: "scheduled",
      meetingLink: "https://meet.google.com/abc-defg-hij",
      notes: "Technical interview focusing on React and TypeScript",
      preparation: [
        "Review React hooks and state management",
        "Prepare system design examples",
        "Practice coding challenges"
      ]
    },
    {
      id: 2,
      jobTitle: "Product Manager",
      company: "StartupXYZ",
      companyLogo: "/placeholder.svg?height=40&width=40&text=SX",
      interviewer: "Mike Chen",
      interviewerRole: "VP of Product",
      date: "2024-01-22",
      time: "10:30",
      duration: 45,
      type: "phone",
      status: "scheduled",
      notes: "Initial screening call",
      preparation: [
        "Research company products",
        "Prepare product strategy examples",
        "Review resume and experience"
      ]
    },
    {
      id: 3,
      jobTitle: "UX Designer",
      company: "Design Studio",
      companyLogo: "/placeholder.svg?height=40&width=40&text=DS",
      interviewer: "Emily Rodriguez",
      interviewerRole: "Design Director",
      date: "2024-01-18",
      time: "15:30",
      duration: 90,
      type: "in-person",
      status: "completed",
      location: "123 Design Ave, Los Angeles, CA",
      notes: "Portfolio review and design challenge"
    }
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setInterviews(mockInterviews)
      setLoading(false)
    }, 1000)
  }, [])

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'rescheduled':
        return <AlertCircle className="h-4 w-4 text-orange-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800'
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'rescheduled':
        return 'bg-orange-100 text-orange-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="h-4 w-4" />
      case 'phone':
        return <Phone className="h-4 w-4" />
      case 'in-person':
        return <MapPin className="h-4 w-4" />
      default:
        return <CalendarIcon className="h-4 w-4" />
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (timeString: string) => {
    return new Date(`2024-01-01T${timeString}`).toLocaleTimeString("en-US", {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const upcomingInterviews = interviews.filter(interview => 
    interview.status === 'scheduled' && new Date(interview.date) >= new Date()
  )

  const pastInterviews = interviews.filter(interview => 
    interview.status === 'completed' || new Date(interview.date) < new Date()
  )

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
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
              <Link href="/interviews" className="text-blue-600 font-medium">Interviews</Link>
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
            <h1 className="text-2xl font-bold text-gray-900">Interview Schedule</h1>
            <p className="text-gray-600">Manage your upcoming and past interviews</p>
          </div>
          <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Schedule Interview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Schedule New Interview</DialogTitle>
                <DialogDescription>
                  Add a new interview to your calendar
                </DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="job-title">Job Title</Label>
                  <Input id="job-title" placeholder="e.g. Senior Developer" />
                </div>
                <div>
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="e.g. TechCorp Inc." />
                </div>
                <div>
                  <Label htmlFor="interviewer">Interviewer</Label>
                  <Input id="interviewer" placeholder="e.g. John Smith" />
                </div>
                <div>
                  <Label htmlFor="interviewer-role">Interviewer Role</Label>
                  <Input id="interviewer-role" placeholder="e.g. Engineering Manager" />
                </div>
                <div>
                  <Label htmlFor="date">Date</Label>
                  <Input id="date" type="date" />
                </div>
                <div>
                  <Label htmlFor="time">Time</Label>
                  <Input id="time" type="time" />
                </div>
                <div>
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input id="duration" type="number" placeholder="60" />
                </div>
                <div>
                  <Label htmlFor="type">Interview Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video Call</SelectItem>
                      <SelectItem value="phone">Phone Call</SelectItem>
                      <SelectItem value="in-person">In Person</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="col-span-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea id="notes" placeholder="Interview notes or preparation items..." />
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button className="flex-1">Schedule Interview</Button>
                <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
                  Cancel
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Upcoming</p>
                  <p className="text-2xl font-bold text-blue-600">{upcomingInterviews.length}</p>
                </div>
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Completed</p>
                  <p className="text-2xl font-bold text-green-600">
                    {interviews.filter(i => i.status === 'completed').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">This Week</p>
                  <p className="text-2xl font-bold text-purple-600">2</p>
                </div>
                <CalendarIcon className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Success Rate</p>
                  <p className="text-2xl font-bold text-orange-600">75%</p>
                </div>
                <AlertCircle className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Interview List */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="upcoming" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="upcoming">Upcoming ({upcomingInterviews.length})</TabsTrigger>
                <TabsTrigger value="past">Past ({pastInterviews.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="upcoming">
                {upcomingInterviews.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming interviews</h3>
                      <p className="text-gray-600 mb-4">Schedule your first interview to get started</p>
                      <Button onClick={() => setShowScheduleDialog(true)}>
                        Schedule Interview
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {upcomingInterviews.map((interview) => (
                      <Card key={interview.id} className="hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-start space-x-4">
                              <img
                                src={interview.companyLogo || "/placeholder.svg"}
                                alt={interview.company}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                  {interview.jobTitle}
                                </h3>
                                <p className="text-gray-600 mb-2">{interview.company}</p>
                                <div className="flex items-center space-x-4 text-sm text-gray-600">
                                  <div className="flex items-center">
                                    <User className="h-4 w-4 mr-1" />
                                    {interview.interviewer}
                                  </div>
                                  <div className="flex items-center">
                                    <Building className="h-4 w-4 mr-1" />
                                    {interview.interviewerRole}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <Badge className={getStatusColor(interview.status)}>
                              <div className="flex items-center space-x-1">
                                {getStatusIcon(interview.status)}
                                <span className="capitalize">{interview.status}</span>
                              </div>
                            </Badge>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center">
                              <CalendarIcon className="h-4 w-4 text-gray-500 mr-2" />
                              <div>
                                <p className="text-sm font-medium">{formatDate(interview.date)}</p>
                                <p className="text-xs text-gray-600">Date</p>
                              </div>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 text-gray-500 mr-2" />
                              <div>
                                <p className="text-sm font-medium">
                                  {formatTime(interview.time)} ({interview.duration}min)
                                </p>
                                <p className="text-xs text-gray-600">Time</p>
                              </div>
                            </div>
                            <div className="flex items-center">
                              {getTypeIcon(interview.type)}
                              <div className="ml-2">
                                <p className="text-sm font-medium capitalize">{interview.type}</p>
                                <p className="text-xs text-gray-600">Format</p>
                              </div>
                            </div>
                          </div>

                          {interview.notes && (
                            <div className="mb-4">
                              <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
                              <p className="text-sm text-gray-700">{interview.notes}</p>
                            </div>
                          )}

                          {interview.preparation && interview.preparation.length > 0 && (
                            <div className="mb-4">
                              <h4 className="font-medium text-gray-900 mb-2">Preparation</h4>
                              <ul className="text-sm text-gray-700 space-y-1">
                                {interview.preparation.map((item, index) => (
                                  <li key={index} className="flex items-start">
                                    <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          <div className="flex gap-2">
                            {interview.meetingLink && (
                              <Button asChild>
                                <a href={interview.meetingLink} target="_blank" rel="noopener noreferrer">
                                  <Video className="h-4 w-4 mr-2" />
                                  Join Meeting
                                </a>
                              </Button>
                            )}
                            <Button variant="outline" size="sm">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                            <Button variant="outline" size="sm">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Cancel
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="past">
                <div className="space-y-4">
                  {pastInterviews.map((interview) => (
                    <Card key={interview.id} className="opacity-75">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-start space-x-4">
                            <img
                              src={interview.companyLogo || "/placeholder.svg"}
                              alt={interview.company}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                {interview.jobTitle}
                              </h3>
                              <p className="text-gray-600 mb-2">{interview.company}</p>
                              <p className="text-sm text-gray-600">
                                {formatDate(interview.date)} at {formatTime(interview.time)}
                              </p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(interview.status)}>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(interview.status)}
                              <span className="capitalize">{interview.status}</span>
                            </div>
                          </Badge>
                        </div>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Calendar Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Calendar</CardTitle>
                <CardDescription>View your interview schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => setShowScheduleDialog(true)}
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Interview
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  View Calendar
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="h-4 w-4 mr-2" />
                  Set Reminders
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Interview Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2">
                  <li>• Research the company and role thoroughly</li>
                  <li>• Prepare specific examples of your work</li>
                  <li>• Test your tech setup for video calls</li>
                  <li>• Prepare thoughtful questions to ask</li>
                  <li>• Follow up with a thank you note</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
