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
        res.status(200).json({message:'Admin Data is Saved successfully',saveData})

    }catch(err){
        res.status(500).json({message: "Data is not Saved" , err})
    }
}
