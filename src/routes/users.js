const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const User = require('../models/User');

// Only admins can list users
router.get('/', protect, authorize('ADMIN'), async (req,res,next)=>{
  try{
    const users = await User.find().select('-password');
    res.json({ users });
  }catch(err){ next(err); }
});

module.exports = router;
