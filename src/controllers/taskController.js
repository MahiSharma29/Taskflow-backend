const Task = require('../models/Task');
const Project = require('../models/Project');
const { emitToProject } = require('../socket');

exports.createTask = async (req,res,next)=>{
  try{
    const { title, description, project, assignee, dueDate } = req.body;
    const proj = await Project.findById(project);
    if(!proj) return res.status(400).json({ message: 'Invalid project' });
    const task = await Task.create({ title, description, project, assignee, dueDate });
    emitToProject(project, 'taskCreated', { taskId: task._id, title });
    res.status(201).json({ task });
  }catch(err){ next(err); }
};

exports.listByProject = async (req,res,next)=>{
  try{
    const tasks = await Task.find({ project: req.params.projectId }).populate('assignee','name email');
    res.json({ tasks });
  }catch(err){ next(err); }
};

exports.updateTask = async (req,res,next)=>{
  try{
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if(!task) return res.status(404).json({ message: 'Not found' });
    emitToProject(task.project.toString(), 'taskUpdated', { taskId: task._id, status: task.status });
    res.json({ task });
  }catch(err){ next(err); }
};

exports.deleteTask = async (req,res,next)=>{
  try{
    await Task.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  }catch(err){ next(err); }
};
