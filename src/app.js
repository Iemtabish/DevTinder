const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
const validator = require("validator");
const user = require("./models/user");
const { validateSignUpData } = require("../utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const {userAuth} = require("./middlewares/auth")

app.use(express.json());
app.use(cookieParser());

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
  try {
    validateSignUpData(req);

    const { firstName, lastName, emailID, password } = req.body;

    //Encryption Password
    const passwordHash = await bcrypt.hash(password, 10);
    console.log(passwordHash);

    req.body.password = passwordHash;

    //Creating a user
    const user = new User({
      firstName,
      lastName,
      emailID,
      password: passwordHash,
    });
    console.log(user);

    await user.save();
    res.send("User created successfully");
  } catch (err) {
    console.error("Error:", err.message);
    res.status(400).send("Error: " + err.message);
  }
});

//LOGIN USER

app.post("/login", async (req, res) => {
  try {
    const { emailID, password } = req.body;
    if (!emailID || !validator.isEmail(emailID))
      return res.status(400).send("Wrong Email Credentials");
    if (!password) {
      return res.status(400).send("Please enter the password");
    }

    const user = await User.findOne({ emailID: emailID });
    if (!user) {
     throw new Error("Email ID not present in DB");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (isPasswordValid) {
      //Creating the JST token
      const token = await jwt.sign({ _id: user._id }, "secret");
      console.log(token);

      //Add the token to cookie & send the response back to the user
      res.cookie("token", token);
      res.send("User Logged in successfully");
    } else {
      throw new Error(res.send("Password is not valid"));
    }
  } catch (err) {
    console.error("Error:", err.message);
    res.status(400).send("Error: " + err.message);
  }
});

//Validate Token

app.get("/profile", userAuth, async (req, res) => {
  try {

    const user = req.user;
    res.send(user);
  } catch (err) {
    console.error("Error:", err.message);
    res.status(400).send("Error: " + err.message);
  }
});

//USER UPDATE

app.patch("/user/:id", async (req, res) => {
  const userId = req.params.id; // ✅ URL params se ID lo
  const updates = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      updates,
      { new: true, runValidators: true } // Validation run karo
    );

    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    res.send(updatedUser);
  } catch (err) {
    res.status(400).send("Error: " + err.message);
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
