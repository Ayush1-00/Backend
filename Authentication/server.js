import express from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import cookieParser from "cookie-parser";
const app = express();

app.use(cookieParser());

app.get("/",(req,res)=>{
    const token=jwt.sign({email:"ayush@gmail.com"},"secret");
    res.cookie("token",token);
    res.send("cookie send");
})

app.get("/read",(req,res)=>{
    const data=jwt.verify(req.cookies.token,"secret");
    console.log(data);
    res.send("done");
})

app.listen(3000,()=>{
    console.log("Server running on PORT 3000");
})