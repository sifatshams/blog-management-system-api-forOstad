import cookieParser from 'cookie-parser';
import cors from 'cors';
import express from 'express';
import blogRoute from './routes/blog.route.js';
import userRoute from './routes/user.route.js';

const app = express();

// middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
  }),
);

// api endpoints
app.use('/api/auth', userRoute);
app.use('/api/blogs', blogRoute);

export default app;
