import blogServices from '../services/blog.service.js';

const createBlogController = async (req, res) => {
  try {
    const { title, content, category } = req.body;

    // check if img url is here or not
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: 'Please upload an image!' });
    }

    // get img url from cloudinary
    const imageUrl = req.file.path;

    // structure data for service
    const blogData = {
      title,
      content,
      category,
      image: imageUrl,
      author: req.user._id,
    };

    // call the service
    const result = await blogServices.createBlogService(blogData);

    // response
    res.status(201).json({
      success: true,
      message: 'Blog created successfully!',
      data: result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// only get my blogs
const getMyBlogsController = async (req, res) => {
  try {
    const userId = req.user._id;

    // find user in database and get
    const result = await blogServices.getMyBlogsService(userId);

    // success response
    res.status(200).json({
      success: true,
      count: result.length,
      data: result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// get all blogs
const getAllBlogsController = async (req, res) => {
  try {
    const result = await blogServices.getAllBlogsService();

    // success response
    res.status(200).json({
      success: true,
      message: 'All blogs fetched successfully!',
      data: result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getBlogByIdController = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await blogServices.getBlogByIdService(id);

    // success response
    res.status(200).json({ success: true, data: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateBlogController = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, category } = req.body;
    const userId = req.user._id;

    // all data
    const updateData = { title, content, category };

    // if user upload new img then catch the url from cloudinary
    if (req.file) {
      updateData.image = req.file.path;
    }

    // get data from database
    const result = await blogServices.updateBlogService(id, userId, updateData);

    // success response
    res.status(200).json({
      success: true,
      message: 'Blog updated successfully!',
      data: result,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const deleteBlogController = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    // only loggedin user can delete data blog
    const result = await blogServices.deleteBlogService(id, userId);

    // finally success response
    res.status(200).json({
      success: true,
      message: 'Blog deleted successfully!',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const blogControllers = {
  createBlogController,
  getMyBlogsController,
  getAllBlogsController,
  getBlogByIdController,
  updateBlogController,
  deleteBlogController,
};

export default blogControllers;
