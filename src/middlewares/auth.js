const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    if (!token) {
      throw new Error("Token not found");
    }

    const decodedObj = await jwt.verify(token, "secret");

    const { _id } = decodedObj;

    const user = await User.findById(_id);
    if (!user) {
      throw new Error("User not found");
    }
    req.user = user;
    next();

  } catch (err) {
    console.error("Error:", err.message);
    res.status(400).send("Error: " + err.message);
  }
};

module.exports = {
  userAuth,
};
