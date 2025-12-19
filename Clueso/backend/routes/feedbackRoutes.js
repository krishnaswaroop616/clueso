const express=require("express");

const authMiddleware=require("../middleware/authMiddleware");

const {createFeedback,getAllFeedback, getFeedbackById}=require("../controllers/feedbackController");

const router=express.Router();

router.post("/",authMiddleware,createFeedback);
router.get("/",authMiddleware,getAllFeedback);
router.get("/:id",authMiddleware,getFeedbackById);

module.exports=router;