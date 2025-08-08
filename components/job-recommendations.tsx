"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Sparkles, TrendingUp, Heart, MapPin, Building, DollarSign, Clock, Star, Zap, Target, BookOpen } from 'lucide-react'

interface JobRecommendation {
  id: number
  title: string
  company: string
  location: string
  salary: string
  type: string
  matchScore: number
  matchReasons: string[]
  description: string
  postedAt: string
  isNew: boolean
  isTrending: boolean
  skills: string[]
  experience: string
}

interface RecommendationInsight {
  type: 'skill_gap' | 'salary_trend' | 'location_preference' | 'career_growth'
  title: string
  description: string
  action: string
  icon: React.ReactNode
}

export function JobRecommendations() {
  const [recommendations, setRecommendations] = useState<JobRecommendation[]>([])
  const [insights, setInsights] = useState<RecommendationInsight[]>([])
  const [loading, setLoading] = useState(true)

  // Mock data
  const mockRecommendations: JobRecommendation[] = [
    {
      id: 1,
      title: "Senior React Developer",
      company: "TechFlow Inc.",
      location: "San Francisco, CA",
      salary: "$140,000 - $180,000",
      type: "Full-time",
      matchScore: 95,
      matchReasons: [
        "5+ years React experience matches requirement",
        "TypeScript skills highly valued",
        "Previous startup experience preferred",
        "Location preference match"
      ],
      description: "Join our growing team to build next-generation web applications using React, TypeScript, and modern development practices.",
      postedAt: "2024-01-15",
      isNew: true,
      isTrending: false,
      skills: ["React", "TypeScript", "Node.js", "GraphQL"],
      experience: "5+ years"
    },
    {
      id: 2,
      title: "Frontend Engineering Lead",
      company: "InnovateLabs",
      location: "Remote",
      salary: "$160,000 - $200,000",
      type: "Full-time",
      matchScore: 88,
      matchReasons: [
        "Leadership experience matches role",
        "React expertise required",
        "Remote work preference",
        "Salary range aligns with expectations"
      ],
      description: "Lead a team of frontend engineers while contributing to architecture decisions and mentoring junior developers.",
      postedAt: "2024-01-14",
      isNew: false,
      isTrending: true,
      skills: ["React", "Leadership", "Architecture", "Mentoring"],
      experience: "7+ years"
    },
    {
      id: 3,
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "New York, NY",
      salary: "$120,000 - $150,000",
      type: "Full-time",
      matchScore: 82,
      matchReasons: [
        "Full stack experience matches",
        "Startup environment preference",
        "JavaScript expertise valued",
        "Growth opportunity available"
      ],
      description: "Build and maintain web applications from frontend to backend in a fast-paced startup environment.",
      postedAt: "2024-01-13",
      isNew: false,
      isTrending: false,
      skills: ["React", "Node.js", "PostgreSQL", "AWS"],
      experience: "3+ years"
    },
    {
      id: 4,
      title: "UI/UX Developer",
      company: "DesignTech",
      location: "Austin, TX",
      salary: "$110,000 - $140,000",
      type: "Full-time",
      matchScore: 75,
      matchReasons: [
        "Frontend skills transferable",
        "Design interest noted in profile",
        "Mid-level experience fits",
        "Company culture match"
      ],
      description: "Bridge the gap between design and development by creating beautiful, functional user interfaces.",
      postedAt: "2024-01-12",
      isNew: false,
      isTrending: false,
      skills: ["React", "CSS", "Figma", "Design Systems"],
      experience: "4+ years"
    }
  ]

  const mockInsights: RecommendationInsight[] = [
    {
      type: 'skill_gap',
      title: 'Trending Skill: GraphQL',
      description: 'GraphQL is mentioned in 60% of recommended jobs. Adding this skill could increase your match rate by 15%.',
      action: 'Learn GraphQL',
      icon: <BookOpen className="h-5 w-5 text-blue-500" />
    },
    {
      type: 'salary_trend',
      title: 'Salary Insights',
      description: 'Senior React developers in your area earn 12% more than the national average. Your target range is competitive.',
      action: 'View Salary Data',
      icon: <TrendingUp className="h-5 w-5 text-green-500" />
    },
    {
      type: 'location_preference',
      title: 'Remote Opportunities',
      description: 'Remote positions matching your skills have increased by 25% this month.',
      action: 'Explore Remote Jobs',
      icon: <Target className="h-5 w-5 text-purple-500" />
    },
    {
      type: 'career_growth',
      title: 'Leadership Path',
      description: 'Based on your experience, you qualify for 8 senior and lead positions this week.',
      action: 'View Leadership Roles',
      icon: <Zap className="h-5 w-5 text-orange-500" />
    }
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setRecommendations(mockRecommendations)
      setInsights(mockInsights)
      setLoading(false)
    }, 1500)
  }, [])

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100"
    if (score >= 80) return "text-blue-600 bg-blue-100"
    if (score >= 70) return "text-orange-600 bg-orange-100"
    return "text-gray-600 bg-gray-100"
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return "1 day ago"
    if (diffDays < 7) return `${diffDays} days ago`
    return `${Math.ceil(diffDays / 7)} weeks ago`
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2" />
            AI Job Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-20 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Sparkles className="h-5 w-5 mr-2 text-blue-600" />
            AI Job Recommendations
          </CardTitle>
          <CardDescription>
            Personalized job matches based on your profile, skills, and preferences
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="recommendations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="recommendations">
            Recommended Jobs ({recommendations.length})
          </TabsTrigger>
          <TabsTrigger value="insights">
            Career Insights ({insights.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations">
          <div className="space-y-4">
            {recommendations.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">
                          {job.title}
                        </h3>
                        {job.isNew && (
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            New
                          </Badge>
                        )}
                        {job.isTrending && (
                          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            Trending
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center text-gray-600 mb-3">
                        <Building className="h-4 w-4 mr-1" />
                        <span className="mr-4">{job.company}</span>
                        <MapPin className="h-4 w-4 mr-1" />
                        <span className="mr-4">{job.location}</span>
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{formatDate(job.postedAt)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getMatchScoreColor(job.matchScore)}`}>
                        <Star className="h-4 w-4 mr-1" />
                        {job.matchScore}% Match
                      </div>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-4">{job.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Why this matches you:</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        {job.matchReasons.slice(0, 2).map((reason, index) => (
                          <li key={index} className="flex items-start">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                            {reason}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Key Requirements:</h4>
                      <div className="flex flex-wrap gap-1">
                        {job.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-lg font-semibold text-green-600">
                      <DollarSign className="h-5 w-5 mr-1" />
                      {job.salary}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <Heart className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Link href={`/jobs/${job.id}`}>
                        <Button size="sm">View Details</Button>
                      </Link>
                    </div>
                  </div>

                  {/* Match Score Progress */}
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Match Score</span>
                      <span className="text-sm text-gray-600">{job.matchScore}%</span>
                    </div>
                    <Progress value={job.matchScore} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {insights.map((insight, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      {insight.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {insight.title}
                      </h3>
                      <p className="text-gray-700 text-sm mb-4">
                        {insight.description}
                      </p>
                      <Button variant="outline" size="sm">
                        {insight.action}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
