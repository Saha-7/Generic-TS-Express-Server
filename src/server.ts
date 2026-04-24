import express from 'express';
import {loadEnv} from './config';
import {serverConfig} from './config';

loadEnv();
console.log("Environment variables loaded successfully")

const app = express();

const PORT = serverConfig.PORT

app.get('/ping', (req,res)=>{
    res.send("Pong")
})


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
    console.log(`Press Ctrl+C to stop the server`)
})