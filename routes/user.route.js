import express from 'express';
import { createUser } from '../controller/user.controller.js';
const userRouter=express.Router();
console.log("yes me called");
userRouter.post('/create',createUser);
export default userRouter;