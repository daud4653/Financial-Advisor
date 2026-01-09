# Architecture Documentation

## System Overview

The AI-Powered Personal Financial Analyst is built using the MERN stack with AI integration for financial insights.

## Technology Stack

- **Frontend**: React 18, Vite, Recharts
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **AI**: OpenAI GPT-3.5-turbo
- **File Parsing**: pdf-parse, csv-parser, xlsx

## Architecture Layers

1. **Presentation Layer** (React Frontend)
   - Components for UI
   - API integration
   - State management

2. **API Layer** (Express Backend)
   - RESTful endpoints
   - Authentication middleware
   - Error handling

3. **Business Logic Layer**
   - Statement parsing
   - Transaction categorization
   - AI recommendation generation

4. **Data Layer** (MongoDB)
   - User data
   - Transactions
   - Insights

## Data Flow

1. User uploads statement → Backend parses → Categorizes → Stores in DB
2. User requests insights → Backend aggregates data → AI generates advice → Returns to frontend
3. Frontend displays charts and recommendations

## Security

- JWT-based authentication
- Password hashing with bcrypt
- File upload validation
- Environment variable configuration

