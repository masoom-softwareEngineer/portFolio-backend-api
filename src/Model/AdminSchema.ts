import mongoose, { Schema , Document}  from "mongoose";
import { type CreateAdminType } from "../types/adminSchemaType.js";
import { title } from "node:process";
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