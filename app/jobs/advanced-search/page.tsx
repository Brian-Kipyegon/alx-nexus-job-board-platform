"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import { Search, MapPin, Building, Clock, Filter, X, Briefcase, ArrowLeft } from 'lucide-react'

interface Job {
  id: number
  title: string
  company_name: string
  location: string
  salary: string
  job_type: string
  category: string
  description: string
  posted_at: string
  view_count: number
}

interface JobCategory {
  id: number
  category_name: string
}

interface SearchFilters {
  search: string
  location: string
  category: string
  jobType: string[]
  salaryRange: [number, number]
  experienceLevel: string
  remoteWork: boolean
  companySize: string
  postedWithin: string
}

export default function AdvancedSearchPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [categories, setCategories] = useState<JobCategory[]>([])
  const [loading, setLoading] = useState(false)
  const [totalJobs, setTotalJobs] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  
  const [filters, setFilters] = useState<SearchFilters>({
    search: "",
    location: "",
    category: "",
    jobType: [],
    salaryRange: [30000, 200000],
    experienceLevel: "",
    remoteWork: false,
    companySize: "",
    postedWithin: ""
  })

  const jobTypes = [
    { value: "FT", label: "Full-time" },
    { value: "PT", label: "Part-time" },
    { value: "CT", label: "Contract" },
    { value: "IN", label: "Internship" },
    { value: "FR", label: "Freelance" }
  ]

  const experienceLevels = [
    { value: "entry", label: "Entry Level (0-2 years)" },
    { value: "mid", label: "Mid Level (3-5 years)" },
    { value: "senior", label: "Senior Level (6-10 years)" },
    { value: "executive", label: "Executive (10+ years)" }
  ]

  const companySizes = [
    { value: "startup", label: "Startup (1-50)" },
    { value: "small", label: "Small (51-200)" },
    { value: "medium", label: "Medium (201-1000)" },
    { value: "large", label: "Large (1000+)" }
  ]

  const postedWithinOptions = [
    { value: "1", label: "Last 24 hours" },
    { value: "7", label: "Last 7 days" },
    { value: "30", label: "Last 30 days" },
    { value: "90", label: "Last 3 months" }
  ]

  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      searchJobs()
    }, 500)

    return () => clearTimeout(debounceTimer)
  }, [filters, currentPage])

  const fetchCategories = async () => {
    try {
      const response = await fetch("https://mysite-z2xs.onrender.com/api/categories/")
      const data = await response.json()
      setCategories(data.results || [])
    } catch (error) {
      console.error("Error fetching categories:", error)
    }
  }

  const searchJobs = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      
      if (filters.search) params.append("search", filters.search)
      if (currentPage > 1) params.append("page", currentPage.toString())
      
      const response = await fetch(`https://mysite-z2xs.onrender.com/api/jobs/?${params}`)
      const data = await response.json()
      
      // Apply client-side filtering for advanced filters
      let filteredJobs = data.results || []
      
      if (filters.location) {
        filteredJobs = filteredJobs.filter((job: Job) => 
          job.location.toLowerCase().includes(filters.location.toLowerCase())
        )
      }
      
      if (filters.category) {
        filteredJobs = filteredJobs.filter((job: Job) => job.category === filters.category)
      }
      
      if (filters.jobType.length > 0) {
        filteredJobs = filteredJobs.filter((job: Job) => filters.jobType.includes(job.job_type))
      }
      
      if (filters.remoteWork) {
        filteredJobs = filteredJobs.filter((job: Job) => 
          job.location.toLowerCase().includes("remote")
        )
      }
      
      setJobs(filteredJobs)
      setTotalJobs(filteredJobs.length)
    } catch (error) {
      console.error("Error searching jobs:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateFilter = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }))
    setCurrentPage(1)
  }

  const toggleJobType = (jobType: string) => {
    const newJobTypes = filters.jobType.includes(jobType)
      ? filters.jobType.filter(type => type !== jobType)
      : [...filters.jobType, jobType]
    updateFilter("jobType", newJobTypes)
  }

  const clearAllFilters = () => {
    setFilters({
      search: "",
      location: "",
      category: "",
      jobType: [],
      salaryRange: [30000, 200000],
      experienceLevel: "",
      remoteWork: false,
      companySize: "",
      postedWithin: ""
    })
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
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return "1 day ago"
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return `${Math.ceil(diffDays / 30)} months ago`
  }

  const activeFiltersCount = [
    filters.search,
    filters.location,
    filters.category,
    filters.jobType.length > 0,
    filters.experienceLevel,
    filters.remoteWork,
    filters.companySize,
    filters.postedWithin
  ].filter(Boolean).length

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
              <Link href="/jobs/advanced-search" className="text-blue-600 font-medium">Advanced Search</Link>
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
        <Link href="/jobs">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>
        </Link>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Advanced Filters Sidebar */}
          <div className="lg:w-1/3">
            <Card className="sticky top-8">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center">
                    <Filter className="h-5 w-5 mr-2" />
                    Advanced Filters
                    {activeFiltersCount > 0 && (
                      <Badge variant="secondary" className="ml-2">
                        {activeFiltersCount}
                      </Badge>
                    )}
                  </CardTitle>
                  {activeFiltersCount > 0 && (
                    <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                      <X className="h-4 w-4 mr-1" />
                      Clear All
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Search Keywords */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Keywords</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Job title, skills, company..."
                      value={filters.search}
                      onChange={(e) => updateFilter("search", e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Location */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Location</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="City, state, or country"
                      value={filters.location}
                      onChange={(e) => updateFilter("location", e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                <Separator />

                {/* Category */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Category</Label>
                  <Select value={filters.category || "all"} onValueChange={(value) => updateFilter("category", value === "all" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All categories</SelectItem>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.category_name}>
                          {category.category_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Job Type */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">Job Type</Label>
                  <div className="space-y-2">
                    {jobTypes.map((type) => (
                      <div key={type.value} className="flex items-center space-x-2">
                        <Checkbox
                          id={type.value}
                          checked={filters.jobType.includes(type.value)}
                          onCheckedChange={() => toggleJobType(type.value)}
                        />
                        <Label htmlFor={type.value} className="text-sm font-normal">
                          {type.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Salary Range */}
                <div>
                  <Label className="text-sm font-medium mb-3 block">
                    Salary Range: ${filters.salaryRange[0].toLocaleString()} - ${filters.salaryRange[1].toLocaleString()}
                  </Label>
                  <Slider
                    value={filters.salaryRange}
                    onValueChange={(value) => updateFilter("salaryRange", value as [number, number])}
                    max={300000}
                    min={20000}
                    step={5000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>$20k</span>
                    <span>$300k+</span>
                  </div>
                </div>

                {/* Experience Level */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Experience Level</Label>
                  <Select value={filters.experienceLevel || "any"} onValueChange={(value) => updateFilter("experienceLevel", value === "any" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any experience" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any experience</SelectItem>
                      {experienceLevels.map((level) => (
                        <SelectItem key={level.value} value={level.value}>
                          {level.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Company Size */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Company Size</Label>
                  <Select value={filters.companySize || "any-size"} onValueChange={(value) => updateFilter("companySize", value === "any-size" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any-size">Any size</SelectItem>
                      {companySizes.map((size) => (
                        <SelectItem key={size.value} value={size.value}>
                          {size.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Posted Within */}
                <div>
                  <Label className="text-sm font-medium mb-2 block">Posted Within</Label>
                  <Select value={filters.postedWithin || "any-time"} onValueChange={(value) => updateFilter("postedWithin", value === "any-time" ? "" : value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any-time">Any time</SelectItem>
                      {postedWithinOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Remote Work */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remote"
                    checked={filters.remoteWork}
                    onCheckedChange={(checked) => updateFilter("remoteWork", checked)}
                  />
                  <Label htmlFor="remote" className="text-sm font-medium">
                    Remote work only
                  </Label>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search Results */}
          <div className="lg:w-2/3">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Advanced Job Search
              </h1>
              <p className="text-gray-600">
                {loading ? "Searching..." : `${totalJobs} jobs found`}
                {activeFiltersCount > 0 && ` with ${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''} applied`}
              </p>
            </div>

            {/* Active Filters Display */}
            {activeFiltersCount > 0 && (
              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {filters.search && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        Keywords: {filters.search}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => updateFilter("search", "")}
                        />
                      </Badge>
                    )}
                    {filters.location && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        Location: {filters.location}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => updateFilter("location", "")}
                        />
                      </Badge>
                    )}
                    {filters.category && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        Category: {filters.category}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => updateFilter("category", "")}
                        />
                      </Badge>
                    )}
                    {filters.jobType.map((type) => (
                      <Badge key={type} variant="secondary" className="flex items-center gap-1">
                        {formatJobType(type)}
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => toggleJobType(type)}
                        />
                      </Badge>
                    ))}
                    {filters.remoteWork && (
                      <Badge variant="secondary" className="flex items-center gap-1">
                        Remote Only
                        <X 
                          className="h-3 w-3 cursor-pointer" 
                          onClick={() => updateFilter("remoteWork", false)}
                        />
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Job Results */}
            {loading ? (
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardContent className="p-6">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2 mb-4"></div>
                      <div className="h-3 bg-gray-200 rounded w-full mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-2/3"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : jobs.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs found</h3>
                  <p className="text-gray-600 mb-4">
                    Try adjusting your search criteria or removing some filters
                  </p>
                  <Button onClick={clearAllFilters}>Clear All Filters</Button>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {jobs.map((job) => (
                  <Card key={job.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="secondary">{job.category}</Badge>
                            <Badge variant="outline">{formatJobType(job.job_type)}</Badge>
                            <span className="text-sm text-gray-500">
                              {formatDate(job.posted_at)}
                            </span>
                          </div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">
                            {job.title}
                          </h3>
                          <div className="flex items-center text-gray-600 mb-2">
                            <Building className="h-4 w-4 mr-1" />
                            <span className="mr-4">{job.company_name}</span>
                            <MapPin className="h-4 w-4 mr-1" />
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
                              <Clock className="h-4 w-4 mr-1" />
                              {job.view_count} views
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Link href={`/jobs/${job.id}`}>
                          <Button>View Details</Button>
                        </Link>
                        <Button variant="outline">Save Job</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Pagination */}
            {!loading && jobs.length > 0 && (
              <div className="flex justify-center mt-8">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                  >
                    Previous
                  </Button>
                  <span className="flex items-center px-4 py-2 text-sm">
                    Page {currentPage}
                  </span>
                  <Button
                    variant="outline"
                    onClick={() => setCurrentPage(currentPage + 1)}
                    disabled={jobs.length < 10}
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
