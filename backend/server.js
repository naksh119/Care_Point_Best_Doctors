import express from 'express'
import cors from 'cors'
const app=express();
const port=3000;

app.use(cors({
    origin:"http://localhost:5173",
    methods:["GET","POST","PUT","DELETE"],
    credentials:true
}));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.get("/",(req,res)=>{
    res.send("hello world")
})

app.post("/",(req,res)=>{
    console.log(req.body)
    res.json({message:"data received"})
})

app.listen(port, (err)=>{
    if(err){
        console.log(err)
    }else{
        console.log(`server is running on ${port}`)
        console.log(`http://localhost:3000/`)
    }
})