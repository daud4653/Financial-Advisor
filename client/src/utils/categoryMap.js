// Category mapping for expense categorization
export const CATEGORIES = {
  FOOD: 'Food',
  TRANSPORT: 'Transport',
  SHOPPING: 'Shopping',
  BILLS: 'Bills',
  ENTERTAINMENT: 'Entertainment',
  HEALTHCARE: 'Healthcare',
  EDUCATION: 'Education',
  TRAVEL: 'Travel',
  OTHER: 'Other'
}

// Rule-based category mapping
export const categoryRules = {
  food: ['KFC', 'McDonald', 'Foodpanda', 'Cheetay', 'Pizza', 'Restaurant', 'Cafe'],
  transport: ['Careem', 'Uber', 'Bykea', 'Fuel', 'Petrol', 'Diesel'],
  shopping: ['Amazon', 'Daraz', 'Shopping', 'Store', 'Market'],
  bills: ['Electricity', 'Water', 'Gas', 'Internet', 'Mobile', 'PTCL'],
  entertainment: ['Netflix', 'Spotify', 'Cinema', 'Movie'],
  healthcare: ['Pharmacy', 'Hospital', 'Doctor', 'Medicine'],
  education: ['School', 'University', 'Course', 'Book'],
  travel: ['Hotel', 'Flight', 'Travel', 'Tour']
}

export const categorizeTransaction = (description) => {
  const desc = description.toLowerCase()
  
  for (const [category, keywords] of Object.entries(categoryRules)) {
    if (keywords.some(keyword => desc.includes(keyword.toLowerCase()))) {
      return CATEGORIES[category.toUpperCase()] || CATEGORIES.OTHER
    }
  }
  
  return CATEGORIES.OTHER
}

