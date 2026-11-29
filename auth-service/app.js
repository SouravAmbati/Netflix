import express from "express"
import 'dotenv/config'
import { connect, sequelize } from "./config/db.js";

const port=process.env.PORT;
const app=express();

await connect();
await sequelize.sync();

app.listen(port,()=>{
    console.log(`server is running on port: ${port}`);
})