Write-Host "========================================" -ForegroundColor Cyan
Write-Host "   WhisperNet Backend Startup Script" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Starting the blockchain server..." -ForegroundColor Green
Write-Host ""

# Start the development server
npm run dev

Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Yellow
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
