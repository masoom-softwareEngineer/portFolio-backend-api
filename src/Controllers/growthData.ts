import type { Request, Response } from "express";
import { GrowthData } from "../Model/AdminSchema.js";

export const upsertGrowthData = async (req: Request, res: Response) => {
  try {
    const { year, skill, highlights, status } = req.body;
    const newData = await GrowthData.create({
        year,
        skill,
        highlights,
        status
    });
    
    return res.status(201).json({ message: "Growth data created successfully", data: newData });
} catch (error:any) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
export const getGrowth = async(req: Request, res: Response)=>{
    try{
        const getresponse = await GrowthData.find({})
        res.status(200).json({message:'GrowthData is get successfully', getresponse})
    }catch(err){
        res.status(500).json({message: 'Do not get growth Data '})
    }
}
export const deleteGrowthdata = async(req: Request, res: Response) =>{
    try{
        const id = req.params.id
        const growthId = await GrowthData.findByIdAndDelete(id)
        res.status(200).json({message: 'Data is Deleted Succeffully', growthId})
    }catch(err){
        res.status(500).json({message: "Data is Not Delete ", err})
    }
}
