import BlogModel from '../models/blog.model.js';

const createBlogService = async (blogData) => {
  try {
    return await BlogModel.create(blogData);
  } catch (error) {
    throw new Error(error.message);
  }
};

const getAllBlogsService = async () => {
  try {
    // get all data and author's name and email
    return await BlogModel.find()
      .populate('author', 'name email')
      .sort({ createdAt: -1 });
  } catch (error) {
    throw new Error(error.message);
  }
};

// get my blogs only
const getMyBlogsService = async (userId) => {
  try {
    // Only fetch blogs whose author ID matches your userId
    return await BlogModel.find({ author: userId }).sort({ createdAt: -1 });
  } catch (error) {
    throw new Error(error.message);
  }
};

// get all blogs
const getBlogByIdService = async (blogId) => {
  try {
    // find user by id
    const blog = await BlogModel.findById(blogId).populate(
      'author',
      'name email',
    );

    // if user not here
    if (!blog) {
      throw new Error('Blog not found!');
    }
    return blog;
  } catch (error) {
    throw new Error(error.message);
  }
};

const updateBlogService = async (blogId, userId, updateData) => {
  try {
    // 1st find id in database
    const blog = await BlogModel.findById(blogId);
    // if blog id not here
    if (!blog) {
      throw new Error('Blog not found!');
    }

    // check blog & user is here or not?
    if (blog.author.toString() !== userId.toString()) {
      throw new Error('You are not authorized to update this blog!');
    }

    // if all check pass then update the data
    return await BlogModel.findByIdAndUpdate(blogId, updateData, {
      new: true,
    });
  } catch (error) {
    throw new Error(error.message);
  }
};

const deleteBlogService = async (blogId, userId) => {
  try {
    // 1st find id in database
    const blog = await BlogModel.findById(blogId);
    // if blog id not here
    if (!blog) {
      throw new Error('Blog not found!');
    }

    // check blog & user is here or not?
    if (blog.author.toString() !== userId.toString()) {
      throw new Error('You are not authorized to update this blog!');
    }

    // delete data
    return await BlogModel.findByIdAndDelete(blogId);
  } catch (error) {
    throw new Error(error.message);
  }
};

const blogServices = {
  createBlogService,
  getMyBlogsService,
  getAllBlogsService,
  getBlogByIdService,
  updateBlogService,
  deleteBlogService,
};

export default blogServices;
