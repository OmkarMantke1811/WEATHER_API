import express from "express"
import dotenv from "dotenv";
import bodyParser from "body-parser";
import route from "./route.js";

dotenv.config();
const app=express();
app.use(bodyParser.json());

app.use("/",route);

const PORT=process.env.PORT || 6000
app.listen(PORT,()=>{
    console.log(`Server running on port ${PORT}`);
})