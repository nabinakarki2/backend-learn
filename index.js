const express = require("express")

const app  = express()

app.get("/",(req,res)=>{
    res.send("Hello Express")
})

app.get("/My-page",(req,res)=>{
    res.send("welcome to my page")
})

app.get("/Nepal",(req,res)=>{
    res.send("COUNTRY")
})
app.listen(3000,()=>{
    console.log("App is running on 3000", 'localhost:3000')
})
