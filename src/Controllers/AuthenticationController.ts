import type { Request, Response } from "express";
import { NewSignup } from "../Model/AuthenticationSchema.js";
import bcrypt from 'bcrypt'
import Jwt from "jsonwebtoken"; 
export const SignupController = async(req: Request, res: Response)=>{
    try{
        const {name, email, password} = req.body
        const duplicatEmail = await NewSignup.findOne({email})
        if(duplicatEmail){
         return   res.status(400).json({message: 'Please Inter anoter Email'})
        }
        const salt =await bcrypt.genSalt(10)
        const hashpassword = await bcrypt.hash(password , salt)
        const saveAccount = await NewSignup.create({
            name,
            email,
            password: hashpassword
        })
        res.status(200).json({message: ' Account created Successfullly'})
    }catch(err){
        res.status(500).json({message: 'Your account could not be created '})
    }
}
export const LoginController = async(req: Request, res: Response)=>{
    try{
        const {email, password} = req.body
        const userEmail = await NewSignup.findOne({email})
        if(!userEmail){
          return  res.status(400).json({message: 'Invalid credentials'})
        }
        const UserPassword = await bcrypt.compare(password, userEmail?.password)
        if(!UserPassword){
            return res.status(400).json({message: 'Invalid credentials'})
        }
       const token = Jwt.sign(
            {id: userEmail._id, email: userEmail.email, role: userEmail.role},
            process.env.JWT_SECRET!,
            {expiresIn:'7d'}
        )
        res.status(200).json({message:"Login Successfully", token})

    }catch(err){
        res.status(500).json({message: "Invalid credentials"})
    }
}