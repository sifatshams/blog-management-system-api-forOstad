import jwt from 'jsonwebtoken';
import UserModel from '../models/user.model.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
  } else if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  // is token not here
  if (!token) {
    return res
      .status(401)
      .json({ message: 'Not authorized, token not found!' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await UserModel.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: 'Token is invalid or expired!' });
  }
};
