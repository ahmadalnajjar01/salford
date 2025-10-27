const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const courseRoutes = require('./routes/courses');
const profileRoutes = require('./routes/profileRoutes');
const bookmarkRoutes = require('./routes/bookmarks');


const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

app.use(cors({
  origin: ['http://localhost:3000', 'http://192.168.1.104:8081'], // أضف كل الـ origins الي تحتاجها
  credentials: true
}));
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/user', profileRoutes);
app.use('/api/bookmarks', bookmarkRoutes);




app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});