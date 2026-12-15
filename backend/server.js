import dns from 'dns';

dns.setServers(["8.8.8.8", "1.1.1.1"]);

import path from 'path';
import express from 'express'
import authRoutes from '../backend/Routes/authRoutes.js'
import movieRoutes from '../backend/Routes/movie.route.js'
import searchRoutes from './Routes/search.route.js'
import tvRoutes from '../backend/Routes/tv.route.js'
import { ENV_VARS } from './config/envVars.js';
import { connectDb } from './config/db.js';
import { protectRoute } from './Middleware/protectRoute.js'
import cookieParser from 'cookie-parser';
const app=express()

const PORT=ENV_VARS.PORT
const __dirname=path.resolve()
app.use(express.json()) 
app.use(cookieParser())//will allow us to parse req.body

app.use("/api/v1/auth",authRoutes)
app.use("/api/v1/movie",protectRoute,movieRoutes)
app.use("/api/v1/tv",protectRoute,tvRoutes)
app.use("/api/v1/tv",protectRoute,searchRoutes)
app.use("/api/v1/search", protectRoute, searchRoutes)

if(ENV_VARS.NODE_ENV==="production") {
    app.use(express.static(path.join(__dirname,'/frontend/dist')))
    app.get("/{*splat}",(req,res)=>{
        res.sendFile(path.resolve(__dirname,"frontend","dist","index.html"))
    });
}

app.listen(PORT,()=>{
    console.log("server started at local host  " +PORT );
    connectDb()
})


