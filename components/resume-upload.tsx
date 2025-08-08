"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, File, X, Check, AlertCircle, Download, Eye } from 'lucide-react'

interface ResumeUploadProps {
  onUploadComplete?: (fileUrl: string) => void
  currentResumeUrl?: string
}

export function ResumeUpload({ onUploadComplete, currentResumeUrl }: ResumeUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (file: File) => {
    if (!file) return

    // Validate file type
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    if (!allowedTypes.includes(file.type)) {
      setError("Please upload a PDF or Word document")
      return
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      setError("File size must be less than 5MB")
      return
    }

    uploadFile(file)
  }

  const uploadFile = async (file: File) => {
    setUploading(true)
    setError("")
    setSuccess("")
    setUploadProgress(0)

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return 90
          }
          return prev + 10
        })
      }, 200)

      // Create FormData for file upload
      const formData = new FormData()
      formData.append('resume', file)

      const authToken = localStorage.getItem("authToken")
      
      // Note: This endpoint might need to be implemented on the backend
      const response = await fetch("https://mysite-z2xs.onrender.com/api/users/profile/resume/", {
        method: "POST",
        headers: {
          "Authorization": `Basic ${authToken}`
        },
        body: formData
      })

      clearInterval(progressInterval)
      setUploadProgress(100)

      if (response.ok) {
        const data = await response.json()
        setSuccess("Resume uploaded successfully!")
        onUploadComplete?.(data.resume_url || "/placeholder-resume.pdf")
      } else {
        throw new Error("Upload failed")
      }
    } catch (error) {
      setError("Failed to upload resume. Please try again.")
      setUploadProgress(0)
    } finally {
      setUploading(false)
    }
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0])
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0])
    }
  }

  const removeResume = async () => {
    try {
      const authToken = localStorage.getItem("authToken")
      const response = await fetch("https://mysite-z2xs.onrender.com/api/users/profile/update/", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Basic ${authToken}`
        },
        body: JSON.stringify({ resume: null })
      })

      if (response.ok) {
        setSuccess("Resume removed successfully!")
        onUploadComplete?.("")
      } else {
        setError("Failed to remove resume")
      }
    } catch (error) {
      setError("Failed to remove resume")
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <File className="h-5 w-5 mr-2" />
          Resume Upload
        </CardTitle>
        <CardDescription>
          Upload your resume to apply for jobs quickly. Supported formats: PDF, DOC, DOCX (Max 5MB)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert>
            <Check className="h-4 w-4" />
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {currentResumeUrl ? (
          <div className="border rounded-lg p-4 bg-green-50 border-green-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <File className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-green-900">Resume uploaded</p>
                  <p className="text-sm text-green-700">Your resume is ready for job applications</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm" asChild>
                  <a href={currentResumeUrl} target="_blank" rel="noopener noreferrer">
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </a>
                </Button>
                <Button variant="outline" size="sm" asChild>
                  <a href={currentResumeUrl} download>
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </a>
                </Button>
                <Button variant="outline" size="sm" onClick={removeResume}>
                  <X className="h-4 w-4 mr-1" />
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {uploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Uploading resume...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="w-full" />
              </div>
            )}

            <div
              className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                dragActive
                  ? "border-blue-400 bg-blue-50"
                  : "border-gray-300 hover:border-gray-400"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Upload your resume
              </h3>
              <p className="text-gray-600 mb-4">
                Drag and drop your resume here, or click to browse
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                <Badge variant="secondary">PDF</Badge>
                <Badge variant="secondary">DOC</Badge>
                <Badge variant="secondary">DOCX</Badge>
                <Badge variant="secondary">Max 5MB</Badge>
              </div>
              <Button
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
              >
                Choose File
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>
          </>
        )}

        <div className="text-sm text-gray-600">
          <h4 className="font-medium mb-2">Tips for a great resume:</h4>
          <ul className="space-y-1 text-sm">
            <li>• Keep it to 1-2 pages maximum</li>
            <li>• Use a clean, professional format</li>
            <li>• Include relevant keywords from job descriptions</li>
            <li>• Highlight your achievements with specific metrics</li>
            <li>• Proofread for spelling and grammar errors</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  )
}
