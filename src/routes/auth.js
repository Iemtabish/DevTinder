const express = require("express");
const { validateSignUpData } = require("../../utils/validation");
const validator = require("validator");
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/user");

authRouter.post("/signup", async (req, res) => {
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

authRouter.post("/login", async (req, res) => {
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
      const token = await user.getJWT();

      //Add the token to cookie & send the response back to the user
      res.cookie("token", token, {
        expires: new Date(Date.now() + 1 * 3600000),
      });
      res.send("User Logged in successfully");
    } else {
      throw new Error(res.send("Password is not valid"));
    }
  } catch (err) {
    console.error("Error:", err.message);
    res.status(400).send("Error: " + err.message);
  }
});

authRouter.post("/logout", async (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.send("Logged Out")
});

module.exports = authRouter;
