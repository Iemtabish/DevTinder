const express = require("express")

const app= express();

app.get("/user", (req,res) => {
    res.send({firstName: "Tabish" , lastName: "Mirza"})
});

app.post("/user", (req,res) => {
    res.send("Data send sucessfully")
});

app.delete("/user", (req,res) => {
    res.send("Data deleted successfully")
});


app.listen(3000 ,() => {
    console.log("Welcome to the server");
    
});