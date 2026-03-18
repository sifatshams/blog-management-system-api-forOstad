import express from 'express';
import upload from '../config/cloudinary.config.js';
import blogControllers from '../controllers/blog.controller.js';
import { protect } from '../middlewares/authMiddleware.js';

const blogRoute = express.Router();

// all routes
blogRoute.post(
  '/create-blog',
  protect,
  upload.single('image'),
  blogControllers.createBlogController,
);
blogRoute.get('/all-blogs', blogControllers.getAllBlogsController);
// only get my blogs
blogRoute.get('/my-blogs', protect, blogControllers.getMyBlogsController);
// get all blogs
blogRoute.get('/blog/:id', blogControllers.getBlogByIdController);
blogRoute.patch(
  '/update-blog/:id',
  protect,
  upload.single('image'),
  blogControllers.updateBlogController,
);
blogRoute.delete(
  '/delete-blog/:id',
  protect,
  blogControllers.deleteBlogController,
);

export default blogRoute;
