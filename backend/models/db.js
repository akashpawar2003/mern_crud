import mongoose from "mongoose"

export const dbConnect = async() =>{
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/CRUD")
    await console.log("database Connected")
  } catch (error) {
    console.log(error.message);
  }
}

