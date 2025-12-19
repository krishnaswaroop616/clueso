const mongoose=require("mongoose");

const insightSchema=new mongoose.Schema(
  {
    userId:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"User",
      required:true
    },
    summaryText: {
      type: String,
      required: true
    }
  },
  { timestamps: true });

const Insight=mongoose.model("Insight", insightSchema);

module.exports=Insight;
