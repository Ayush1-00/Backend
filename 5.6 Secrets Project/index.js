import express from "express";
import axios from "axios";

const app=express();
const PORT=3000;
app.use(express.static("public"));
app.get("/",async(req,res)=>{
    try{
        const result=await axios.get("https://secrets-api.appbrewery.com/random");
        res.render("index.ejs",{secret:result.data.secret , user:result.data.username});
    }catch(err){
        res.sendStatus(404);
    }
})
app.listen(PORT,()=>{
    console.log(`Server running on PORT ${PORT}`);
})
