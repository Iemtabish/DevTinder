const mongoose = require("mongoose");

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

module.exports = mongoose.model("User", userSchema);
