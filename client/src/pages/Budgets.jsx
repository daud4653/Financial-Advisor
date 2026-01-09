import { useState, useEffect } from 'react'
import { getTransactions } from '../api/transactionApi'
import Sidebar from '../components/common/Sidebar'
import { SearchIcon } from '../components/common/Icons'
import { useAuth } from '../context/AuthContext'

const Budgets = () => {
  const [budgets, setBudgets] = useState([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    fetchBudgets()
  }, [])

  const fetchBudgets = async () => {
    setLoading(true)
    try {
      const transactionsData = await getTransactions()
      const transactions = transactionsData.transactions || []
      
      // Group transactions by category and calculate totals
      const categoryTotals = transactions
        .filter(txn => txn.amount < 0) // Only expenses
        .reduce((acc, txn) => {
          const category = txn.category || 'Other'
          acc[category] = (acc[category] || 0) + Math.abs(txn.amount)
          return acc
        }, {})

      // Create budgets from actual spending data
      const monthlyIncome = user?.monthlyIncome || 50000
      const budgetData = Object.entries(categoryTotals).map(([category, spent]) => ({
        category,
        spent,
        budget: Math.round(monthlyIncome * 0.25) // 25% of income per category as default budget
      })).sort((a, b) => b.spent - a.spent)

      setBudgets(budgetData)
    } catch (error) {
      console.error('Error fetching budgets:', error)
    } finally {
      setLoading(false)
    }
  }

  const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0)
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0)
  const overallPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col ml-64">
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">BUDGETS</h1>
            <div className="relative">
              <input
                type="text"
                placeholder="Search"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none w-64 text-sm"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 p-8">
          {loading ? (
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Overall Budget Summary */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Overall Budget Status</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Budget</p>
                    <p className="text-2xl font-bold text-gray-800">Rs {totalBudget.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                    <p className="text-2xl font-bold text-gray-800">Rs {totalSpent.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Remaining</p>
                    <p className="text-2xl font-bold text-gray-800">Rs {(totalBudget - totalSpent).toLocaleString()}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      overallPercentage > 90 ? 'bg-red-500' : overallPercentage > 70 ? 'bg-orange-500' : 'bg-green-500'
                    }`}
                    style={{ width: `${Math.min(overallPercentage, 100)}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600 mt-2">{overallPercentage.toFixed(1)}% of total budget used</p>
              </div>

              {/* Category Budgets */}
              <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
                <h2 className="text-xl font-bold text-gray-800 mb-6">Budget by Category</h2>
                {budgets.length > 0 ? (
                  <div className="space-y-4">
                    {budgets.map((budget, idx) => {
                      const percentage = (budget.spent / budget.budget) * 100
                      return (
                        <div key={idx} className="p-4 border border-gray-200 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-800">{budget.category}</span>
                            <span className="text-sm text-gray-600">
                              Rs {budget.spent.toLocaleString()} / Rs {budget.budget.toLocaleString()}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div
                              className={`h-2 rounded-full ${
                                percentage > 90 ? 'bg-red-500' : percentage > 70 ? 'bg-orange-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${Math.min(percentage, 100)}%` }}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-500">{percentage.toFixed(0)}% used</p>
                            {percentage > 90 && (
                              <span className="text-xs text-red-600 font-medium">Over budget!</span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No budget data available. Upload transactions to see your budget status.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Budgets
