const mongoose = require("mongoose")

const userSchema = mongoose.Schema({
  username: {
    type: String,
    unique: [true, "Username already exists"],
    required: [true, "Username is required"],
    trim: true
  },
  email: {
    type: String,
    unique: [true, "Email already exists"],
    required: [true, "Email is required"],
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: [true, "Password is required"]
  },
  bio: {
    type: String,
    default: ""
  },
  profile_image: {
    type: String,
    default: "https://ik.imagekit.io/iic4b5ykw/sample-video.mp4?updatedAt=1772810889547"
  }
})

const usermodel = mongoose.model("users", userSchema)
module.exports = usermodel

