"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Briefcase, Clock, Award, CheckCircle, XCircle, Play, RotateCcw, Download, Trophy, Target, BookOpen, Code, Database, Palette, Smartphone } from 'lucide-react'

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

interface Assessment {
  id: number
  title: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  duration: number
  totalQuestions: number
  passingScore: number
  description: string
  icon: any
  questions: Question[]
}

interface AssessmentResult {
  assessmentId: number
  score: number
  totalQuestions: number
  correctAnswers: number
  timeSpent: number
  completedAt: string
  passed: boolean
  certificate?: string
}

export default function SkillsAssessmentPage() {
  const [assessments, setAssessments] = useState<Assessment[]>([])
  const [completedAssessments, setCompletedAssessments] = useState<AssessmentResult[]>([])
  const [activeAssessment, setActiveAssessment] = useState<Assessment | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({})
  const [timeRemaining, setTimeRemaining] = useState(0)
  const [isAssessmentActive, setIsAssessmentActive] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [currentResult, setCurrentResult] = useState<AssessmentResult | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Mock assessments data
  const mockAssessments: Assessment[] = [
    {
      id: 1,
      title: "React Fundamentals",
      category: "Frontend",
      difficulty: "Intermediate",
      duration: 30,
      totalQuestions: 20,
      passingScore: 80,
      description: "Test your knowledge of React components, hooks, and state management",
      icon: Code,
      questions: [
        {
          id: 1,
          question: "What is the correct way to create a functional component in React?",
          options: [
            "function MyComponent() { return <div>Hello</div>; }",
            "const MyComponent = () => { return <div>Hello</div>; }",
            "class MyComponent extends React.Component { render() { return <div>Hello</div>; } }",
            "Both A and B are correct"
          ],
          correctAnswer: 3,
          explanation: "Both function declarations and arrow functions are valid ways to create functional components in React."
        },
        {
          id: 2,
          question: "Which hook is used for managing component state in functional components?",
          options: [
            "useEffect",
            "useState",
            "useContext",
            "useReducer"
          ],
          correctAnswer: 1,
          explanation: "useState is the primary hook for managing local component state in functional components."
        },
        {
          id: 3,
          question: "What does the useEffect hook do?",
          options: [
            "Manages component state",
            "Handles side effects in functional components",
            "Creates context for components",
            "Optimizes component performance"
          ],
          correctAnswer: 1,
          explanation: "useEffect is used to perform side effects in functional components, such as data fetching, subscriptions, or DOM manipulation."
        }
      ]
    },
    {
      id: 2,
      title: "JavaScript ES6+",
      category: "Programming",
      difficulty: "Beginner",
      duration: 25,
      totalQuestions: 15,
      passingScore: 75,
      description: "Modern JavaScript features including arrow functions, destructuring, and promises",
      icon: Code,
      questions: [
        {
          id: 1,
          question: "What is the correct syntax for arrow functions?",
          options: [
            "const func = (x) => { return x * 2; }",
            "const func = x => x * 2",
            "const func = (x) => x * 2",
            "All of the above"
          ],
          correctAnswer: 3,
          explanation: "All three syntaxes are valid arrow function formats in JavaScript."
        }
      ]
    },
    {
      id: 3,
      title: "SQL Database Design",
      category: "Backend",
      difficulty: "Advanced",
      duration: 45,
      totalQuestions: 25,
      passingScore: 85,
      description: "Advanced SQL queries, database normalization, and performance optimization",
      icon: Database,
      questions: [
        {
          id: 1,
          question: "What is database normalization?",
          options: [
            "The process of organizing data to reduce redundancy",
            "The process of backing up database data",
            "The process of encrypting database data",
            "The process of indexing database tables"
          ],
          correctAnswer: 0,
          explanation: "Database normalization is the process of organizing data in a database to reduce redundancy and improve data integrity."
        }
      ]
    },
    {
      id: 4,
      title: "UI/UX Design Principles",
      category: "Design",
      difficulty: "Intermediate",
      duration: 35,
      totalQuestions: 18,
      passingScore: 80,
      description: "User interface design, user experience principles, and design thinking",
      icon: Palette,
      questions: [
        {
          id: 1,
          question: "What is the primary goal of user experience (UX) design?",
          options: [
            "To make interfaces look beautiful",
            "To create meaningful and relevant experiences for users",
            "To use the latest design trends",
            "To minimize development costs"
          ],
          correctAnswer: 1,
          explanation: "UX design focuses on creating meaningful and relevant experiences for users by understanding their needs and behaviors."
        }
      ]
    }
  ]

  const mockCompletedAssessments: AssessmentResult[] = [
    {
      assessmentId: 2,
      score: 87,
      totalQuestions: 15,
      correctAnswers: 13,
      timeSpent: 18,
      completedAt: "2024-01-10T14:30:00Z",
      passed: true,
      certificate: "cert-js-es6-2024-001"
    }
  ]

  useEffect(() => {
    setAssessments(mockAssessments)
    setCompletedAssessments(mockCompletedAssessments)
  }, [])

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isAssessmentActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            handleSubmitAssessment()
            return 0
          }
          return prev - 1
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isAssessmentActive, timeRemaining])

  const categories = ["all", "Frontend", "Backend", "Programming", "Design"]

  const filteredAssessments = selectedCategory === "all" 
    ? assessments 
    : assessments.filter(assessment => assessment.category === selectedCategory)

  const startAssessment = (assessment: Assessment) => {
    setActiveAssessment(assessment)
    setCurrentQuestionIndex(0)
    setSelectedAnswers({})
    setTimeRemaining(assessment.duration * 60) // Convert minutes to seconds
    setIsAssessmentActive(true)
    setShowResults(false)
  }

  const selectAnswer = (questionId: number, answerIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: answerIndex
    }))
  }

  const nextQuestion = () => {
    if (activeAssessment && currentQuestionIndex < activeAssessment.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1)
    }
  }

  const previousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1)
    }
  }

  const handleSubmitAssessment = () => {
    if (!activeAssessment) return

    let correctAnswers = 0
    activeAssessment.questions.forEach(question => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correctAnswers++
      }
    })

    const score = Math.round((correctAnswers / activeAssessment.questions.length) * 100)
    const timeSpent = activeAssessment.duration - Math.floor(timeRemaining / 60)
    const passed = score >= activeAssessment.passingScore

    const result: AssessmentResult = {
      assessmentId: activeAssessment.id,
      score,
      totalQuestions: activeAssessment.questions.length,
      correctAnswers,
      timeSpent,
      completedAt: new Date().toISOString(),
      passed,
      certificate: passed ? `cert-${activeAssessment.title.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}` : undefined
    }

    setCurrentResult(result)
    setCompletedAssessments(prev => [...prev, result])
    setIsAssessmentActive(false)
    setShowResults(true)
  }

  const retakeAssessment = (assessmentId: number) => {
    const assessment = assessments.find(a => a.id === assessmentId)
    if (assessment) {
      startAssessment(assessment)
    }
  }

  const downloadCertificate = (certificate: string) => {
    // In a real app, this would generate and download a PDF certificate
    alert(`Certificate ${certificate} would be downloaded`)
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800"
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800"
      case "Advanced":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Frontend":
        return Code
      case "Backend":
        return Database
      case "Programming":
        return Code
      case "Design":
        return Palette
      case "Mobile":
        return Smartphone
      default:
        return BookOpen
    }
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
              <Link href="/skills-assessment" className="text-blue-600 font-medium">Skills Assessment</Link>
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
        {/* Assessment Taking Interface */}
        {isAssessmentActive && activeAssessment && (
          <Card className="mb-8">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>{activeAssessment.title}</CardTitle>
                  <CardDescription>
                    Question {currentQuestionIndex + 1} of {activeAssessment.questions.length}
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center text-red-600">
                    <Clock className="h-4 w-4 mr-1" />
                    <span className="font-mono text-lg">{formatTime(timeRemaining)}</span>
                  </div>
                </div>
              </div>
              <Progress 
                value={(currentQuestionIndex / activeAssessment.questions.length) * 100} 
                className="w-full"
              />
            </CardHeader>
            <CardContent>
              {activeAssessment.questions[currentQuestionIndex] && (
                <div className="space-y-6">
                  <h3 className="text-lg font-medium text-gray-900">
                    {activeAssessment.questions[currentQuestionIndex].question}
                  </h3>
                  
                  <RadioGroup
                    value={selectedAnswers[activeAssessment.questions[currentQuestionIndex].id]?.toString()}
                    onValueChange={(value) => 
                      selectAnswer(activeAssessment.questions[currentQuestionIndex].id, parseInt(value))
                    }
                  >
                    {activeAssessment.questions[currentQuestionIndex].options.map((option, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                        <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">
                          {option}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>

                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={previousQuestion}
                      disabled={currentQuestionIndex === 0}
                    >
                      Previous
                    </Button>
                    
                    <div className="space-x-2">
                      {currentQuestionIndex === activeAssessment.questions.length - 1 ? (
                        <Button onClick={handleSubmitAssessment}>
                          Submit Assessment
                        </Button>
                      ) : (
                        <Button onClick={nextQuestion}>
                          Next
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Results Dialog */}
        <Dialog open={showResults} onOpenChange={setShowResults}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center">
                {currentResult?.passed ? (
                  <CheckCircle className="h-6 w-6 text-green-600 mr-2" />
                ) : (
                  <XCircle className="h-6 w-6 text-red-600 mr-2" />
                )}
                Assessment {currentResult?.passed ? "Passed" : "Failed"}
              </DialogTitle>
              <DialogDescription>
                {activeAssessment?.title} - {activeAssessment?.difficulty} Level
              </DialogDescription>
            </DialogHeader>
            
            {currentResult && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-gray-900 mb-2">
                    {currentResult.score}%
                  </div>
                  <p className="text-gray-600">
                    {currentResult.correctAnswers} out of {currentResult.totalQuestions} questions correct
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <Clock className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                    <div className="text-lg font-semibold text-blue-900">
                      {currentResult.timeSpent} min
                    </div>
                    <div className="text-sm text-blue-600">Time Spent</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <Target className="h-6 w-6 text-green-600 mx-auto mb-2" />
                    <div className="text-lg font-semibold text-green-900">
                      {activeAssessment?.passingScore}%
                    </div>
                    <div className="text-sm text-green-600">Passing Score</div>
                  </div>
                </div>

                {currentResult.passed && currentResult.certificate && (
                  <Alert>
                    <Trophy className="h-4 w-4" />
                    <AlertDescription>
                      Congratulations! You've earned a certificate for this assessment.
                      <Button
                        variant="link"
                        className="p-0 h-auto ml-2"
                        onClick={() => downloadCertificate(currentResult.certificate!)}
                      >
                        <Download className="h-4 w-4 mr-1" />
                        Download Certificate
                      </Button>
                    </AlertDescription>
                  </Alert>
                )}

                <div className="flex gap-2">
                  <Button
                    onClick={() => setShowResults(false)}
                    className="flex-1"
                  >
                    Continue
                  </Button>
                  {!currentResult.passed && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        setShowResults(false)
                        retakeAssessment(currentResult.assessmentId)
                      }}
                    >
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Retake
                    </Button>
                  )}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Main Content */}
        {!isAssessmentActive && (
          <>
            {/* Header Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Skills Assessment</h1>
              <p className="text-gray-600">
                Test your technical skills and earn certificates to showcase your expertise
              </p>
            </div>

            <Tabs defaultValue="available" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="available">Available Assessments</TabsTrigger>
                <TabsTrigger value="completed">Completed Assessments</TabsTrigger>
              </TabsList>

              {/* Available Assessments */}
              <TabsContent value="available">
                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category === "all" ? "All Categories" : category}
                    </Button>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredAssessments.map((assessment) => {
                    const IconComponent = getCategoryIcon(assessment.category)
                    const isCompleted = completedAssessments.some(ca => ca.assessmentId === assessment.id)
                    const completedResult = completedAssessments.find(ca => ca.assessmentId === assessment.id)

                    return (
                      <Card key={assessment.id} className="hover:shadow-md transition-shadow">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="p-2 bg-blue-100 rounded-lg">
                                <IconComponent className="h-6 w-6 text-blue-600" />
                              </div>
                              <div>
                                <CardTitle className="text-lg">{assessment.title}</CardTitle>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Badge variant="secondary">{assessment.category}</Badge>
                                  <Badge className={getDifficultyColor(assessment.difficulty)}>
                                    {assessment.difficulty}
                                  </Badge>
                                </div>
                              </div>
                            </div>
                            {isCompleted && completedResult?.passed && (
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            )}
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-gray-600 mb-4">{assessment.description}</p>
                          
                          <div className="space-y-2 text-sm text-gray-500 mb-4">
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 mr-2" />
                              <span>{assessment.duration} minutes</span>
                            </div>
                            <div className="flex items-center">
                              <BookOpen className="h-4 w-4 mr-2" />
                              <span>{assessment.totalQuestions} questions</span>
                            </div>
                            <div className="flex items-center">
                              <Target className="h-4 w-4 mr-2" />
                              <span>{assessment.passingScore}% to pass</span>
                            </div>
                          </div>

                          {isCompleted && completedResult ? (
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span>Last Score:</span>
                                <span className={`font-medium ${
                                  completedResult.passed ? 'text-green-600' : 'text-red-600'
                                }`}>
                                  {completedResult.score}%
                                </span>
                              </div>
                              <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => retakeAssessment(assessment.id)}
                              >
                                <RotateCcw className="h-4 w-4 mr-2" />
                                Retake Assessment
                              </Button>
                            </div>
                          ) : (
                            <Button
                              className="w-full"
                              onClick={() => startAssessment(assessment)}
                            >
                              <Play className="h-4 w-4 mr-2" />
                              Start Assessment
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              {/* Completed Assessments */}
              <TabsContent value="completed">
                {completedAssessments.length === 0 ? (
                  <Card>
                    <CardContent className="p-12 text-center">
                      <Award className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No completed assessments</h3>
                      <p className="text-gray-600 mb-4">
                        Start taking assessments to track your progress and earn certificates
                      </p>
                      <Button onClick={() => document.querySelector('[value="available"]')?.click()}>
                        Browse Assessments
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {completedAssessments.map((result) => {
                      const assessment = assessments.find(a => a.id === result.assessmentId)
                      if (!assessment) return null

                      return (
                        <Card key={result.assessmentId}>
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div className={`p-2 rounded-lg ${
                                  result.passed ? 'bg-green-100' : 'bg-red-100'
                                }`}>
                                  {result.passed ? (
                                    <CheckCircle className="h-6 w-6 text-green-600" />
                                  ) : (
                                    <XCircle className="h-6 w-6 text-red-600" />
                                  )}
                                </div>
                                <div>
                                  <h3 className="font-semibold text-gray-900">{assessment.title}</h3>
                                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                                    <span>Score: {result.score}%</span>
                                    <span>•</span>
                                    <span>{result.correctAnswers}/{result.totalQuestions} correct</span>
                                    <span>•</span>
                                    <span>Completed {new Date(result.completedAt).toLocaleDateString()}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                {result.certificate && (
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => downloadCertificate(result.certificate!)}
                                  >
                                    <Download className="h-4 w-4 mr-2" />
                                    Certificate
                                  </Button>
                                )}
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => retakeAssessment(result.assessmentId)}
                                >
                                  <RotateCcw className="h-4 w-4 mr-2" />
                                  Retake
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  )
}
