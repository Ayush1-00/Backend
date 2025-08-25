import express from "express";
import mongoose from "mongoose";
import connectDb from "./config/connection.js"
import userRouter from "./routes/userRoutes.js"

const app = express();
const PORT = 3000;

app.use(express.json());

// DB Connection
connectDb("mongodb+srv://Ayush:Ayush@practice.qowgr1j.mongodb.net/?retryWrites=true&w=majority&appName=practice");
app.use("/api/user",userRouter);


// Start server
app.listen(PORT, () => {
  console.log(`Server running on PORT ${PORT}`);
});
