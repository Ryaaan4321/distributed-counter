import dotenv from 'dotenv'
dotenv.config();
import express from 'express';
import userRouter from './routes/user.route.js';
import './db/conn.mjs'
const app=express();
app.use(express.json());
app.use('/user',userRouter);
app.listen(3000,()=>{
    console.log("hmlo hmloo");
})