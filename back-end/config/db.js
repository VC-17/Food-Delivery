import mongoose from "mongoose";

export const connectDB = async ()=>{
    await mongoose.connect('mongodb+srv://vardaanchitranshi2k3_db_user:vardaan2003@cluster0.dicnc18.mongodb.net/food-delivery')
    .then(()=>console.log("DB Connected"))
}