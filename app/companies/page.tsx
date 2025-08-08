"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, MapPin, Users, Briefcase, Star, Building, ArrowRight } from 'lucide-react'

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
  jobCount: number
  founded: string
  employees: string
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedIndustry, setSelectedIndustry] = useState("")

  // Mock data for companies
  const mockCompanies: Company[] = [
    {
      id: 1,
      name: "TechCorp Inc.",
      description: "Leading technology company specializing in cloud solutions and AI development.",
      industry: "Technology",
      location: "San Francisco, CA",
      size: "1000-5000",
      website: "https://techcorp.com",
      logo: "/placeholder.svg?height=80&width=80&text=TC",
      rating: 4.5,
      jobCount: 23,
      founded: "2010",
      employees: "2,500+"
    },
    {
      id: 2,
      name: "StartupXYZ",
      description: "Fast-growing fintech startup revolutionizing digital payments.",
      industry: "Fintech",
      location: "New York, NY",
      size: "50-200",
      website: "https://startupxyz.com",
      logo: "/placeholder.svg?height=80&width=80&text=SX",
      rating: 4.2,
      jobCount: 8,
      founded: "2018",
      employees: "150+"
    },
    {
      id: 3,
      name: "Design Studio",
      description: "Creative agency focused on brand identity and digital experiences.",
      industry: "Design",
      location: "Los Angeles, CA",
      size: "10-50",
      website: "https://designstudio.com",
      logo: "/placeholder.svg?height=80&width=80&text=DS",
      rating: 4.8,
      jobCount: 5,
      founded: "2015",
      employees: "35+"
    },
    {
      id: 4,
      name: "HealthTech Solutions",
      description: "Healthcare technology company improving patient outcomes through innovation.",
      industry: "Healthcare",
      location: "Boston, MA",
      size: "200-1000",
      website: "https://healthtech.com",
      logo: "/placeholder.svg?height=80&width=80&text=HT",
      rating: 4.3,
      jobCount: 15,
      founded: "2012",
      employees: "750+"
    },
    {
      id: 5,
      name: "Green Energy Corp",
      description: "Renewable energy company focused on sustainable solutions.",
      industry: "Energy",
      location: "Austin, TX",
      size: "500-1000",
      website: "https://greenenergy.com",
      logo: "/placeholder.svg?height=80&width=80&text=GE",
      rating: 4.1,
      jobCount: 12,
      founded: "2008",
      employees: "800+"
    },
    {
      id: 6,
      name: "EduPlatform",
      description: "Online education platform connecting learners with expert instructors.",
      industry: "Education",
      location: "Seattle, WA",
      size: "100-500",
      website: "https://eduplatform.com",
      logo: "/placeholder.svg?height=80&width=80&text=EP",
      rating: 4.4,
      jobCount: 9,
      founded: "2016",
      employees: "300+"
    }
  ]

  const industries = ["Technology", "Fintech", "Design", "Healthcare", "Energy", "Education"]

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setCompanies(mockCompanies)
      setLoading(false)
    }, 1000)
  }, [])

  const filteredCompanies = companies.filter(company => {
    const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         company.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesIndustry = !selectedIndustry || company.industry === selectedIndustry
    return matchesSearch && matchesIndustry
  })

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ))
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
              <Link href="/companies" className="text-blue-600 font-medium">Companies</Link>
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
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Amazing Companies
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore top companies, learn about their culture, and find your perfect workplace match.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search companies..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Industries</option>
                  {industries.map((industry) => (
                    <option key={industry} value={industry}>
                      {industry}
                    </option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Companies Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="h-16 w-16 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <>
            <div className="mb-6">
              <p className="text-gray-600">
                {filteredCompanies.length} companies found
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCompanies.map((company) => (
                <Card key={company.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={company.logo || "/placeholder.svg"} alt={company.name} />
                        <AvatarFallback>
                          <Building className="h-8 w-8" />
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {company.name}
                        </h3>
                        <div className="flex items-center space-x-1 mb-2">
                          {renderStars(company.rating)}
                          <span className="text-sm text-gray-600 ml-1">
                            {company.rating}
                          </span>
                        </div>
                        <Badge variant="secondary">{company.industry}</Badge>
                      </div>
                    </div>

                    <p className="text-gray-700 text-sm mb-4 line-clamp-2">
                      {company.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="h-4 w-4 mr-2" />
                        {company.location}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="h-4 w-4 mr-2" />
                        {company.employees} employees
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Briefcase className="h-4 w-4 mr-2" />
                        {company.jobCount} open positions
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Link href={`/companies/${company.id}`} className="flex-1">
                        <Button variant="outline" className="w-full">
                          View Profile
                        </Button>
                      </Link>
                      <Link href={`/companies/${company.id}/jobs`}>
                        <Button className="flex items-center">
                          Jobs
                          <ArrowRight className="h-4 w-4 ml-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}

        {/* Featured Companies Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Featured Companies
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {companies.slice(0, 6).map((company) => (
              <Link key={company.id} href={`/companies/${company.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4 text-center">
                    <Avatar className="h-12 w-12 mx-auto mb-2">
                      <AvatarImage src={company.logo || "/placeholder.svg"} alt={company.name} />
                      <AvatarFallback>
                        <Building className="h-6 w-6" />
                      </AvatarFallback>
                    </Avatar>
                    <h4 className="font-medium text-sm text-gray-900 truncate">
                      {company.name}
                    </h4>
                    <p className="text-xs text-gray-600 mt-1">
                      {company.jobCount} jobs
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
