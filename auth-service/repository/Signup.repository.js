import User from "../models/User.js"

export const SignupRepository=async (email,password)=>{
    try {
        const user=await User.create({email:email,password:password})
        return user;
    } catch (error) {
        throw error;
    }
}