# PowerShell script to create .env file
# Run this script from the server directory: .\create-env.ps1

$envContent = @"
PORT=5000
NODE_ENV=development

MONGODB_URI=mongodb+srv://daud4653_db_user:8TGEV7bX2Vwdm8hM@cluster0.ultxrbv.mongodb.net/financial-analyst?retryWrites=true&w=majority

JWT_SECRET=your_jwt_secret_key_change_this_in_production

GEMINI_API_KEY=AIzaSyCnSlJDOWtQwNdp5zbNdTyTKpj-qRk_0Ww

CLIENT_URL=http://localhost:3000
"@

$envContent | Out-File -FilePath ".env" -Encoding utf8
Write-Host "✅ .env file created successfully!" -ForegroundColor Green

