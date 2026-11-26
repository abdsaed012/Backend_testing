import Task from '../models/task.js';

export const createTask = async(req,res,next) =>{

    try {
        const task = await Task.create({...req.body,CreatedBy :req.user._id})
        res.status(201).json(task)
    } catch (error) {
        next(error)
    }
}

export const getMyTask = async(req,res,next) =>{

    try {
        const tasks = await Task.find({CreatedBy : req.user._id});
        res.json(tasks)
    } catch (error) {
        next(err)
    }
}


export const updateTask = async (req, res, next) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, CreatedBy: req.user._id },
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req,res,next)=>{

    try {

        const task = await Task.findOneAndDelete({_id : req.params.id ,CreatedBy :req.user._id})
        if(!task) return res.status(404).jso({message : "Task not found"})
        res.json({message :"Task deleted"})
    } catch (error) {
        next(error)
    }
}