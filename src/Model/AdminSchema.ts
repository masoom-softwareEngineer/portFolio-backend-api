import mongoose, { Schema , Document}  from "mongoose";
import { type CreateAdminType } from "../types/adminSchemaType.js";
export interface newType extends CreateAdminType , Document{}
export const AdminSchema = new Schema<newType>({
        projectName : {
            type: String,
            required: true,
            unique: true
        },
        category:{type: String},
        problem:[{
            title: {type: String},
            solution: {type: String}
        }],
        vercelLink:{type: String},
        githubLink: {type: String},
        railwayLink: {type: String},
        information: {type: String}
})
export const AdminData = mongoose.model<newType>('adminData',AdminSchema)

import { type getGrowthdataType } from "../types/adminSchemaType.js";
export interface newgrowthdata extends getGrowthdataType , Document{}
export const growDataSchema = new Schema<newgrowthdata>({
    skill:[ {
        type: String,
        required: true
    }],
    year:{
        type: Number,
        required: true,
        unique: true
    },
    percentage:{
        type: Number,
        required: true,}
})
export const GrowthData = mongoose.model<newgrowthdata>('growth',growDataSchema)