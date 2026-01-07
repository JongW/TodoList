# ============================
# TodoList - Daily Dev Script
# ============================

$ErrorActionPreference = "Stop"

# ---- CONFIG ----
$BackendPath  = "TodoListBE"
$FrontendPath = "TodoListFE"
$ComposeFile  = "docker-compose.dev.yml"
$DockerName = "todolist-dev"

$BackendPort  = 5000
$FrontendPort = 3000

$ConnectionString = "Server=localhost,1433;Database=TodoListDb;User Id=sa;Password=securepassword1234!!!;TrustServerCertificate=True"

# ---- START SQL ----
Write-Host "Starting SQL Server (Docker)..." -ForegroundColor Cyan
docker compose -p $DockerName -f $ComposeFile up -d

# ---- WAIT FOR SQL ----
Write-Host "Waiting for SQL Server to be ready..." -ForegroundColor Cyan
Start-Sleep -Seconds 10

# ---- BACKEND ----
Write-Host "Starting Backend (dotnet watch)..." -ForegroundColor Green

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd $BackendPath; `$env:ConnectionStrings__Default='$ConnectionString'; dotnet watch run"
)

# ---- FRONTEND ----
Write-Host "Starting Frontend (Vite dev server)..." -ForegroundColor Green

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "cd $FrontendPath; npm run dev"
)

# ---- INFO ----
Write-Host ""
Write-Host "Dev environment started!" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:$FrontendPort"
Write-Host "Backend:  http://localhost:$BackendPort"
Write-Host ""
