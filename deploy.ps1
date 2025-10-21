Write-Host "🚀 Deploying AroosPro to Vercel..." -ForegroundColor Green

# Check if vercel CLI is installed
try {
    vercel --version | Out-Null
    Write-Host "✅ Vercel CLI found!" -ForegroundColor Green
} catch {
    Write-Host "❌ Vercel CLI not found. Installing..." -ForegroundColor Red
    npm install -g vercel
}

# Build the project locally to check for errors
Write-Host "🔨 Building project locally..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Local build successful!" -ForegroundColor Green
    
    # Deploy to Vercel
    Write-Host "🌐 Deploying to Vercel..." -ForegroundColor Yellow
    vercel --prod
    
    Write-Host "🎉 Deployment complete!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📝 Don't forget to:" -ForegroundColor Cyan
    Write-Host "1. Add environment variables in Vercel dashboard" -ForegroundColor White
    Write-Host "2. Update Supabase CORS settings with your Vercel domain" -ForegroundColor White
    Write-Host "3. Test the QR code generation and check-in process" -ForegroundColor White
} else {
    Write-Host "❌ Build failed. Please fix errors before deploying." -ForegroundColor Red
    exit 1
}