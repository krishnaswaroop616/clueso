require("dotenv").config();
const express=require("express");
const cors=require("cors");

const connectDB=require("./db");
const app=express();
const PORT= process.env.PORT || 8080;
app.use(cors());
app.use(express.json());

connectDB(process.env.MONGO_URI);

const authRoutes=require("./routes/authRoutes");
const feedbackRoutes=require("./routes/feedbackRoutes");
const insightRoutes=require("./routes/insightRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/insights", insightRoutes);

app.listen(PORT, ()=>{
    console.log("Server listening");
});


