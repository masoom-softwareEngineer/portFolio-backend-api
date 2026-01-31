import mongoose from "mongoose";
import dotenv from 'dotenv'
dotenv.config()
export const db = async()=>{
    try{

        await mongoose.connect(process.env.MONGO_URL!)
        console.log('Mongodb connected successfully')
    }catch(err){
        console.log("db not connected")
    }
}
