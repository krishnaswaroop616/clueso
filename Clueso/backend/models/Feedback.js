const mongoose=require("mongoose");

const feedbackSchema=new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        enum:["bug","feature","general"],
        default:"general"
    }
},{timestamps:true});

const Feedback=mongoose.model("Feedback",feedbackSchema);

module.exports=Feedback;