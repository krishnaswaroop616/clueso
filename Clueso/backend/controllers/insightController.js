const Feedback=require("../models/Feedback");
const Insight=require("../models/Insight");
const generateInsightSummary=require("../../ai/InsightService");

const generateInsight=async(req,res)=>{
    try{
        const feedbackList=await Feedback.find({userId:req.userId});
        const summaryText=generateInsightSummary(feedbackList);
        const insight=new Insight({
            userId:req.userId,
            summaryText
        });
        await insight.save();
        res.status(201).json(insight);
    }
    catch(err){
        res.status(500).json({message:"Failed to generate insight"});
    }
}

const getLatestInsight=async(req,res)=>{
    try{
        const insight=await Insight.findOne({userId:req.userId}).sort({createdAt:-1})
        if(!insight){
            return res.status(404).json({message:"No insights found"});
        }
        res.json(insight);
    }
    catch(err){
        res.status(500).json({message:"Failed to fetch insight"});
    }
}

module.exports={generateInsight,getLatestInsight};