const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.post("/signup", async (req, res) => {
  //Creating a user
  const user = new User({
    firstName: "Mohammad",
    lastName: "Ali",
    age: "50",
    emailID: "mdali@gmail.com",
    password: "ali  ",
  });
  await user.save();
  res.send("User created successfully");
});

connectDB()
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    console.log("Database cannot be connected!!");
  });

app.listen(3000, () => {
  console.log("Welcome to the server");
});
