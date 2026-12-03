import User from "../models/User.js";
import { SignupRepository } from "../repository/Signup.repository.js";

export const SignupService=async (email,password)=>{
    try {
        return await SignupRepository(email,password);
    } catch (error) {
        throw error;
    }
}