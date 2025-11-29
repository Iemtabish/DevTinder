const express = require("express")

const app= express();

app.use("/custom", (req,res) => {
    res.send("Hey welcome to the custom")
});

app.use("/profile", (req,res) => {
    res.send("Hey welcome to the profile")
});

app.listen(3000 ,() => {
    console.log("Welcome to the server");
    
});