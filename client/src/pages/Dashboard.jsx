import { useEffect, useState } from 'react'
import { getTransactions } from '../api/transactionApi'
import { getRecommendations } from '../api/aiApi'
import Sidebar from '../components/common/Sidebar'
import IncomeExpenseBar from '../components/charts/IncomeExpenseBar'
import { useAuth } from '../context/AuthContext'
import { VaultIcon, WalletIcon, ReceiptIcon, PieChartIcon, SearchIcon, BellIcon } from '../components/common/Icons'

const Dashboard = () => {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [aiAdvice, setAiAdvice] = useState('')
  const [loadingAdvice, setLoadingAdvice] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const transactionsData = await getTransactions()
      setTransactions(transactionsData.transactions || [])
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleGetAIAdvice = async () => {
    setLoadingAdvice(true)
    try {
      const data = await getRecommendations()
      if (data.recommendations && data.recommendations.length > 0) {
        setAiAdvice(data.recommendations[0])
      }
    } catch (error) {
      console.error('Error fetching AI advice:', error)
      setAiAdvice('Unable to fetch advice at this time. Please try again later.')
    } finally {
      setLoadingAdvice(false)
    }
  }

  // Calculate data from transactions
  const totalExpense = transactions
    .filter(txn => txn.amount < 0)
    .reduce((sum, txn) => sum + Math.abs(txn.amount), 0)

  const totalIncome = transactions
    .filter(txn => txn.amount > 0)
    .reduce((sum, txn) => sum + txn.amount, 0)

  const monthlyIncome = user?.monthlyIncome || totalIncome || 0
  const savings = monthlyIncome - totalExpense
  const netWorth = savings
  const savingsPercentage = monthlyIncome > 0 ? Math.round((savings / monthlyIncome) * 100) : 0
  const budgetUsed = monthlyIncome > 0 ? Math.round((totalExpense / monthlyIncome) * 100) : 0
  const budgetRemaining = monthlyIncome - totalExpense

  // Group transactions by category
  const categoryTotals = transactions
    .filter(txn => txn.amount < 0)
    .reduce((acc, txn) => {
      const category = txn.category || 'Other'
      acc[category] = (acc[category] || 0) + Math.abs(txn.amount)
      return acc
    }, {})

  const categories = Object.entries(categoryTotals).map(([category, total]) => ({
    category,
    total
  })).sort((a, b) => b.total - a.total)

  // Calculate percentage changes (mock data for now)
  const incomeChange = 8
  const expenseChange = -5

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col ml-64">
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">DASHBOARD</h1>
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-64 text-sm"
                />
              </div>
              {/* Notification Bell */}
              <button className="relative p-2 hover:bg-gray-100 rounded-lg transition">
                <BellIcon className="w-6 h-6 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <>
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Net Worth Card */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Net Worth</p>
                      <p className="text-2xl font-bold text-gray-800">Rs {netWorth.toLocaleString()}</p>
                      <p className="text-xs text-gray-500 mt-1">As of {new Date().toLocaleDateString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                      <VaultIcon className="w-6 h-6 text-gray-600" />
                    </div>
                  </div>
                </div>

                {/* Income This Month Card */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Income This Month</p>
                      <p className="text-2xl font-bold text-gray-800">Rs {monthlyIncome.toLocaleString()}</p>
                      <p className="text-xs text-green-600 mt-1">+{incomeChange}% from last month</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <WalletIcon className="w-6 h-6 text-green-600" />
                    </div>
                  </div>
                </div>

                {/* Expenses This Month Card */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Expenses This Month</p>
                      <p className="text-2xl font-bold text-gray-800">Rs {totalExpense.toLocaleString()}</p>
                      <p className="text-xs text-red-600 mt-1">{expenseChange}% from last month</p>
                    </div>
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <ReceiptIcon className="w-6 h-6 text-red-600" />
                    </div>
                  </div>
                </div>

                {/* Budget Status Card */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Budget Status</p>
                      <p className="text-2xl font-bold text-gray-800">{budgetUsed}% Used</p>
                      <p className="text-xs text-gray-500 mt-1">Rs {budgetRemaining.toLocaleString()} remaining</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <PieChartIcon className="w-6 h-6 text-blue-600" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Income vs Expenses Chart - Takes 2 columns */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-800 mb-6">Income vs Expenses</h2>
                    <div className="h-64">
                      <IncomeExpenseBar data={categories} />
                    </div>
                </div>

                {/* Monthly Goal Card */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <h2 className="text-lg font-bold text-gray-800 mb-4">Monthly Goal</h2>
                  <div className="text-center mb-4">
                    <p className="text-3xl font-bold text-gray-800">Rs 1,000</p>
                  </div>
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="#e5e7eb"
                        strokeWidth="12"
                        fill="transparent"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="url(#gradient)"
                        strokeWidth="12"
                        fill="transparent"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - Math.min(savingsPercentage / 100, 1))}`}
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#3b82f6" />
                          <stop offset="100%" stopColor="#8b5cf6" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-gray-800">{Math.min(savingsPercentage, 100)}%</p>
                        <p className="text-xs text-gray-600">Saved</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Financial Advisor Card */}
                <div className="bg-blue-600 rounded-lg p-6 text-white">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-semibold mb-3">Financial Advisor</h2>
                      {loadingAdvice ? (
                        <p className="text-blue-100 text-sm mb-4">Loading advice...</p>
                      ) : aiAdvice ? (
                        <p className="text-blue-100 text-sm mb-4 leading-relaxed">{aiAdvice}</p>
                      ) : (
                        <p className="text-blue-100 text-sm mb-4 leading-relaxed">Get personalized financial advice based on your spending patterns.</p>
                      )}
                      <button
                        onClick={handleGetAIAdvice}
                        disabled={loadingAdvice}
                        className="bg-white text-blue-600 px-5 py-2.5 rounded-lg hover:bg-blue-50 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                      >
                        {loadingAdvice ? 'Loading...' : 'Get Advice'}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Monthly Budget Overview */}
                <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-800">Monthly Budget Overview</h2>
                    <div className="flex items-center space-x-2">
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </button>
                      <button className="p-1 hover:bg-gray-100 rounded">
                        <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {categories.slice(0, 4).map((cat, idx) => {
                      const percentage = monthlyIncome > 0 ? Math.round((cat.total / monthlyIncome) * 100) : 0
                      const budget = Math.round(monthlyIncome * 0.2) // 20% per category as example
                      return (
                        <div key={idx}>
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-gray-800">{cat.category}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <span className="text-sm text-gray-600">Rs {cat.total.toLocaleString()} / Rs {budget.toLocaleString()}</span>
                              <span className="text-sm font-medium text-gray-800">{percentage}%</span>
                            </div>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                percentage > 90 ? 'bg-red-500' : percentage > 70 ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(percentage, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      )
                    })}
                    {categories.length > 0 && categories[0].total > monthlyIncome * 0.3 && (
                      <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-700">
                          You're close to exceeding your {categories[0].category} budget this month. Consider reviewing your spending.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
