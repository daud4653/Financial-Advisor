import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const transactionApi = axios.create({
  baseURL: `${API_URL}/transactions`,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to requests
transactionApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const uploadStatement = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await transactionApi.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
  return response.data
}

export const getTransactions = async (filters = {}) => {
  const response = await transactionApi.get('/', { params: filters })
  return response.data
}

export const getMonthlySummary = async (month, year) => {
  const response = await transactionApi.get('/summary', { params: { month, year } })
  return response.data
}

export const getCategories = async () => {
  const response = await transactionApi.get('/categories')
  return response.data
}

export default transactionApi

