import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app=express();
const PORT=3000;
const today = new Date();
const dayName = today.getDay();

app.get("/",(req,res)=>{
    res.render(__dirname + "/views/index.ejs",{day:dayName});
})

app.listen(PORT,()=>{
    console.log(`Server running on PORT ${PORT}`);
})