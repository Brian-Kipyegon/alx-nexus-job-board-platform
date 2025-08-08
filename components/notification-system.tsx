"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Bell, Mail, Smartphone, Check, X, Settings } from 'lucide-react'

interface Notification {
  id: number
  type: 'application_update' | 'new_job_match' | 'interview_scheduled' | 'job_alert'
  title: string
  message: string
  timestamp: string
  read: boolean
  actionUrl?: string
}

interface NotificationSettings {
  email: {
    applicationUpdates: boolean
    jobMatches: boolean
    interviews: boolean
    weeklyDigest: boolean
  }
  push: {
    applicationUpdates: boolean
    jobMatches: boolean
    interviews: boolean
  }
}

export function NotificationSystem() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'application_update',
      title: 'Application Status Updated',
      message: 'Your application for Senior Frontend Developer at TechCorp has been reviewed.',
      timestamp: '2024-01-15T10:30:00Z',
      read: false,
      actionUrl: '/dashboard'
    },
    {
      id: 2,
      type: 'new_job_match',
      title: 'New Job Match',
      message: 'We found 3 new jobs that match your preferences.',
      timestamp: '2024-01-15T09:15:00Z',
      read: false,
      actionUrl: '/jobs'
    },
    {
      id: 3,
      type: 'interview_scheduled',
      title: 'Interview Scheduled',
      message: 'Your interview with StartupXYZ is scheduled for tomorrow at 2:00 PM.',
      timestamp: '2024-01-14T16:45:00Z',
      read: true,
      actionUrl: '/dashboard'
    }
  ])

  const [settings, setSettings] = useState<NotificationSettings>({
    email: {
      applicationUpdates: true,
      jobMatches: true,
      interviews: true,
      weeklyDigest: false
    },
    push: {
      applicationUpdates: true,
      jobMatches: false,
      interviews: true
    }
  })

  const [showSettings, setShowSettings] = useState(false)

  const markAsRead = (notificationId: number) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, read: true }))
    )
  }

  const deleteNotification = (notificationId: number) => {
    setNotifications(prev =>
      prev.filter(notification => notification.id !== notificationId)
    )
  }

  const updateSettings = (category: 'email' | 'push', setting: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'application_update':
        return <Check className="h-4 w-4 text-blue-500" />
      case 'new_job_match':
        return <Bell className="h-4 w-4 text-green-500" />
      case 'interview_scheduled':
        return <Mail className="h-4 w-4 text-purple-500" />
      default:
        return <Bell className="h-4 w-4 text-gray-500" />
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return "1 day ago"
    if (diffDays < 7) return `${diffDays} days ago`
    return date.toLocaleDateString()
  }

  const unreadCount = notifications.filter(n => !n.read).length

  if (showSettings) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <Settings className="h-5 w-5 mr-2" />
              Notification Settings
            </CardTitle>
            <Button variant="ghost" onClick={() => setShowSettings(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          <CardDescription>
            Manage how you receive notifications about job opportunities and application updates
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Email Notifications */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Mail className="h-5 w-5 text-blue-600" />
              <h3 className="text-lg font-medium">Email Notifications</h3>
            </div>
            <div className="space-y-4 pl-7">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email-applications">Application Updates</Label>
                  <p className="text-sm text-gray-600">Get notified when your application status changes</p>
                </div>
                <Switch
                  id="email-applications"
                  checked={settings.email.applicationUpdates}
                  onCheckedChange={(value) => updateSettings('email', 'applicationUpdates', value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email-matches">Job Matches</Label>
                  <p className="text-sm text-gray-600">Receive emails about jobs that match your preferences</p>
                </div>
                <Switch
                  id="email-matches"
                  checked={settings.email.jobMatches}
                  onCheckedChange={(value) => updateSettings('email', 'jobMatches', value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email-interviews">Interview Reminders</Label>
                  <p className="text-sm text-gray-600">Get reminded about upcoming interviews</p>
                </div>
                <Switch
                  id="email-interviews"
                  checked={settings.email.interviews}
                  onCheckedChange={(value) => updateSettings('email', 'interviews', value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email-digest">Weekly Digest</Label>
                  <p className="text-sm text-gray-600">Weekly summary of new opportunities and activity</p>
                </div>
                <Switch
                  id="email-digest"
                  checked={settings.email.weeklyDigest}
                  onCheckedChange={(value) => updateSettings('email', 'weeklyDigest', value)}
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Push Notifications */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Smartphone className="h-5 w-5 text-green-600" />
              <h3 className="text-lg font-medium">Push Notifications</h3>
            </div>
            <div className="space-y-4 pl-7">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="push-applications">Application Updates</Label>
                  <p className="text-sm text-gray-600">Instant notifications for application changes</p>
                </div>
                <Switch
                  id="push-applications"
                  checked={settings.push.applicationUpdates}
                  onCheckedChange={(value) => updateSettings('push', 'applicationUpdates', value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="push-matches">Job Matches</Label>
                  <p className="text-sm text-gray-600">Get notified immediately about new job matches</p>
                </div>
                <Switch
                  id="push-matches"
                  checked={settings.push.jobMatches}
                  onCheckedChange={(value) => updateSettings('push', 'jobMatches', value)}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="push-interviews">Interview Reminders</Label>
                  <p className="text-sm text-gray-600">Push notifications for interview reminders</p>
                </div>
                <Switch
                  id="push-interviews"
                  checked={settings.push.interviews}
                  onCheckedChange={(value) => updateSettings('push', 'interviews', value)}
                />
              </div>
            </div>
          </div>

          <div className="pt-4">
            <Button onClick={() => setShowSettings(false)} className="w-full">
              Save Settings
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center">
            <Bell className="h-5 w-5 mr-2" />
            Notifications
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount}
              </Badge>
            )}
          </CardTitle>
          <div className="flex items-center space-x-2">
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                Mark all read
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => setShowSettings(true)}>
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <CardDescription>
          Stay updated on your job applications and new opportunities
        </CardDescription>
      </CardHeader>
      <CardContent>
        {notifications.length === 0 ? (
          <div className="text-center py-8">
            <Bell className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
            <p className="text-gray-600">You're all caught up! New notifications will appear here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`border rounded-lg p-4 transition-colors ${
                  notification.read ? 'bg-gray-50' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    {getNotificationIcon(notification.type)}
                    <div className="flex-1">
                      <h4 className={`font-medium ${notification.read ? 'text-gray-900' : 'text-blue-900'}`}>
                        {notification.title}
                      </h4>
                      <p className={`text-sm mt-1 ${notification.read ? 'text-gray-600' : 'text-blue-700'}`}>
                        {notification.message}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        {formatTimestamp(notification.timestamp)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {notification.actionUrl && (
                  <div className="mt-3 pl-7">
                    <Button variant="outline" size="sm" asChild>
                      <a href={notification.actionUrl}>View Details</a>
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
