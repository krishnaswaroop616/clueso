const Feedback=require("../models/Feedback");

const createFeedback=async(req,res)=>{
    try{
        const {title,description,category}=req.body;
        if(!title || !description){
            return res.status(400).json({message:"Title and description are required"});
        }

        const feedback=new Feedback({
            userId:req.userId,
            title,
            description,
            category
        });
        await feedback.save();
        res.status(201).json(feedback);
    }
    catch(err){
        res.status(500).json({message:"Server error"});
    }
}


const getAllFeedback=async(req,res)=>{
    try{
        const feedbacks=await Feedback.find({userId:req.userId}).sort({createdAt:-1});
        res.json(feedbacks);
    }
    catch(err){
        res.status(500).json({message:"Server error"});
    }
}

const getFeedbackById=async(req,res)=>{
    try{
        const {id}=req.params;
        const feedback=await Feedback.findOne({
            _id:id,
            userId:req.userId
        });
        if(!feedback){
            return res.status(404).json({message:"Feedback not found"});
        }
        res.json(feedback);
    }
    catch(err){
        res.status(500).json({message:"Server error"});
    }
}

module.exports={createFeedback,getAllFeedback,getFeedbackById};