const express = require("express")
const usermodel = require(`../models/user.model`)
const authrouter = express.Router()
const crypto = require('crypto')
const jwt = require('jsonwebtoken')

authrouter.post('/register', async (req, res) => {
   const { username, email, password, bio, profile_image } = req.body
   const isuserexistbyname = await usermodel.findOne({ username })
    
   if (isuserexistbyname) {
     return res.status(409).json({
       message: "User already exists with the same username"
     })
   }

   const isuserexistbymail = await usermodel.findOne({ email })

   if (isuserexistbymail) {
     return res.status(409).json({
       message: "User already exists with the same email"
     })
   }

   const hash = crypto.createHash('sha256').update(password).digest('hex')

   const user = await usermodel.create({
     username,
     email,
     bio,
     profile_image,
     password: hash
   })

   const token = jwt.sign(
     {
       id: user._id
     },
     process.env.JWT_SECRET,
     { expiresIn: "1d" }
   )

   res.cookie("token", token, { httpOnly: true })

   res.status(201).json({
     message: "User registered successfully",
     user: {
       id: user._id,
       username: user.username,
       email: user.email,
       bio: user.bio,
       profile_image: user.profile_image
     }
   })

     
     
    


})


module.exports = authrouter