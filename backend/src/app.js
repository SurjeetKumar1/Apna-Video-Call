import dotenv from "dotenv";
dotenv.config();
import express from "express";
import {createServer} from "node:http";
import mongoose from "mongoose";
import connectToSocket from "./controllers/socketManager.js";
import cors from "cors";
import userRoutes from "./routes/users.route.js";

const DB_URL=process.env.DB_URL;

const app=express();
app.use(cors());
app.use(express.json({limit:"40kb"}))
app.use(express.urlencoded({limit:"40kb",extended:true}));

app.use("/api/v1/users",userRoutes);


const server=createServer(app);
// const io=new Server(server)
const io=connectToSocket(server)

app.set("port",(process.env.PORT||8000))

app.get("/home",(req,res)=>{
    return res.json({"hello":"word"});
})

const start=async()=>{
    const connectionToBD=await mongoose.connect(DB_URL);
    console.log(`MONGO Connected DB Host:${connectionToBD.connection.host}`)
    server.listen(app.get("port"),()=>{
        console.log("listing on port 8000")
    })
}

start();

