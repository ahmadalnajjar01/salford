# Salford - Learning Management System

A modern mobile learning platform built with React Native and Node.js.

## 🚀 Features

- User authentication (Register/Login)
- Browse trending and popular courses
- Course enrollment and progress tracking
- Video lessons with chapter organization
- Search and filter courses by category
- Subscription plans
- User profile management
- Radial FAB menu with smooth animations

## 🛠️ Tech Stack

**Frontend:** React Native, TypeScript, React Navigation, AsyncStorage  
**Backend:** Node.js, Express, PostgreSQL, JWT, bcrypt

## 📦 Installation

### Backend Setup

```bash
cd backend
npm install

# Create .env file
PORT=5000
MONGODB_URI=mongodb+srv://ahmadalnajjar609_db_user:3BX06B9QEDGZJ7d3@cluster0.igozsoq.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
JWT_SECRET=kjnkjnklnlmlllmlnk

# Start server
node index.js
```

### Mobile Setup

```bash
cd mobile
npm install

npx expo start
```


## 🎨 Color Palette

```typescript
primary: "#087E8B"      // Teal
primaryDark: "#0B3954"  // Dark Blue
text: "#1C1C1C"         // Almost Black
sub: "#6E6E6E"          // Gray
bg: "#F8F1F1"           // Off White
```

## 📱 Usage

1. Register/Login
2. Browse courses on Home screen
3. Enroll in courses
4. Watch lessons and track progress
5. Manage profile and subscriptions

## 🔒 Security

- Password hashing with bcrypt
- JWT token authentication
- Secure AsyncStorage
- SQL injection prevention

## 📄 License

MIT License

---

Made with ❤️ by Salford Team
