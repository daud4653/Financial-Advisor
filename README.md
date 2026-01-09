# AI-Powered Personal Financial Analyst 💰🧠

A comprehensive MERN stack application that helps users analyze their financial transactions, categorize expenses, and receive AI-powered financial advice.

## Features

- 📄 **Upload Bank Statements** - Support for PDF, CSV, and Excel formats
- 🏷️ **Auto-Categorization** - Intelligent expense categorization using rule-based and AI methods
- 📊 **Visual Analytics** - Interactive charts and trends for spending analysis
- 🤖 **AI Financial Advisor** - Personalized financial advice and spending recommendations
- 💡 **Smart Insights** - Overspending alerts and cheaper alternatives
- 🇵🇰 **PKR Support** - Optimized for Pakistani Rupee (PKR) currency

## Project Structure

```
ai-financial-analyst/
├── client/                 # React Frontend
├── server/                 # Node + Express Backend
├── ai-service/             # AI logic
├── docs/                   # Documentation
└── README.md
```

## Tech Stack

- **Frontend**: React, Axios, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **AI**: Google Gemini API (gemini-pro)
- **File Parsing**: pdf-parse, csv-parser, xlsx

## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (MongoDB Atlas account)
- Google Gemini API Key

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```
3. Set up environment variables (see `.env.example`)
4. Start the development servers

## Environment Variables

Create a `.env` file in the `server/` directory. See `docs/SETUP.md` for detailed setup instructions.

Required variables:
- `MONGODB_URI` - MongoDB connection string
- `GEMINI_API_KEY` - Google Gemini API key
- `JWT_SECRET` - Secret key for JWT tokens
- `PORT` - Server port (default: 5000)

## License

MIT

