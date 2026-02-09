import  { type Request, type Response } from "express";
import { AdminData } from "../Model/AdminSchema.js";
export const getData = async(req: Request , res:Response)=>{
    try{
        const getresponse = await AdminData.find({})
        res.status(200).json({message: 'Data get successfully' , getresponse})
    }catch(err){
        res.status(500).json({message: 'Data get Failed', err})
    }
}
export const deleteData = async(req: Request, res: Response) =>{
    try{
        const id = req.params.id
        const deleteId = await AdminData.findByIdAndDelete(id)
        res.status(200).json({message: 'Data is Deleted Succeffully', deleteId})
    }catch(err){
        res.status(500).json({message: "Data is Not Delete ", err})
    }
}