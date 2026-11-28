import dns from 'dns';

dns.setServers(["8.8.8.8", "1.1.1.1"]);


import express from 'express'
import authRoutes from '../backend/Routes/authRoutes.js'
import movieRoutes from '../backend/Routes/movie.route.js'
import { ENV_VARS } from './config/envVars.js';
import { connectDb } from './config/db.js';
const app=express()

const PORT=ENV_VARS.PORT
app.use(express.json()) //will allow us to parse req.body

app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/movie",movieRoutes)
app.listen(PORT,()=>{
    console.log("server started at local host  " +PORT );
    connectDb()
    
})


