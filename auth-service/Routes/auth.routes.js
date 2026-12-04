import { Router } from "express";
import { Login, refreshToken, Signup, verifyToken } from "../controller/AuthController.js";

const authRouter=Router();


authRouter.post("/signup",Signup)
authRouter.post("/refresh",refreshToken)
authRouter.post("/login",Login)
authRouter.post("/verify",verifyToken)



export default authRouter;