import express from "express"
import 'dotenv/config'
import { connect, sequelize } from "./config/db.js";
import cookieParser from "cookie-parser";
import authRouter from "./Routes/auth.routes.js";

const port=process.env.PORT;
const app=express();

app.use(express.json());
app.use(cookieParser());

await connect();
await sequelize.sync();


app.use("/",authRouter)

app.listen(port,()=>{
    console.log(`server is running on port: ${port}`);
})