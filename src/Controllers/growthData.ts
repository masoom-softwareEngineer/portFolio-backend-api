import {  type Request ,  type Response } from "express";
import { GrowthData } from "../Model/AdminSchema.js";
export const GrowthController = async(req: Request, res: Response)=>{
    try{
        const { skill, year, percentage } = req.body
         await GrowthData.create({
            skill, year, percentage
        })
        res.status(200).json({message:'Growth Data is Saved Successfully'})
}catch(err){
    res.status(500).json({message: 'GrowthData Not Saved', err})
}
}
