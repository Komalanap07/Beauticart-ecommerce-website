import express from "express";
import connectdb from "./db.js";
import cors from 'cors'
import productRoutes from "./routes/productroutes.js";
import userroutes from './routes/userroutes.js'
import dotenv from "dotenv";
dotenv.config();

const app=express();
app.use(express.json())
app.use(cors());
connectdb();

app.use('/user',userroutes)
app.use("/products", productRoutes); 

app.listen(5000,()=>{
    console.log("server is listening on http://localhost:5000")
})
