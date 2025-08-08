"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Briefcase, User, Upload, Save, ArrowLeft } from 'lucide-react'
import { ResumeUpload } from "@/components/resume-upload"

interface Profile {
  id: number
  first_name: string
  last_name: string
  country: string
  phone_number: string
  job_title: string
  gender: string
  bio: string
  linkedin: string
  skills: string
  portfolio: string
  profile_completed: boolean
  resume?: string
}

const countries = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
  { code: "GB", name: "United Kingdom" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "AU", name: "Australia" },
  { code: "IN", name: "India" },
  { code: "SG", name: "Singapore" }
]

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile>({
    id: 0,
    first_name: "",
    last_name: "",
    country: "",
    phone_number: "",
    job_title: "",
    gender: "",
    bio: "",
    linkedin: "",
    skills: "",
    portfolio: "",
    profile_completed: false,
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      const authToken = localStorage.getItem("authToken")
      if (!authToken) {
        window.location.href = "/auth/login"
        return
      }

      const response = await fetch("https://mysite-z2xs.onrender.com/api/users/profile/update/", {
        headers: { "Authorization": `Basic ${authToken}` }
      })

      if (response.ok) {
        const data = await response.json()
        setProfile(data)
      }
    } catch (error) {
      setError("Error loading profile")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError("")
    setMessage("")

    try {
      const authToken = localStorage.getItem("authToken")
      const response = await fetch("https://mysite-z2xs.onrender.com/api/users/profile/update/", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${authToken}`
        },
        body: JSON.stringify(profile)
      })

      if (response.ok) {
        const updatedProfile = await response.json()
        setProfile(updatedProfile)
        setMessage("Profile updated successfully!")
      } else {
        setError("Failed to update profile")
      }
    } catch (error) {
      setError("Network error. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }))
  }

  const skillsArray = profile.skills ? profile.skills.split(",").map(s => s.trim()).filter(Boolean) : []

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
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost">Dashboard</Button>
              </Link>
              <Button variant="outline">Sign Out</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link href="/dashboard">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Preview */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Profile Preview</CardTitle>
                <CardDescription>How your profile appears to employers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center space-y-4">
                  <Avatar className="h-24 w-24 mx-auto">
                    <AvatarImage src="/placeholder.svg?height=96&width=96" />
                    <AvatarFallback className="text-lg">
                      {profile.first_name?.[0]}{profile.last_name?.[0]}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h3 className="text-lg font-semibold">
                      {profile.first_name} {profile.last_name}
                    </h3>
                    <p className="text-gray-600">{profile.job_title || "Job Title"}</p>
                  </div>

                  {profile.bio && (
                    <p className="text-sm text-gray-700 text-left">{profile.bio}</p>
                  )}

                  {skillsArray.length > 0 && (
                    <div className="text-left">
                      <h4 className="font-medium mb-2">Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        {skillsArray.slice(0, 6).map((skill, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {skillsArray.length > 6 && (
                          <Badge variant="outline" className="text-xs">
                            +{skillsArray.length - 6} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}

                  <Button variant="outline" className="w-full">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Photo
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Profile Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Edit Profile</CardTitle>
                <CardDescription>
                  Keep your profile up to date to attract the right opportunities
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {message && (
                    <Alert>
                      <AlertDescription>{message}</AlertDescription>
                    </Alert>
                  )}
                  
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  {/* Basic Information */}
                  <div>
                    <h3 className="text-lg font-medium mb-4">Basic Information</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="first_name">First Name *</Label>
                        <Input
                          id="first_name"
                          value={profile.first_name}
                          onChange={(e) => handleChange("first_name", e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="last_name">Last Name *</Label>
                        <Input
                          id="last_name"
                          value={profile.last_name}
                          onChange={(e) => handleChange("last_name", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="job_title">Job Title</Label>
                      <Input
                        id="job_title"
                        placeholder="e.g. Software Engineer"
                        value={profile.job_title}
                        onChange={(e) => handleChange("job_title", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone_number">Phone Number</Label>
                      <Input
                        id="phone_number"
                        placeholder="+1 (555) 123-4567"
                        value={profile.phone_number}
                        onChange={(e) => handleChange("phone_number", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="country">Country *</Label>
                      <Select value={profile.country} onValueChange={(value) => handleChange("country", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          {countries.map((country) => (
                            <SelectItem key={country.code} value={country.code}>
                              {country.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="gender">Gender</Label>
                      <Select value={profile.gender} onValueChange={(value) => handleChange("gender", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="M">Male</SelectItem>
                          <SelectItem value="F">Female</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  {/* Professional Information */}
                  <div>
                    <h3 className="text-lg font-medium mb-4">Professional Information</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                          id="bio"
                          placeholder="Tell employers about yourself, your experience, and what you're looking for..."
                          value={profile.bio}
                          onChange={(e) => handleChange("bio", e.target.value)}
                          rows={4}
                        />
                      </div>

                      <div>
                        <Label htmlFor="skills">Skills</Label>
                        <Textarea
                          id="skills"
                          placeholder="Enter your skills separated by commas (e.g. JavaScript, React, Node.js, Python)"
                          value={profile.skills}
                          onChange={(e) => handleChange("skills", e.target.value)}
                          rows={3}
                        />
                        <p className="text-sm text-gray-500 mt-1">
                          Separate skills with commas
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Links */}
                  <div>
                    <h3 className="text-lg font-medium mb-4">Links</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="linkedin">LinkedIn Profile</Label>
                        <Input
                          id="linkedin"
                          type="url"
                          placeholder="https://linkedin.com/in/yourprofile"
                          value={profile.linkedin}
                          onChange={(e) => handleChange("linkedin", e.target.value)}
                        />
                      </div>

                      <div>
                        <Label htmlFor="portfolio">Portfolio Website</Label>
                        <Input
                          id="portfolio"
                          type="url"
                          placeholder="https://yourportfolio.com"
                          value={profile.portfolio}
                          onChange={(e) => handleChange("portfolio", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Resume Upload */}
                  <div>
                    <h3 className="text-lg font-medium mb-4">Resume</h3>
                    <ResumeUpload 
                      currentResumeUrl={profile.resume || undefined}
                      onUploadComplete={(url) => handleChange("resume", url)}
                    />
                  </div>

                  <div className="flex gap-4 pt-6">
                    <Button type="submit" disabled={saving} className="flex-1">
                      <Save className="h-4 w-4 mr-2" />
                      {saving ? "Saving..." : "Save Profile"}
                    </Button>
                    <Link href="/dashboard">
                      <Button type="button" variant="outline">
                        Cancel
                      </Button>
                    </Link>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
