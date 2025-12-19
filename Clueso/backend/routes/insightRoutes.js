const express=require("express");
const authMiddleware=require("../middleware/authMiddleware");
const {generateInsight,getLatestInsight}=require("../controllers/insightController");

const router=express.Router();


router.post("/generate",authMiddleware,generateInsight);
router.get("/latest",authMiddleware,getLatestInsight);

module.exports=router;
