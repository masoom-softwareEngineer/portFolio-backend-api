import { type Request, type Response } from "express";
import { AdminData } from "../Model/AdminSchema.js";
export const CreateController = async(req: Request, res:Response)=>{
    try{
        const {projectName , category, vercelLink, githubLink, railwayLink, information, problem} = req.body
        const saveData = await AdminData.create({
            projectName,
            category,
            githubLink,
            vercelLink,
            railwayLink, 
            information,
            problem
        })
        res.status(200).json({message:'Admin Data is Saved successfully'})

    }catch(err){
        res.status(500).json({message: "Data is not Saved" , err})
    }
}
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