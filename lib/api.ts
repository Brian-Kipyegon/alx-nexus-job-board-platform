const API_BASE_URL = "https://mysite-z2xs.onrender.com/api"

export interface ApiResponse<T> {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export interface Job {
  id: number
  title: string
  company_name: string
  location: string
  salary: string
  job_type: "FT" | "PT" | "CT" | "IN" | "FR"
  category: string
  description: string
  industry: string
  posted_at: string
  expires_at: string | null
  view_count: number
  status: "OPEN" | "CLOSED"
  posted_by: string
}

export interface JobApplication {
  id: number
  applicant: string
  status: "PENDING" | "REVIEWED" | "INTERVIEW" | "REJECTED" | "HIRED"
  resume: string
  cover_letter: string
  applied_at: string
  job: number
}

export interface JobCategory {
  id: number
  category_name: string
}

export interface SavedJob {
  id: number
  job: number
  job_title: string
  saved_at: string
}

export interface Profile {
  id: number
  first_name: string
  last_name: string
  country: string
  phone_number: string
  job_title: string
  gender: "M" | "F" | ""
  profile_picture: string | null
  bio: string
  resume: string | null
  linkedin: string
  skills: string
  portfolio: string
  profile_completed: boolean
  user: number
}

export interface LoginData {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  first_name: string
  last_name: string
  password: string
  confirm_password: string
}

class ApiClient {
  private getAuthHeaders() {
    const token = localStorage.getItem("authToken")
    return {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Basic ${token}` })
    }
  }

  async login(data: LoginData) {
    const response = await fetch(`${API_BASE_URL}/users/login/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
    return response
  }

  async register(data: RegisterData) {
    const response = await fetch(`${API_BASE_URL}/users/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })
    return response
  }

  async logout() {
    const response = await fetch(`${API_BASE_URL}/users/logout/`, {
      method: "POST",
      headers: this.getAuthHeaders()
    })
    return response
  }

  async getJobs(params?: {
    search?: string
    ordering?: string
    page?: number
    size?: number
  }): Promise<ApiResponse<Job>> {
    const searchParams = new URLSearchParams()
    if (params?.search) searchParams.append("search", params.search)
    if (params?.ordering) searchParams.append("ordering", params.ordering)
    if (params?.page) searchParams.append("page", params.page.toString())
    if (params?.size) searchParams.append("size", params.size.toString())

    const response = await fetch(`${API_BASE_URL}/jobs/?${searchParams}`)
    return response.json()
  }

  async getJob(id: number): Promise<Job> {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}/`)
    return response.json()
  }

  async createJob(data: Partial<Job>) {
    const response = await fetch(`${API_BASE_URL}/jobs/create/`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    })
    return response
  }

  async updateJob(id: number, data: Partial<Job>) {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}/update/`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    })
    return response
  }

  async deleteJob(id: number) {
    const response = await fetch(`${API_BASE_URL}/jobs/${id}/delete/`, {
      method: "DELETE",
      headers: this.getAuthHeaders()
    })
    return response
  }

  async applyToJob(jobId: number, data: { cover_letter: string }) {
    const response = await fetch(`${API_BASE_URL}/jobs/${jobId}/apply/`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ job: jobId, ...data })
    })
    return response
  }

  async getApplications(): Promise<ApiResponse<JobApplication>> {
    const response = await fetch(`${API_BASE_URL}/applications/recruiter/`, {
      headers: this.getAuthHeaders()
    })
    return response.json()
  }

  async updateApplication(id: number, data: Partial<JobApplication>) {
    const response = await fetch(`${API_BASE_URL}/applications/${id}/update/`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    })
    return response
  }

  async deleteApplication(id: number) {
    const response = await fetch(`${API_BASE_URL}/applications/${id}/delete/`, {
      method: "DELETE",
      headers: this.getAuthHeaders()
    })
    return response
  }

  async getCategories(): Promise<ApiResponse<JobCategory>> {
    const response = await fetch(`${API_BASE_URL}/categories/`)
    return response.json()
  }

  async createCategory(data: { category_name: string }) {
    const response = await fetch(`${API_BASE_URL}/categories/create/`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    })
    return response
  }

  async updateCategory(id: number, data: { category_name: string }) {
    const response = await fetch(`${API_BASE_URL}/categories/${id}/update/`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    })
    return response
  }

  async deleteCategory(id: number) {
    const response = await fetch(`${API_BASE_URL}/categories/${id}/delete/`, {
      method: "DELETE",
      headers: this.getAuthHeaders()
    })
    return response
  }

  async getSavedJobs(): Promise<ApiResponse<SavedJob>> {
    const response = await fetch(`${API_BASE_URL}/saved-jobs/`, {
      headers: this.getAuthHeaders()
    })
    return response.json()
  }

  async saveJob(jobId: number) {
    const response = await fetch(`${API_BASE_URL}/saved-jobs/create/`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: JSON.stringify({ job: jobId })
    })
    return response
  }

  async unsaveJob(id: number) {
    const response = await fetch(`${API_BASE_URL}/saved-jobs/${id}/delete/`, {
      method: "DELETE",
      headers: this.getAuthHeaders()
    })
    return response
  }

  async getProfile(): Promise<Profile> {
    const response = await fetch(`${API_BASE_URL}/users/profile/update/`, {
      headers: this.getAuthHeaders()
    })
    return response.json()
  }

  async updateProfile(data: Partial<Profile>) {
    const response = await fetch(`${API_BASE_URL}/users/profile/update/`, {
      method: "PUT",
      headers: this.getAuthHeaders(),
      body: JSON.stringify(data)
    })
    return response
  }

  async getProfileStatus() {
    const response = await fetch(`${API_BASE_URL}/users/profile/status/`, {
      headers: this.getAuthHeaders()
    })
    return response
  }

  async getResume() {
    const response = await fetch(`${API_BASE_URL}/users/profile/resume/`, {
      headers: this.getAuthHeaders()
    })
    return response
  }

  async requestRole() {
    const response = await fetch(`${API_BASE_URL}/users/request-role/`, {
      method: "POST",
      headers: this.getAuthHeaders()
    })
    return response
  }
}

export const apiClient = new ApiClient()
