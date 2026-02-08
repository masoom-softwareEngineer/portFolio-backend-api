
import type { signupType } from "../types/AuthenticationType.js";
import mongoose, { Document, Schema } from "mongoose";
export interface newType extends signupType , Document{}
const SignupSchema = new Schema<newType>({
    name: {
        type: String
    },
    email:{
        type: String,
        required: true,
        match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    },
    password:{
        type: String,
        required: true,
        unique: true
    },
    role:{
        type: String,
        enum: ["user", "admin"],
        default: "user"
    }
})
export const NewSignup = mongoose.model<newType>('Authentication', SignupSchema)