import Transaction from '../models/Transaction.js'
import { parseStatement } from '../services/statementParser.js'
import { categorizeTransaction } from '../services/categorizer.js'

export const uploadStatement = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' })
    }

    const transactions = await parseStatement(req.file)
    
    // Categorize and save transactions
    const savedTransactions = []
    for (const txn of transactions) {
      const category = categorizeTransaction(txn.description)
      
      const transaction = await Transaction.create({
        userId: req.user._id,
        date: txn.date,
        description: txn.description,
        amount: txn.amount,
        category,
        merchant: txn.merchant,
        source: txn.source || 'Uploaded Statement'
      })
      
      savedTransactions.push(transaction)
    }

    res.json({
      success: true,
      transactionsCount: savedTransactions.length,
      transactions: savedTransactions
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getTransactions = async (req, res) => {
  try {
    const { month, year, category } = req.query
    const query = { userId: req.user._id }

    if (month && year) {
      const startDate = new Date(year, month - 1, 1)
      const endDate = new Date(year, month, 0, 23, 59, 59)
      query.date = { $gte: startDate, $lte: endDate }
    }

    if (category) {
      query.category = category
    }

    const transactions = await Transaction.find(query)
      .sort({ date: -1 })
      .limit(100)

    res.json({
      success: true,
      transactions
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getMonthlySummary = async (req, res) => {
  try {
    const { month, year } = req.query
    const userId = req.user._id

    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 0, 23, 59, 59)

    const transactions = await Transaction.find({
      userId,
      date: { $gte: startDate, $lte: endDate }
    })

    // Calculate category totals
    const categoryTotals = {}
    let totalExpense = 0

    transactions.forEach(txn => {
      if (txn.amount < 0) {
        totalExpense += Math.abs(txn.amount)
        categoryTotals[txn.category] = (categoryTotals[txn.category] || 0) + Math.abs(txn.amount)
      }
    })

    const categories = Object.entries(categoryTotals).map(([category, total]) => ({
      category,
      total
    })).sort((a, b) => b.total - a.total)

    res.json({
      success: true,
      totalExpense,
      categories,
      trends: [] // TODO: Implement trend calculation
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getCategories = async (req, res) => {
  try {
    const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Healthcare', 'Education', 'Travel', 'Other']
    res.json({ success: true, categories })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

