const fs=require("fs");
fs.writeFile("message.txt","Hello From Ayush !", (err)=>{
    if(err)throw err;
    console.log("File Saved Successfully..")
})
fs.readFile("message.txt",(err,data)=>{
    if(err)throw err;
    console.log(data)
})