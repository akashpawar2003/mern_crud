import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { dbConnect } from "./models/db.js"
import userRouter from "./routes/userRoutes.js"

const app = express()
app.use(express.json());
app.use(cors());
app.use("/user",userRouter)

app.get("/",(req,res)=>{
  res.send({message:"get ccccvghh request is working"})
})

app.listen(3000,()=>{
  console.log("Server is listening")
  dbConnect()
})