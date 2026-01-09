# AI Service

Standalone AI service for the Financial Analyst application using Google Gemini API.

## Features

- **Financial Insights Generation** - Analyze spending patterns and generate personalized advice
- **Transaction Categorization** - AI-powered transaction categorization
- **Spending Pattern Analysis** - Deep analysis of user spending habits
- **Savings Suggestions** - Personalized recommendations for saving money

## Usage

```javascript
import aiService from './ai-service/index.js'

// Generate financial insights
const insights = await aiService.generateFinancialInsights({
  monthlyIncome: 120000,
  totalExpense: 95000,
  categoryTotals: {
    Food: 45000,
    Transport: 18000,
    Shopping: 32000
  },
  topCategories: [
    { category: 'Food', amount: 45000 },
    { category: 'Shopping', amount: 32000 }
  ]
})

// Categorize transaction
const category = await aiService.categorizeTransaction('KFC Restaurant')

// Analyze spending patterns
const analysis = await aiService.analyzeSpendingPatterns(transactions, 120000)
```

## Configuration

Requires `GEMINI_API_KEY` environment variable.

## Integration

This service is currently integrated into the main server at:
- `server/src/services/recommendation.js`
- `server/src/services/categorizer.js`

You can use this standalone version or the integrated version in the server.

