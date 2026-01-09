import { useState, useEffect } from 'react'
import { getTransactions } from '../api/transactionApi'

export const useTransactions = (filters = {}) => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchTransactions()
  }, [JSON.stringify(filters)])

  const fetchTransactions = async () => {
    try {
      setLoading(true)
      const data = await getTransactions(filters)
      setTransactions(data.transactions || [])
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return { transactions, loading, error, refetch: fetchTransactions }
}

