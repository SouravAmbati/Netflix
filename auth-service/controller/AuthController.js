
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import bcrypt from "bcrypt";
import { SignupService } from "../service/Signup.service.js";
import { createAccessToken, createRefreshToken } from "../utils/createToken.js";

export const Signup = async (req, res) => {
  //take {email,username,password} from the body
  const { email, password } = req.body;
  //then validate all
  if (!email || !password) {
    res.json({ success: false, message: "Fields Are Required" });
  }
  //then check if the email already exists
  const existingEmail = await User.findOne({ where: { email: email } });
  if (existingEmail) {
    res.json({ success: false, message: "User Already Exists Need To Login" });
  }
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
  //create the user
  const user = await SignupService(email, hashedPassword);
  if (user) {
    const accessToken = createAccessToken(user.id);
    const refreshToken=createRefreshToken(user.id);
    res.cookie("refreshToken",refreshToken,{
      httpOnly:true,
      secure:true,
      sameSite:"strict",
      maxAge:7 * 24 * 60 * 60 * 1000
    })
    return res.status(201).json({success:true,message:"User Registered Successfully",token:accessToken});
  }
};
export const Login = async (req, res) => {
  //take {email,username,password} from the body
  const { email, password } = req.body;
  //then validate all
  if (!email || !password) {
    res.json({ success: false, message: "Fields Are Required" });
  }
  //then check if the email already exists
  const user = await User.findOne({ where: { email: email } });
  if (!user) {
    res.json({ success: false, message: "User Does Not Exists Need To Register" });
  }
  if (user) {
    const accessToken = createAccessToken(user.id);
    const refreshToken=createRefreshToken(user.id);
    res.cookie("refreshToken",refreshToken,{
      httpOnly:true,
      secure:true,
      sameSite:"strict",
      maxAge:7 * 24 * 60 * 60 * 1000
    })
    return res.status(201).json({success:true,message:"User Logged In Successfully",token:accessToken});
  }
};
export async function refreshToken(req,res){
  const refreshToken=req.cookies.refreshToken;
  if(!refreshToken){
    return res.status(401).json({
      success:false,
      message:"Refresh Token Not found"
    })
  }
  const decoded=jwt.verify(refreshToken,process.env.JWT_SECRET_KEY);
  const accessToken=createAccessToken(decoded.id);
  const NewrefreshToken=createRefreshToken(decoded.id);
    res.cookie("refreshToken",NewrefreshToken,{
      httpOnly:true,
      secure:true,
      sameSite:"strict",
      maxAge:7 * 24 * 60 * 60 * 1000
    })
  res.status(200).json({
    success:true,
    message:"refresh token refreshed successfully",
    accessToken:accessToken
  })
}
export const verifyToken = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Access token missing"
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET_KEY
    );

    return res.status(200).json({
      success: true,
      message: "Token verified",
      user: {
        id: decoded.id
      }
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};