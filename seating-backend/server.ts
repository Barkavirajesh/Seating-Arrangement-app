import * as express from 'express';
import * as cors from 'cors';
import * as fs from 'fs';
import * as dotenv from 'dotenv';
dotenv.config();

import * as path from 'path';

import studentRoutes from './routes/student';
import seatingRoutes from './routes/seating';
import noticeRoutes from './routes/notices';
import attendanceRoutes from './routes/attendence';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/students', studentRoutes);
app.use('/api/seating', seatingRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/attendance', attendanceRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Seating Arrangement API is running',
    timestamp: new Date().toISOString()
  });
});

// Global error handler
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Global error handler:', error);
  res.status(500).json({ 
    error: 'Internal server error',
    message: error.message 
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   - Students: http://localhost:${PORT}/api/students`);
  console.log(`   - Seating: http://localhost:${PORT}/api/seating`);
  console.log(`   - Notices: http://localhost:${PORT}/api/notices`);
  console.log(`   - Attendance: http://localhost:${PORT}/api/attendance`);
  console.log(`   - Health: http://localhost:${PORT}/api/health`);
});

export default app;