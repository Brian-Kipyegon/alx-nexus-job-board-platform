"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Search, Send, Plus, Paperclip, MoreVertical, Phone, Video, Info, Briefcase, Building, MapPin, Clock } from 'lucide-react'

interface Message {
  id: number
  senderId: number
  senderName: string
  senderAvatar: string
  content: string
  timestamp: string
  isRead: boolean
  attachments?: string[]
}

interface Conversation {
  id: number
  participantId: number
  participantName: string
  participantAvatar: string
  participantRole: "candidate" | "recruiter"
  company?: string
  jobTitle?: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  isOnline: boolean
  messages: Message[]
}

interface NewMessageData {
  recipientType: "candidate" | "recruiter"
  recipientId: string
  subject: string
  message: string
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [newMessage, setNewMessage] = useState("")
  const [showNewMessageDialog, setShowNewMessageDialog] = useState(false)
  const [newMessageData, setNewMessageData] = useState<NewMessageData>({
    recipientType: "recruiter",
    recipientId: "",
    subject: "",
    message: ""
  })
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Mock data for demonstration
  const mockConversations: Conversation[] = [
    {
      id: 1,
      participantId: 101,
      participantName: "Sarah Johnson",
      participantAvatar: "/placeholder.svg?height=40&width=40&text=SJ",
      participantRole: "recruiter",
      company: "TechCorp Inc.",
      jobTitle: "Senior React Developer",
      lastMessage: "Thanks for your application! We'd like to schedule an interview.",
      lastMessageTime: "2 hours ago",
      unreadCount: 2,
      isOnline: true,
      messages: [
        {
          id: 1,
          senderId: 101,
          senderName: "Sarah Johnson",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=SJ",
          content: "Hi! I reviewed your application for the Senior React Developer position. Your experience looks great!",
          timestamp: "2024-01-15T10:30:00Z",
          isRead: true
        },
        {
          id: 2,
          senderId: 1,
          senderName: "You",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=ME",
          content: "Thank you for reaching out! I'm very interested in this opportunity. Could you tell me more about the team structure?",
          timestamp: "2024-01-15T11:15:00Z",
          isRead: true
        },
        {
          id: 3,
          senderId: 101,
          senderName: "Sarah Johnson",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=SJ",
          content: "Of course! We have a team of 8 developers working on our main product. Thanks for your application! We'd like to schedule an interview.",
          timestamp: "2024-01-15T14:20:00Z",
          isRead: false
        }
      ]
    },
    {
      id: 2,
      participantId: 102,
      participantName: "Mike Chen",
      participantAvatar: "/placeholder.svg?height=40&width=40&text=MC",
      participantRole: "recruiter",
      company: "StartupXYZ",
      jobTitle: "Full Stack Engineer",
      lastMessage: "When would be a good time for a quick call?",
      lastMessageTime: "1 day ago",
      unreadCount: 0,
      isOnline: false,
      messages: [
        {
          id: 4,
          senderId: 102,
          senderName: "Mike Chen",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=MC",
          content: "Hi there! I came across your profile and think you'd be a great fit for our Full Stack Engineer role.",
          timestamp: "2024-01-14T09:00:00Z",
          isRead: true
        },
        {
          id: 5,
          senderId: 1,
          senderName: "You",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=ME",
          content: "Hi Mike! Thanks for reaching out. I'd love to learn more about the position.",
          timestamp: "2024-01-14T09:30:00Z",
          isRead: true
        },
        {
          id: 6,
          senderId: 102,
          senderName: "Mike Chen",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=MC",
          content: "Great! When would be a good time for a quick call?",
          timestamp: "2024-01-14T10:15:00Z",
          isRead: true
        }
      ]
    },
    {
      id: 3,
      participantId: 103,
      participantName: "Alex Rivera",
      participantAvatar: "/placeholder.svg?height=40&width=40&text=AR",
      participantRole: "candidate",
      jobTitle: "Applied for: Product Manager",
      lastMessage: "I have experience with Agile methodologies and product roadmapping.",
      lastMessageTime: "3 days ago",
      unreadCount: 1,
      isOnline: true,
      messages: [
        {
          id: 7,
          senderId: 1,
          senderName: "You",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=ME",
          content: "Hi Alex! I saw your application for our Product Manager position. Could you tell me about your experience with product strategy?",
          timestamp: "2024-01-12T15:00:00Z",
          isRead: true
        },
        {
          id: 8,
          senderId: 103,
          senderName: "Alex Rivera",
          senderAvatar: "/placeholder.svg?height=32&width=32&text=AR",
          content: "I have experience with Agile methodologies and product roadmapping.",
          timestamp: "2024-01-12T16:30:00Z",
          isRead: false
        }
      ]
    }
  ]

  useEffect(() => {
    setConversations(mockConversations)
    setActiveConversation(mockConversations[0])
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [activeConversation?.messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const filteredConversations = conversations.filter(conv =>
    conv.participantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.jobTitle?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const sendMessage = () => {
    if (!newMessage.trim() || !activeConversation) return

    const message: Message = {
      id: Date.now(),
      senderId: 1,
      senderName: "You",
      senderAvatar: "/placeholder.svg?height=32&width=32&text=ME",
      content: newMessage,
      timestamp: new Date().toISOString(),
      isRead: true
    }

    const updatedConversation = {
      ...activeConversation,
      messages: [...activeConversation.messages, message],
      lastMessage: newMessage,
      lastMessageTime: "Just now"
    }

    setActiveConversation(updatedConversation)
    setConversations(prev => 
      prev.map(conv => 
        conv.id === activeConversation.id ? updatedConversation : conv
      )
    )
    setNewMessage("")
  }

  const markAsRead = (conversationId: number) => {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === conversationId
          ? { ...conv, unreadCount: 0, messages: conv.messages.map(msg => ({ ...msg, isRead: true })) }
          : conv
      )
    )
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return "Today"
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday"
    } else {
      return date.toLocaleDateString()
    }
  }

  const handleNewMessage = () => {
    // In a real app, this would send the message via API
    console.log("Sending new message:", newMessageData)
    setShowNewMessageDialog(false)
    setNewMessageData({
      recipientType: "recruiter",
      recipientId: "",
      subject: "",
      message: ""
    })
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
              <Link href="/messages" className="text-blue-600 font-medium">Messages</Link>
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
        <div className="bg-white rounded-lg shadow-sm h-[calc(100vh-12rem)] flex">
          {/* Conversations Sidebar */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            {/* Sidebar Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Messages</h2>
                <Dialog open={showNewMessageDialog} onOpenChange={setShowNewMessageDialog}>
                  <DialogTrigger asChild>
                    <Button size="sm">
                      <Plus className="h-4 w-4 mr-2" />
                      New
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>New Message</DialogTitle>
                      <DialogDescription>
                        Start a new conversation with a recruiter or candidate
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Recipient Type</Label>
                        <Select 
                          value={newMessageData.recipientType} 
                          onValueChange={(value: "candidate" | "recruiter") => 
                            setNewMessageData({...newMessageData, recipientType: value})
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="recruiter">Recruiter</SelectItem>
                            <SelectItem value="candidate">Candidate</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Recipient</Label>
                        <Input
                          placeholder="Search for a person..."
                          value={newMessageData.recipientId}
                          onChange={(e) => setNewMessageData({...newMessageData, recipientId: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>Subject</Label>
                        <Input
                          placeholder="Message subject..."
                          value={newMessageData.subject}
                          onChange={(e) => setNewMessageData({...newMessageData, subject: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label>Message</Label>
                        <Textarea
                          placeholder="Type your message..."
                          rows={4}
                          value={newMessageData.message}
                          onChange={(e) => setNewMessageData({...newMessageData, message: e.target.value})}
                        />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={handleNewMessage} className="flex-1">
                          Send Message
                        </Button>
                        <Button variant="outline" onClick={() => setShowNewMessageDialog(false)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
              
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Conversations List */}
            <ScrollArea className="flex-1">
              <div className="p-2">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
                      activeConversation?.id === conversation.id
                        ? "bg-blue-50 border border-blue-200"
                        : "hover:bg-gray-50"
                    }`}
                    onClick={() => {
                      setActiveConversation(conversation)
                      markAsRead(conversation.id)
                    }}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={conversation.participantAvatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {conversation.participantName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        {conversation.isOnline && (
                          <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-sm font-medium text-gray-900 truncate">
                            {conversation.participantName}
                          </h4>
                          <div className="flex items-center space-x-1">
                            {conversation.unreadCount > 0 && (
                              <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                                {conversation.unreadCount}
                              </Badge>
                            )}
                            <span className="text-xs text-gray-500">
                              {conversation.lastMessageTime}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center text-xs text-gray-500 mb-1">
                          {conversation.participantRole === "recruiter" ? (
                            <>
                              <Building className="h-3 w-3 mr-1" />
                              <span className="truncate">{conversation.company}</span>
                            </>
                          ) : (
                            <>
                              <Briefcase className="h-3 w-3 mr-1" />
                              <span className="truncate">{conversation.jobTitle}</span>
                            </>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 truncate">
                          {conversation.lastMessage}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {activeConversation ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200 bg-white">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src={activeConversation.participantAvatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {activeConversation.participantName.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        {activeConversation.isOnline && (
                          <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">
                          {activeConversation.participantName}
                        </h3>
                        <div className="flex items-center text-sm text-gray-500">
                          {activeConversation.participantRole === "recruiter" ? (
                            <>
                              <Building className="h-3 w-3 mr-1" />
                              <span>{activeConversation.company}</span>
                              <span className="mx-2">•</span>
                              <span>{activeConversation.jobTitle}</span>
                            </>
                          ) : (
                            <>
                              <Briefcase className="h-3 w-3 mr-1" />
                              <span>{activeConversation.jobTitle}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Info className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {activeConversation.messages.map((message, index) => {
                      const isCurrentUser = message.senderId === 1
                      const showDate = index === 0 || 
                        formatDate(message.timestamp) !== formatDate(activeConversation.messages[index - 1].timestamp)

                      return (
                        <div key={message.id}>
                          {showDate && (
                            <div className="flex justify-center my-4">
                              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                {formatDate(message.timestamp)}
                              </span>
                            </div>
                          )}
                          <div className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex items-end space-x-2 max-w-xs lg:max-w-md ${isCurrentUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                              {!isCurrentUser && (
                                <Avatar className="h-6 w-6">
                                  <AvatarImage src={message.senderAvatar || "/placeholder.svg"} />
                                  <AvatarFallback className="text-xs">
                                    {message.senderName.split(' ').map(n => n[0]).join('')}
                                  </AvatarFallback>
                                </Avatar>
                              )}
                              <div className={`px-4 py-2 rounded-lg ${
                                isCurrentUser 
                                  ? 'bg-blue-600 text-white' 
                                  : 'bg-gray-100 text-gray-900'
                              }`}>
                                <p className="text-sm">{message.content}</p>
                                <p className={`text-xs mt-1 ${
                                  isCurrentUser ? 'text-blue-100' : 'text-gray-500'
                                }`}>
                                  {formatTime(message.timestamp)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200 bg-white">
                  <div className="flex items-end space-x-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <div className="flex-1">
                      <Input
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        className="resize-none"
                      />
                    </div>
                    <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="h-6 w-6 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No conversation selected</h3>
                  <p className="text-gray-600">Choose a conversation from the sidebar to start messaging</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
