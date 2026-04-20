#!/bin/bash

echo "🚀 PMO Workday Forecast Dashboard - Quick Start"
echo "=============================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo "1. Update .env.local with your Workday API credentials:"
echo "   - WORKDAY_API_URL"
echo "   - WORKDAY_CLIENT_ID"
echo "   - WORKDAY_CLIENT_SECRET"
echo ""
echo "2. Run the development server:"
echo "   npm run dev"
echo ""
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "4. For deployment to Vercel, see DEPLOYMENT.md"
echo ""
