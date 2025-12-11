# 🔧 Port Conflict Fixed

## Problem
Ports 5432 (PostgreSQL), 6379 (Redis), or 5672 (RabbitMQ) are already in use on your local machine.

## Solution
Changed external ports to avoid conflicts:

| Service | Old Port | New Port | Access |
|---------|----------|----------|--------|
| PostgreSQL | 5432 | **5433** | localhost:5433 |
| Redis | 6379 | **6380** | localhost:6380 |
| RabbitMQ | 5672 | **5673** | localhost:5673 |
| RabbitMQ UI | 15672 | **15673** | localhost:15673 |
| API | 8000 | 8000 | localhost:8000 |
| Frontend | 3000 | 3000 | localhost:3000 |

**Internal Docker networking unchanged** - containers still communicate on original ports.

## Run This

```bash
# Stop any running containers
docker-compose down

# Copy new config
cp docker-compose-NO-CONFLICTS.yml docker-compose.yml

# Start with new ports
docker-compose up --build -d

# Check everything is running
docker-compose ps
```

## Access Your App

- **Frontend:** http://localhost:3000
- **API:** http://localhost:8000/docs
- **RabbitMQ:** http://localhost:15673 (wellsight/Yfunky24)
- **MinIO:** http://localhost:9001 (minioadmin/minioadmin)

## If You Still Get Errors

Find what's using the ports:

**Windows:**
```powershell
# Check what's using port 6379
netstat -ano | findstr :6379

# Kill the process (replace PID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
# Check what's using port 6379
lsof -i :6379

# Kill the process
kill -9 <PID>
```

## Or Stop Local Services

If you have Redis/PostgreSQL/RabbitMQ running locally:

**Windows:**
```powershell
# Stop Redis service
net stop Redis

# Stop PostgreSQL service
net stop postgresql-x64-15
```

**Mac:**
```bash
brew services stop redis
brew services stop postgresql
brew services stop rabbitmq
```

**Linux:**
```bash
sudo systemctl stop redis
sudo systemctl stop postgresql
sudo systemctl stop rabbitmq-server
```

## Verify It Works

```bash
# All containers should show "Up"
docker-compose ps

# Test API
curl http://localhost:8000/health

# Test frontend connection to API
docker-compose exec frontend curl http://api:8000/health
```
