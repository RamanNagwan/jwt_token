import express from 'express';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import route from './routes/userRoute.js';
import dbConnection from './config/dbConnection.js';

dotenv.config();
dbConnection();

const app = express();
const port = process.env.PORT || 3011 ;

app.use(express.urlencoded({extended:false}));
app.use(express.json());
app.use('/api/user/',route);



app.listen(port,()=> console.log(`http://localhost:${port}`));