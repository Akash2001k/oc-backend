import express from 'express';
import connDB from './database/connection.js';
import dotenv from "dotenv";
import cors from 'cors';
import userRoutes from './routes/userRoutes.js'

// ================= Config File ==================
dotenv.config({ path: ".env" }); 

// ================== connection DB =============== 
connDB()

// ================== setup =======================
const app = express();
app.use(express.json())

app.listen(7000)

app.get('/',(req,res)=>{
    res.send("<h1 style='color:purple'>Hello from Node</h1>")
})

console.log("Sever is running at http://localhost:7000")


// =================== cors ========================
const corsOptions = {
    origin: '*',
    credentials: true,
    optionSuccessStatus: 200,
 }

app.use(cors(corsOptions));

// ==================== Routes =======================
app.use(userRoutes)