import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

import dotenv from 'dotenv';

const app = express();
dotenv.config();
const PORT = process.env.PORT || 8000;
app.use(express.json())

app.use(bodyParser.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));

const Users = [];


// app.use(cors({
//     origin: 'http://localhost:3000', // Replace with your frontend URL
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type', 'Authorization'],
//     })
// )

app.get("/", (req, res) =>{
    res.send({message:"im home"})
    res.sendStatus(200)
})

app.post("/api/user",(req, res) =>{
    const {name, age} = req.body;
   console.log(name, age);
   if (!name || !age){
    return res.status(400).send({msg:"user not created"})
   }else{
   
    return res.send(200).send({msg:"user  created"})
   }
   
})
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});