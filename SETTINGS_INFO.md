# ⚙️ Settings Page Added

## ✅ What's New

Added complete **Settings page** with 6 tabs:

### 1. **Profile** 👤
- Full name, email, role, company
- User information management

### 2. **Notifications** 🔔
- Critical alerts toggle
- Prediction alerts
- Email notifications
- SMS alerts
- Toggle switches for each

### 3. **Database** 💾
- PostgreSQL connection info
- Database name: `wellsight`
- CSV data source: `/app/data/rdbms-wells.csv`
- Connection status indicators
- Reload data button

### 4. **Security** 🔒
- Change password
- Two-factor authentication setup
- Security settings

### 5. **Appearance** 🎨
- Theme selection (Dark/Light/Auto)
- Accent color picker (Purple, Orange, Green, Blue, Red)
- Sidebar width options

### 6. **API Settings** 🌐
- API Base URL: `http://api:8000`
- WebSocket URL
- API status and health check
- Response time metrics
- Rate limit info (1000/min)

## 🔗 Navigation Updated

Settings link added to sidebar (bottom of nav):
- Dashboard
- Wells
- Predictions
- Alerts
- Analytics
- **Settings** ← NEW

## 🎯 Access

**URL:** http://localhost:3000/settings

**Route:** `/settings`

## 🎨 Features

✅ Tab-based navigation
✅ Toggle switches for notifications
✅ Read-only fields for Docker config
✅ Color picker for themes
✅ Save button with success feedback
✅ Responsive design
✅ Dark mode styled

## 🔧 Configuration Display

Shows your current Docker setup:
- **Database Host:** postgres
- **Redis Host:** redis
- **API URL:** http://api:8000
- **CSV Source:** /app/data/rdbms-wells.csv

All read-only to prevent breaking Docker networking.

## 📝 Customizable Settings

- User profile information
- Notification preferences
- Password changes
- Theme customization
- Accent colors

## 🚀 Try It

```bash
# Access your app
http://localhost:3000

# Click "Settings" in sidebar
# Or go directly to: http://localhost:3000/settings
```

## ✅ Complete Pages Now

1. `/` - Dashboard
2. `/wells` - Wells list
3. `/wells/[id]` - Well detail
4. `/predictions` - Predictions
5. `/alerts` - Alerts
6. `/analytics` - Analytics
7. `/settings` - **Settings** ← NEW

All pages properly routed and linked via sidebar! 🎉
