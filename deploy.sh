#!/bin/bash

echo "🚀 Deploying AroosPro to Vercel..."

# Check if vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

# Build the project locally to check for errors
echo "🔨 Building project locally..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Local build successful!"
    
    # Deploy to Vercel
    echo "🌐 Deploying to Vercel..."
    vercel --prod
    
    echo "🎉 Deployment complete!"
    echo ""
    echo "📝 Don't forget to:"
    echo "1. Add environment variables in Vercel dashboard"
    echo "2. Update Supabase CORS settings with your Vercel domain"
    echo "3. Test the QR code generation and check-in process"
else
    echo "❌ Build failed. Please fix errors before deploying."
    exit 1
fi