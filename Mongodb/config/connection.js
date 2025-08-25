import mongoose from "mongoose";

const connectDb=(url)=> {mongoose.connect(url).then(() => console.log("MongoDB Connected")).catch((err) => console.log("MongoDB Error", err));}
export default connectDb;