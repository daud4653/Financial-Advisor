// Rule-based categorization
const categoryRules = {
  Food: ['KFC', 'McDonald', 'Foodpanda', 'Cheetay', 'Pizza', 'Restaurant', 'Cafe', 'Food', 'Restaurant'],
  Transport: ['Careem', 'Uber', 'Bykea', 'Fuel', 'Petrol', 'Diesel', 'Taxi', 'Transport'],
  Shopping: ['Amazon', 'Daraz', 'Shopping', 'Store', 'Market', 'Mall'],
  Bills: ['Electricity', 'Water', 'Gas', 'Internet', 'Mobile', 'PTCL', 'Bill'],
  Entertainment: ['Netflix', 'Spotify', 'Cinema', 'Movie', 'Entertainment'],
  Healthcare: ['Pharmacy', 'Hospital', 'Doctor', 'Medicine', 'Health'],
  Education: ['School', 'University', 'Course', 'Book', 'Education'],
  Travel: ['Hotel', 'Flight', 'Travel', 'Tour', 'Airline']
}

export const categorizeTransaction = (description) => {
  if (!description) return 'Other'
  
  const desc = description.toLowerCase()
  
  for (const [category, keywords] of Object.entries(categoryRules)) {
    if (keywords.some(keyword => desc.includes(keyword.toLowerCase()))) {
      return category
    }
  }
  
  return 'Other'
}

// AI-based categorization (fallback for unclear transactions)
export const categorizeWithAI = async (description, genAI) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })
    
    const prompt = `Categorize this transaction description into one of these categories: Food, Transport, Shopping, Bills, Entertainment, Healthcare, Education, Travel, Other. 
    
Description: "${description}"
    
Return only the category name.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const category = response.text().trim()
    
    return category || 'Other'
  } catch (error) {
    console.error('AI categorization error:', error)
    return 'Other'
  }
}

