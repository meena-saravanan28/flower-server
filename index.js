const express=require('express')
const PORT=9000;
const app=express();
app.use(express.json())//parse json
app.get("/",(req,res)=>{
    res.json({message:"HELLO hello",status:200})
})
app.listen(PORT,()=>{
    console.log(`success,running in http://localhost:${PORT}`)
})