"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Building, MapPin, Users, Calendar, Globe, Star, Briefcase, ArrowLeft, Heart, Share2, ExternalLink } from 'lucide-react'

interface Company {
  id: number
  name: string
  description: string
  industry: string
  location: string
  size: string
  website: string
  logo: string
  rating: number
  founded: string
  employees: string
  about: string
  mission: string
  values: string[]
  benefits: string[]
  culture: string
  offices: string[]
}

interface Job {
  id: number
  title: string
  department: string
  location: string
  type: string
  salary: string
  posted: string
  description: string
}

interface Review {
  id: number
  author: string
  position: string
  rating: number
  title: string
  content: string
  pros: string
  cons: string
  date: string
}

export default function CompanyProfilePage() {
  const params = useParams()
  const [company, setCompany] = useState<Company | null>(null)
  const [jobs, setJobs] = useState<Job[]>([])
  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)

  // Mock data
  const mockCompany: Company = {
    id: 1,
    name: "TechCorp Inc.",
    description: "Leading technology company specializing in cloud solutions and AI development.",
    industry: "Technology",
    location: "San Francisco, CA",
    size: "1000-5000",
    website: "https://techcorp.com",
    logo: "/placeholder.svg?height=120&width=120&text=TC",
    rating: 4.5,
    founded: "2010",
    employees: "2,500+",
    about: "TechCorp Inc. is a pioneering technology company that has been at the forefront of cloud computing and artificial intelligence innovation for over a decade. We're committed to building solutions that transform how businesses operate and scale in the digital age.",
    mission: "To democratize access to cutting-edge technology and empower businesses of all sizes to achieve their full potential through innovative cloud and AI solutions.",
    values: [
      "Innovation First",
      "Customer Success",
      "Diversity & Inclusion",
      "Continuous Learning",
      "Ethical Technology"
    ],
    benefits: [
      "Comprehensive health insurance",
      "Flexible work arrangements",
      "Professional development budget",
      "Stock options",
      "Unlimited PTO",
      "Wellness programs",
      "Free meals and snacks",
      "Commuter benefits"
    ],
    culture: "Our culture is built on collaboration, innovation, and respect. We believe in empowering our employees to take ownership of their work and make meaningful contributions to our mission.",
    offices: [
      "San Francisco, CA (HQ)",
      "New York, NY",
      "Austin, TX",
      "London, UK",
      "Singapore"
    ]
  }

  const mockJobs: Job[] = [
    {
      id: 1,
      title: "Senior Software Engineer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      salary: "$150,000 - $200,000",
      posted: "2 days ago",
      description: "Join our engineering team to build scalable cloud solutions..."
    },
    {
      id: 2,
      title: "Product Manager",
      department: "Product",
      location: "Remote",
      type: "Full-time",
      salary: "$130,000 - $170,000",
      posted: "1 week ago",
      description: "Lead product strategy and development for our AI platform..."
    },
    {
      id: 3,
      title: "UX Designer",
      department: "Design",
      location: "New York, NY",
      type: "Full-time",
      salary: "$110,000 - $140,000",
      posted: "3 days ago",
      description: "Design intuitive user experiences for our enterprise customers..."
    }
  ]

  const mockReviews: Review[] = [
    {
      id: 1,
      author: "Current Employee",
      position: "Software Engineer",
      rating: 5,
      title: "Great place to grow your career",
      content: "Amazing company culture with excellent growth opportunities.",
      pros: "Great benefits, flexible work, innovative projects",
      cons: "Fast-paced environment can be challenging",
      date: "2024-01-10"
    },
    {
      id: 2,
      author: "Former Employee",
      position: "Product Manager",
      rating: 4,
      title: "Solid company with good leadership",
      content: "Good work-life balance and supportive management.",
      pros: "Strong leadership, good compensation, learning opportunities",
      cons: "Limited remote work options",
      date: "2024-01-05"
    }
  ]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCompany(mockCompany)
      setJobs(mockJobs)
      setReviews(mockReviews)
      setLoading(false)
    }, 1000)
  }, [params.id])

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!company) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-6 text-center">
            <h2 className="text-xl font-semibold mb-2">Company Not Found</h2>
            <p className="text-gray-600 mb-4">The company you're looking for doesn't exist.</p>
            <Link href="/companies">
              <Button>Browse Companies</Button>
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
        <Link href="/companies">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Companies
          </Button>
        </Link>

        {/* Company Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={company.logo || "/placeholder.svg"} alt={company.name} />
                <AvatarFallback>
                  <Building className="h-12 w-12" />
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{company.name}</h1>
                  <div className="flex items-center space-x-1">
                    {renderStars(company.rating)}
                    <span className="text-sm text-gray-600 ml-1">
                      {company.rating} ({reviews.length} reviews)
                    </span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{company.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    {company.location}
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    {company.employees} employees
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    Founded {company.founded}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <Button className="flex items-center">
                  <Heart className="h-4 w-4 mr-2" />
                  Follow
                </Button>
                <Button variant="outline" className="flex items-center">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" asChild>
                  <a href={company.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="h-4 w-4 mr-2" />
                    Website
                    <ExternalLink className="h-4 w-4 ml-2" />
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Company Details Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="jobs">Jobs ({jobs.length})</TabsTrigger>
            <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
            <TabsTrigger value="culture">Culture</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>About {company.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{company.about}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Mission</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{company.mission}</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Company Values</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {company.values.map((value, index) => (
                        <div key={index} className="flex items-center p-3 bg-blue-50 rounded-lg">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          <span className="font-medium text-blue-900">{value}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Company Info</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Industry</h4>
                      <Badge variant="secondary">{company.industry}</Badge>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Company Size</h4>
                      <p className="text-gray-600">{company.employees} employees</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Founded</h4>
                      <p className="text-gray-600">{company.founded}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">Headquarters</h4>
                      <p className="text-gray-600">{company.location}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Office Locations</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {company.offices.map((office, index) => (
                        <div key={index} className="flex items-center">
                          <MapPin className="h-4 w-4 text-gray-400 mr-2" />
                          <span className="text-gray-700">{office}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Jobs Tab */}
          <TabsContent value="jobs">
            <div className="space-y-4">
              {jobs.map((job) => (
                <Card key={job.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">
                          {job.title}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                          <span>{job.department}</span>
                          <span>•</span>
                          <span>{job.location}</span>
                          <span>•</span>
                          <span>{job.type}</span>
                        </div>
                        <p className="text-gray-700 mb-4">{job.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-green-600">
                            {job.salary}
                          </span>
                          <span className="text-sm text-gray-500">
                            Posted {job.posted}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/jobs/${job.id}`}>
                        <Button>View Details</Button>
                      </Link>
                      <Button variant="outline">Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Employee Reviews</CardTitle>
                  <CardDescription>
                    What employees are saying about working at {company.name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-gray-900">{company.rating}</div>
                      <div className="flex items-center justify-center space-x-1 mb-1">
                        {renderStars(company.rating)}
                      </div>
                      <div className="text-sm text-gray-600">{reviews.length} reviews</div>
                    </div>
                    <Separator orientation="vertical" className="h-16" />
                    <div className="flex-1">
                      <Button>Write a Review</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-4">
                {reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center space-x-1 mb-2">
                            {renderStars(review.rating)}
                          </div>
                          <h4 className="font-semibold text-gray-900">{review.title}</h4>
                          <p className="text-sm text-gray-600">
                            {review.author} • {review.position} • {new Date(review.date).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-gray-700 mb-4">{review.content}</p>
                      
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-medium text-green-700 mb-2">Pros</h5>
                          <p className="text-sm text-gray-700">{review.pros}</p>
                        </div>
                        <div>
                          <h5 className="font-medium text-red-700 mb-2">Cons</h5>
                          <p className="text-sm text-gray-700">{review.cons}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Culture Tab */}
          <TabsContent value="culture">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Company Culture</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{company.culture}</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Benefits & Perks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {company.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center p-3 bg-green-50 rounded-lg">
                        <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                        <span className="text-green-900">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
