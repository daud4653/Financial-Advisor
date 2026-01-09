import Insight from '../models/Insight.js'
import Transaction from '../models/Transaction.js'
import User from '../models/User.js'
import { generateFinancialInsights } from '../services/recommendation.js'

export const getInsights = async (req, res) => {
  try {
    const { month, year } = req.query
    const userId = req.user._id

    // Check if insight already exists
    let insight = await Insight.findOne({ userId, month: parseInt(month), year: parseInt(year) })

    if (!insight) {
      // Generate new insight
      const user = await User.findById(userId)
      
      const startDate = new Date(year, month - 1, 1)
      const endDate = new Date(year, month, 0, 23, 59, 59)

      const transactions = await Transaction.find({
        userId,
        date: { $gte: startDate, $lte: endDate }
      })

      // Calculate summary
      const categoryTotals = {}
      let totalExpense = 0

      transactions.forEach(txn => {
        if (txn.amount < 0) {
          totalExpense += Math.abs(txn.amount)
          categoryTotals[txn.category] = (categoryTotals[txn.category] || 0) + Math.abs(txn.amount)
        }
      })

      const topCategories = Object.entries(categoryTotals)
        .map(([category, amount]) => ({ category, amount }))
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5)

      // Generate AI insights
      const aiResponse = await generateFinancialInsights({
        monthlyIncome: user.monthlyIncome,
        totalExpense,
        categoryTotals,
        topCategories
      })

      // Create insight
      insight = await Insight.create({
        userId,
        month: parseInt(month),
        year: parseInt(year),
        totalExpense,
        topCategories,
        overspendingAreas: aiResponse.overspendingAreas || [],
        aiAdvice: aiResponse.advice || '',
        recommendations: aiResponse.recommendations || []
      })
    }

    res.json({
      success: true,
      ...insight.toObject()
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getRecommendations = async (req, res) => {
  try {
    const userId = req.user._id
    const user = await User.findById(userId)

    const currentDate = new Date()
    const month = currentDate.getMonth() + 1
    const year = currentDate.getFullYear()

    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 0, 23, 59, 59)

    const transactions = await Transaction.find({
      userId,
      date: { $gte: startDate, $lte: endDate }
    })

    const categoryTotals = {}
    let totalExpense = 0

    transactions.forEach(txn => {
      if (txn.amount < 0) {
        totalExpense += Math.abs(txn.amount)
        categoryTotals[txn.category] = (categoryTotals[txn.category] || 0) + Math.abs(txn.amount)
      }
    })

    const aiResponse = await generateFinancialInsights({
      monthlyIncome: user.monthlyIncome,
      totalExpense,
      categoryTotals
    })

    res.json({
      success: true,
      recommendations: aiResponse.recommendations || []
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

