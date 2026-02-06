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

import { type GrowthDataType } from "../types/adminSchemaType.js";

export interface GrowthDocument extends GrowthDataType, Document {}

const growDataSchema = new Schema<GrowthDocument>({
  year: {
    type: Number,
    default: new Date().getFullYear()
  },

  status: {
    type: String,
    enum: ["ongoing", "completed"],
    default: "ongoing"
  },

  skill: [
    {
      name: {
        type: String,
        required: true
      },
      percentage: {
        type: Number,
        required: true
      }
    }
  ],

  highlights: 
    {
      type: String
    }
  ,

  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export const GrowthData = mongoose.model<GrowthDocument>(
  "growth",
  growDataSchema
);