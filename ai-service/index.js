/**
 * AI Service - Standalone AI functionality for Financial Analyst
 * This service can be used independently or integrated with the main server
 */

import { GoogleGenerativeAI } from '@google/generative-ai'
import dotenv from 'dotenv'

dotenv.config()

class AIService {
  constructor() {
    this.genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' })
  }

  /**
   * Generate financial insights and recommendations
   * @param {Object} data - Financial data
   * @param {number} data.monthlyIncome - User's monthly income in PKR
   * @param {number} data.totalExpense - Total monthly expenses in PKR
   * @param {Object} data.categoryTotals - Category-wise expense breakdown
   * @param {Array} data.topCategories - Top spending categories
   * @returns {Promise<Object>} AI-generated insights
   */
  async generateFinancialInsights(data) {
    const { monthlyIncome, totalExpense, categoryTotals, topCategories } = data

    try {
      const prompt = `You are a personal financial advisor in Pakistan.

User monthly income: ${monthlyIncome} PKR
Total monthly expense: ${totalExpense} PKR

Category breakdown:
${Object.entries(categoryTotals).map(([cat, amt]) => `- ${cat}: ${amt} PKR`).join('\n')}

Tasks:
1. Identify overspending categories (if any expense category is >30% of income, flag it)
2. Suggest 3-5 cheaper alternatives specific to Pakistani context
3. Give 3 actionable financial tips
4. Warn about any long-term risks

Return a JSON object with this structure:
{
  "overspendingAreas": ["category1", "category2"],
  "advice": "Your personalized financial advice here",
  "recommendations": ["recommendation1", "recommendation2", "recommendation3"]
}

Return JSON only, no additional text.`

      const result = await this.model.generateContent(prompt)
      const response = await result.response
      const content = response.text().trim()
      
      // Try to parse JSON from response
      let parsedResult
      try {
        // Remove markdown code blocks if present
        const jsonMatch = content.match(/\{[\s\S]*\}/)
        parsedResult = JSON.parse(jsonMatch ? jsonMatch[0] : content)
      } catch (parseError) {
        // Fallback if JSON parsing fails
        parsedResult = {
          overspendingAreas: [],
          advice: content,
          recommendations: []
        }
      }

      return parsedResult
    } catch (error) {
      console.error('AI recommendation error:', error)
      
      // Fallback recommendations
      return {
        overspendingAreas: Object.entries(categoryTotals)
          .filter(([_, amt]) => amt > monthlyIncome * 0.3)
          .map(([cat, _]) => cat),
        advice: 'Review your spending patterns and try to save at least 20% of your income.',
        recommendations: [
          'Track your expenses daily',
          'Set a monthly budget for each category',
          'Cook at home more often to save on food expenses'
        ]
      }
    }
  }

  /**
   * Categorize a transaction using AI
   * @param {string} description - Transaction description
   * @returns {Promise<string>} Category name
   */
  async categorizeTransaction(description) {
    try {
      const prompt = `Categorize this transaction description into one of these categories: Food, Transport, Shopping, Bills, Entertainment, Healthcare, Education, Travel, Other. 
    
Description: "${description}"
    
Return only the category name.`

      const result = await this.model.generateContent(prompt)
      const response = await result.response
      const category = response.text().trim()
      
      return category || 'Other'
    } catch (error) {
      console.error('AI categorization error:', error)
      return 'Other'
    }
  }

  /**
   * Analyze spending patterns and provide insights
   * @param {Array} transactions - Array of transaction objects
   * @param {number} monthlyIncome - User's monthly income
   * @returns {Promise<Object>} Analysis results
   */
  async analyzeSpendingPatterns(transactions, monthlyIncome) {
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

    return await this.generateFinancialInsights({
      monthlyIncome,
      totalExpense,
      categoryTotals,
      topCategories
    })
  }

  /**
   * Get personalized savings suggestions
   * @param {Object} financialData - User's financial data
   * @returns {Promise<Array>} Array of savings suggestions
   */
  async getSavingsSuggestions(financialData) {
    const insights = await this.generateFinancialInsights(financialData)
    return insights.recommendations || []
  }
}

// Export singleton instance
export default new AIService()

