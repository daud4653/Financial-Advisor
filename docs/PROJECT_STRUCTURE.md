# Project Structure

## Complete Directory Tree

```
financial-analyst/
│
├── client/                          # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── api/                     # API integration
│   │   │   ├── authApi.js
│   │   │   ├── transactionApi.js
│   │   │   └── aiApi.js
│   │   ├── components/
│   │   │   ├── charts/              # Chart components
│   │   │   │   ├── ExpensePie.jsx
│   │   │   │   └── MonthlyTrend.jsx
│   │   │   ├── common/              # Reusable components
│   │   │   │   ├── Loader.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   └── upload/              # Upload components
│   │   │       └── StatementUpload.jsx
│   │   ├── context/                 # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/                   # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   └── useTransactions.js
│   │   ├── pages/                   # Page components
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Upload.jsx
│   │   │   ├── Insights.jsx
│   │   │   └── Login.jsx
│   │   ├── utils/                   # Utility functions
│   │   │   ├── currency.js
│   │   │   └── categoryMap.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/                          # Node.js Backend
│   ├── src/
│   │   ├── config/                  # Configuration
│   │   │   ├── db.js               # MongoDB connection
│   │   │   └── openai.js           # OpenAI setup
│   │   ├── models/                 # MongoDB models
│   │   │   ├── User.js
│   │   │   ├── Transaction.js
│   │   │   └── Insight.js
│   │   ├── controllers/            # Route controllers
│   │   │   ├── authController.js
│   │   │   ├── transactionController.js
│   │   │   └── aiController.js
│   │   ├── routes/                 # API routes
│   │   │   ├── authRoutes.js
│   │   │   ├── transactionRoutes.js
│   │   │   └── aiRoutes.js
│   │   ├── services/               # Business logic
│   │   │   ├── statementParser.js  # PDF/CSV/Excel parsing
│   │   │   ├── categorizer.js      # Expense categorization
│   │   │   └── recommendation.js   # AI recommendations
│   │   ├── middlewares/            # Express middlewares
│   │   │   ├── authMiddleware.js
│   │   │   └── errorHandler.js
│   │   ├── utils/                  # Utility functions
│   │   │   ├── normalizeData.js
│   │   │   └── currency.js
│   │   ├── app.js                  # Express app setup
│   │   └── server.js               # Server entry point
│   ├── uploads/                    # Uploaded files (gitignored)
│   └── package.json
│
├── ai-service/                      # AI service (can be integrated in server)
├── docs/                           # Documentation
│   ├── ARCHITECTURE.md
│   └── PROJECT_STRUCTURE.md
├── .gitignore
├── docker-compose.yml
├── README.md
└── .env.example
```

## Key Features by Directory

### Frontend (client/)
- **API Layer**: Axios-based API clients for backend communication
- **Components**: Reusable UI components (charts, forms, navigation)
- **Pages**: Main application pages (Dashboard, Upload, Insights, Login)
- **Hooks**: Custom React hooks for data fetching and state management
- **Context**: Global state management (Authentication)

### Backend (server/)
- **Models**: MongoDB schemas (User, Transaction, Insight)
- **Controllers**: Business logic for handling requests
- **Routes**: API endpoint definitions
- **Services**: Core functionality (parsing, categorization, AI)
- **Middlewares**: Authentication and error handling

## Next Steps

1. Install dependencies: `npm install` in both `client/` and `server/`
2. Set up environment variables (copy `.env.example` to `.env`)
3. Start MongoDB
4. Run `npm run dev` in both directories
5. Test the application

