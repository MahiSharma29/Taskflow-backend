const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req,res,next)=>{
  let token = null;
  const auth = req.headers.authorization;
  if(auth && auth.startsWith('Bearer ')) token = auth.split(' ')[1];
  if(!token) return res.status(401).json({ message: 'Not authorized' });
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = { id: decoded.id, role: decoded.role };
    next();
  }catch(err){ return res.status(401).json({ message: 'Token invalid' }); }
};

exports.authorize = (...roles) => (req,res,next)=>{
  if(!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
  next();
};
