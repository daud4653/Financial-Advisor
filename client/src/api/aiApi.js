import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const aiApi = axios.create({
  baseURL: `${API_URL}/ai`,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests
aiApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const getInsights = async (month, year) => {
  const response = await aiApi.get('/insights', { params: { month, year } })
  return response.data
}

export const getRecommendations = async () => {
  const response = await aiApi.get('/recommendations')
  return response.data
}

export const analyzeSpending = async (transactionData) => {
  const response = await aiApi.post('/analyze', transactionData)
  return response.data
}

export default aiApi

