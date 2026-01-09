import genAI from '../config/gemini.js'

export const generateFinancialInsights = async (data) => {
  const { monthlyIncome, totalExpense, categoryTotals, topCategories } = data

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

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

    const result = await model.generateContent(prompt)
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

