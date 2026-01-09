# Setup Instructions

## Environment Variables

Create a `.env` file in the `server/` directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb+srv://daud4653_db_user:8TGEV7bX2Vwdm8hM@cluster0.ultxrbv.mongodb.net/financial-analyst?retryWrites=true&w=majority

# JWT Secret (change this to a secure random string in production)
JWT_SECRET=your_jwt_secret_key_change_this_in_production

# Gemini API
GEMINI_API_KEY=AIzaSyCnSlJDOWtQwNdp5zbNdTyTKpj-qRk_0Ww

# Client URL
CLIENT_URL=http://localhost:3000
```

## Installation Steps

### 1. Install Backend Dependencies

```bash
cd server
npm install
```

### 2. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 3. Set Up Environment Variables

**Option 1 - Using PowerShell Script (Recommended):**
```powershell
cd server
.\create-env.ps1
```

**Option 2 - Manual Creation:**
Create `server/.env` file manually with the credentials provided above, or copy from `server/env-setup.txt`.

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## MongoDB Connection

The MongoDB connection string is already configured:
- Database: `financial-analyst`
- Cluster: `cluster0.ultxrbv.mongodb.net`

## API Configuration

- **AI Service**: Google Gemini API (gemini-pro model)
- **Authentication**: JWT-based
- **File Upload**: Supports PDF, CSV, and Excel formats

## Troubleshooting

1. **MongoDB Connection Error**: Ensure your IP is whitelisted in MongoDB Atlas
2. **Gemini API Error**: Verify your API key is correct and has proper permissions
3. **Port Already in Use**: Change PORT in `.env` file

