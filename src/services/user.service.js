import UserModel from '../models/user.model.js';

// register user service
const registerService = async (userData) => {
  // check if user exists
  const existingUser = await UserModel.findOne({ email: userData.email });
  if (existingUser) {
    throw new Error('User already exists with this email!');
  }

  // create new user
  const newUser = await UserModel.create({ ...userData });
  return newUser;
};

// login user service
const loginService = async ({ email, password }) => {
  const user = await UserModel.findOne({ email }).select('+password');

  return user;
};

// all middleware import another names
const userServices = {
  registerService,
  loginService,
};

export default userServices;
