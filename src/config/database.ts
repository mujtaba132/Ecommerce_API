import mongoose from "mongoose";
import { MONGO_DB_URI } from "./env.js";

const connectDB = async()=>{
         try{
                await mongoose.connect(MONGO_DB_URI)
         }catch(e){
            throw e
         }
}

export default connectDB