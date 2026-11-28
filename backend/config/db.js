import mongoose from "mongoose";
import { ENV_VARS } from "./envVars.js";
export const connectDb =async ()=>{
  try {
   const connt= await mongoose.connect(ENV_VARS.MONGO_URI)
   console.log("MongoDB Connected:" + connt.connection.host);
   
  } catch (error) {
    // process.exit(1)1 means there was an error ,0 mean success
  }
}