const Project = require('../models/Project');
const { emitToProject } = require('../socket');

exports.createProject = async (req,res,next)=>{
  try{
    const { name, description } = req.body;
    const project = await Project.create({ name, description, owner: req.user.id, members: [req.user.id] });
    res.status(201).json({ project });
  }catch(err){ next(err); }
};

exports.listProjects = async (req,res,next)=>{
  try{
    const projects = await Project.find({ members: req.user.id }).populate('owner','name email');
    res.json({ projects });
  }catch(err){ next(err); }
};

exports.getProject = async (req,res,next)=>{
  try{
    const project = await Project.findById(req.params.id).populate('members','name email');
    if(!project) return res.status(404).json({ message: 'Not found' });
    res.json({ project });
  }catch(err){ next(err); }
};

exports.updateProject = async (req,res,next)=>{
  try{
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if(!project) return res.status(404).json({ message: 'Not found' });
    res.json({ project });
  }catch(err){ next(err); }
};

exports.deleteProject = async (req,res,next)=>{
  try{
    const project = await Project.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  }catch(err){ next(err); }
};

exports.addMember = async (req,res,next)=>{
  try{
    const { userId } = req.body;
    const project = await Project.findById(req.params.id);
    if(!project) return res.status(404).json({ message: 'Not found' });
    if(!project.members.includes(userId)) project.members.push(userId);
    await project.save();
    emitToProject(project._id.toString(), 'memberAdded', { userId });
    res.json({ project });
  }catch(err){ next(err); }
};
