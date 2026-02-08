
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
    }
})
export const NewSignup = mongoose.model<newType>('Authentication', SignupSchema)