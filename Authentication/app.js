import cookieParser from "cookie-parser";
import express from "express";
const app =express();
app.use(cookieParser());

app.get("/",(req,res)=>{
    res.cookie("name","ayush");
    res.send("Hello !");
})

app.get("/name",(req,res)=>{
    console.log(req.cookies);
    res.send("Hello !");
})

app.listen(3000,()=>{
    console.log("Server running on PORT 3000");
})