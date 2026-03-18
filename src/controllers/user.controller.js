import userServices from '../services/user.service.js';
import cookieOptions from '../utils/cookie.util.js';
import { generateToken } from '../utils/jwt.util.js';

// register user controller
const registerController = async (req, res) => {
  try {
    const userData = req.body;

    // call the service
    const user = await userServices.registerService(userData);

    // jwt token generate
    const token = generateToken(user._id);

    // send user info without password
    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
    };

    // success response with cookie
    res.cookie('token', token, cookieOptions).status(201).json({
      message: 'User registered successfully!',
      success: true,
      data: userResponse,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// login user controller
const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    // validation
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: 'Email and Password are required!', success: false });
    }

    // call the service and find user
    const user = await userServices.loginService({ email });

    // if user not found and user passcode dosen't match
    if (!user || !(await user.matchPassword(password))) {
      return res
        .status(401)
        .json({ message: 'Invalid credentials!', success: false });
    }

    // generate token
    const token = generateToken(user._id);

    // send user info without password
    const userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
    };

    // success response with cookie
    res.cookie('token', token, cookieOptions).status(200).json({
      message: 'User logged in successfully.',
      success: true,
      data: userResponse,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// get user profile
const getUserProfileController = async (req, res) => {
  try {
    const user = req.user;

    // send response
    res.status(200).json({ success: true, data: user });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// logout user
const logoutUserController = async (req, res) => {
  try {
    // clear cookie
    res
      .clearCookie('token', cookieOptions)
      .status(200)
      .json({ message: 'User logged out successfully.', success: true });
  } catch (error) {
    res.status(500).json({ message: error.message, success: false });
  }
};

// all middleware import another names
const userControllers = {
  registerController,
  loginController,
  getUserProfileController,
  logoutUserController,
};

export default userControllers;
