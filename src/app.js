const express = require("express");

const app = express();

app.get("/getUserData", (req, res, next) => {
  throw new Error("ka=!@#$%^&*()")
  res.send("Tata")
});

app.use("/", (err, req, res, next)=>{
  if (err) {
    res.status(500).send("Something went wrong")
  }
})

app.listen(3000, () => {
  console.log("Welcome to the server");
});
 