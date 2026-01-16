const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.use(express.json());

app.get("/user", async (req, res) => {
  const userEmail = req.body.emailID;

  try {
    const user = await User.find({ emailID: userEmail });
    res.send(user);
  } catch (err) {
    res.send("User not Found");
  }
});


app.post("/signup", async (req, res) => {
  //Creating a user
  const user = new User(req.body);
  console.log(user);

  try {
    await user.save();
    res.send("User created successfully");
  } catch (err) {
    console.log("User cannot be created");
  }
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
