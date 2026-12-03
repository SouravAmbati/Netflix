import jwt from "jsonwebtoken";

export function createAccessToken(user_id) {
   const token = jwt.sign({
     id:user_id
   },process.env.JWT_SECRET_KEY,{
     expiresIn:"15m"
   });
   return token;
}
export function createRefreshToken(user_id) {
   const token = jwt.sign({
     id:user_id
   },process.env.JWT_SECRET_KEY,{
     expiresIn:"7d"
   });
   return token;
}