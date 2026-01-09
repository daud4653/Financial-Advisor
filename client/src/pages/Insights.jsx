import { useEffect, useState } from 'react'
import { getRecommendations } from '../api/aiApi'
import { getTransactions } from '../api/transactionApi'
import Sidebar from '../components/common/Sidebar'
import { useAuth } from '../context/AuthContext'
import { SearchIcon } from '../components/common/Icons'

const Insights = () => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [aiAdvice, setAiAdvice] = useState('')
  const [loadingAdvice, setLoadingAdvice] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    fetchInsights()
  }, [])

  const fetchInsights = async () => {
    try {
      const transactionsData = await getTransactions()
      setTransactions(transactionsData.transactions || [])
    } catch (error) {
      console.error('Error fetching insights:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleGetAIAdvice = async () => {
    setLoadingAdvice(true)
    try {
      const data = await getRecommendations()
      if (data.recommendations && data.recommendations.length > 0) {
        setAiAdvice(data.recommendations.join('. '))
      } else {
        setAiAdvice('No specific recommendations at this time. Keep tracking your expenses!')
      }
    } catch (error) {
      console.error('Error fetching AI advice:', error)
      setAiAdvice('Unable to fetch advice at this time. Please try again later.')
    } finally {
      setLoadingAdvice(false)
    }
  }

  // Calculate insights from transactions
  const totalExpense = transactions
    .filter(txn => txn.amount < 0)
    .reduce((sum, txn) => sum + Math.abs(txn.amount), 0)

  const categoryTotals = transactions
    .filter(txn => txn.amount < 0)
    .reduce((acc, txn) => {
      const category = txn.category || 'Other'
      acc[category] = (acc[category] || 0) + Math.abs(txn.amount)
      return acc
    }, {})

  const topCategories = Object.entries(categoryTotals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-64">
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">AI INSIGHTS</h1>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-64 text-sm"
                />
              </div>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* AI Advice Card with Button */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-800">Get AI Financial Advice</h2>
                  <button
                    onClick={handleGetAIAdvice}
                    disabled={loadingAdvice}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {loadingAdvice ? (
                      <>
                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Loading...</span>
                      </>
                    ) : (
                      <span>Get Advice</span>
                    )}
                  </button>
                </div>
                {aiAdvice && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-gray-700">{aiAdvice}</p>
                  </div>
                )}
                {!aiAdvice && !loadingAdvice && (
                  <p className="text-gray-500 text-sm">Click "Get Advice" to receive personalized financial recommendations based on your spending patterns.</p>
                )}
              </div>

              {/* Total Expenses Card */}
              <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-600 border border-gray-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-gray-700 mb-2">Total Expenses</h2>
                    <p className="text-4xl font-bold text-gray-800">
                      Rs {totalExpense.toLocaleString()}
                    </p>
                    <p className="text-sm text-gray-500 mt-2">{transactions.length} transactions analyzed</p>
                  </div>
                  <div className="bg-blue-100 rounded-full p-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Top Categories */}
              {topCategories.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Top Spending Categories</h2>
                  <div className="space-y-3">
                    {topCategories.map((cat, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                        <div className="flex items-center">
                          <span className="text-blue-600 font-bold mr-3">{idx + 1}</span>
                          <span className="font-medium text-gray-800">{cat.category}</span>
                        </div>
                        <span className="font-bold text-blue-600">Rs {cat.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {transactions.length === 0 && (
                <div className="bg-white rounded-lg shadow-sm p-12 text-center border border-gray-200">
                  <p className="text-gray-500 text-lg">
                    No insights available yet. Upload a statement to get started!
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Insights
