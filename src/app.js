const express = require('express');
const app = express();


app.use("/",(req,res)=>{
    res.send("Welcome to the Home Page!!!");
});

app.use("/hello",(req,res)=>{
    res.send("Hello EveryOne");
});

app.listen(3000);