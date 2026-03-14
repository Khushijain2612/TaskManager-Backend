const Task = require("../models/Task");

const createTask=  async(req,res)=>{
    try{
        const {title, description, is_completed}= req.body;
        if(!title){
            return res.status(400).json({message:"Fill the required fields"})
        }
        const task= await Task.create({
            title,
            description,
            is_completed: is_completed || false,
            user: req.user._id
        });
        res.status(201).json({
            _id: task._id,
            user: task.user,
            title: task.title,
            description: task.description,
            is_completed: task.is_completed
        });

    }
    catch(error){
        console.log(error);
        res.status(500).json({ message:"server error, try again"});
    }
}

const getAllTasks= async(req,res)=>{
    try{
        const tasks = await Task.find({ user: req.user._id });
        res.status(200).json(tasks);
    }catch(error){
        console.error(error);
        res.status(400).json({message: "Server issue, try again"});
    }
}
const getTaskById = async(req, res)=>{
    try{
        const taskId= req.params.id;
        const task= await Task.findById(taskId);
        if(!task){
            return res.status(404).json({message:"Task not Found"});
        }
        res.status(200).json(task);
    }catch(error){
        console.log(error);
        res.status(400).json({message:"Server error"});
    }
}
const deleteTask = async(req,res)=>{
    try{
        const taskId= req.params.id;
        const task= await Task.findById(taskId);
        if(!task){
            return res.status(404).json({message:"Task not found"});
        }
        if(task.user.toString!== req.user._id.toString){
            return res.status(403).json({message:"user is not allowed to delete this task"});
        }
        task.deleteOne();

        res.status(200).json({message:"task deleted successfully"});
    }catch(error){
        console.log(error);
        res.status(500).json({message:"Server error, try again"});
    }
}

module.exports= {createTask, getAllTasks, getTaskById, deleteTask};