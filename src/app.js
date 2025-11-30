const express = require("express")

const app= express();

app.use("/user", (req,res, next) => {
    res.send({firstName: "Tabish" , lastName: "Mirza"})
    next();
},
(req,res) => {
    res.send({firstName: "Aashi" , lastName: "Khan"})
});

//app.post("/user", (req,res) => {
//    res.send("Data send sucessfully")
//});

//app.delete("/user", (req,res) => {
//    res.send("Data deleted successfully")
//});


app.listen(3000 ,() => {
    console.log("Welcome to the server");
    
});