import express from 'express';
import loadEnv from './config';

loadEnv();
console.log("Environment variables loaded successfully")

const app = express();

const PORT = process.env.PORT

app.get('/ping', (req,res)=>{
    res.send("Pong")
})


app.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${PORT}`)
    console.log(`Press Ctrl+C to stop the server`)
})