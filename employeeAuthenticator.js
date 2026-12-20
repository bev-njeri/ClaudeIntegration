import jwt from 'jsonwebtoken';
import User from '../model/employees.js';

const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Authentication denied. Please provide a valid token' });
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded JWT:", decoded);
    

    // Attach user in mongodb to login/sign uprequest
    const user = await User.findById(decoded.userId).select('-password');

    console.log("User found:", user ? "YES" : "NO");
    //check does user exist?
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Alert if the user account has been rendered inactive
    if (!user.isActive) {
      return res.status(403).json({ error: 'This account is inactive. Please contact your administrator.' });
    }

    //attach authenticated user to the request
    req.user = user;
    console.log("Authentication successful", req.user.email);
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError' || error.name === 'NotBeforeError') {
    return res.status(401).json({ error: 'Authentication failed. Please provide a valid token' });
  }
  console.error('Authentication error:', error.message);
  return res.status(500).json({ error: 'Internal server error' });
  }
};

export default authenticate;


