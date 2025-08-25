import express from "express";
const app=express();
const PORT=3000;
app.get("/",(req,res)=>{
  res.send("hello from Ayu !");
})
app.get("/body",(req,res)=>{
  res.send("<h1>body</h1>")
})
app.post("/register",(req,res)=>{
  res.sendStatus(201);
})
app.put("/user/ayush",(req,res)=>{
  res.sendStatus(200);
})
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
})