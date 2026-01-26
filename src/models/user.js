const mongoose = require("mongoose");
const validator = require("validator");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minLength: 4,
    maxLength: 50,
  },
  lastName: {
    type: String,
    required: true,
  },
  emailID: {
    type: String,
    lowercase: true,
    required: true,
    unique: true,
    trim: true,
    validate(value) {
        if(!validator.isEmail(value)) throw new Error("Invalid email address")
    }
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    min: 18,
    max: 100,
  },
  gender: {
    type: String,
    validate(value) {
      if (!["male", "female", "others"].includes(value))
        throw new Error("Gender data is not valid");
    },
  },
  photoUrl: {
    type: String,
    default:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFfqQnS8TbjNkWzhTDVZsR-iAVhNoR79HiIA&s",
  },
  about: {
    type: String,
    default: "About me",
  },
  skills: {
    type: [String],
  },
});

userSchema.index({ firstName: 1 , lastName: 1 });

userSchema.methods.getJWT = async function () {
  const user = this;

  const token = await jwt.sign({ _id: user._id }, "secret", {
    expiresIn: "7d",
  });
  return token;
}
module.exports = mongoose.model("User", userSchema);
