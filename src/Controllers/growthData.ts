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

