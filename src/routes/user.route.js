import express from 'express';
import userControllers from '../controllers/user.controller.js';
import { protect } from '../middlewares/authMiddleware.js';

const userRoute = express.Router();

// all routes
userRoute.post('/register', userControllers.registerController);
userRoute.post('/login', userControllers.loginController);
userRoute.post('/logout', userControllers.logoutUserController);

// this route is access only logged in users
userRoute.get('/profile', protect, userControllers.getUserProfileController);

export default userRoute;
