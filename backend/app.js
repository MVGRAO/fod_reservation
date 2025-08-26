import express from "express";
import cors from "cors";
import dotenv from 'dotenv';
import { dbConnection } from "./database/dbConnection.js"
// import { errorMiddleare } from "./error/error.js";
import { errorMiddlware } from "./error/error.js";
import reservationRouter from './routes/reservationRoute.js'
const app = express();
dotenv.config({path:  './config/config.env'});

app.use(
    cors({
        origin:[process.env.FRONTEND_URL],
        methods:["POST"],
        creadentials:true,
}));


app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/api/v1/reservation',reservationRouter);

app.get('/',(req,res)=>{
    res.send('Welcome to the backend');
});

app.get('/send',(req,res)=>{
    res.status(201).send('Data is pushed');
})

dbConnection();

app.use(errorMiddlware); 

export default app;