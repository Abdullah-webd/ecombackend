import express from "express"
import jwt from "jsonwebtoken"
import User from "../models/User.js"

const router = express.Router()

const generateToken = (id, isAdmin) => {
  return jwt.sign({ id, isAdmin }, 'secretkey', { expiresIn: "30d" })
}

// Signup
router.post("/signup", async (req, res) => {
  const { email, password, firstName, lastName } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" })
  }

  const existingUser = await User.findOne({ email })
  if (existingUser) {
    return res.status(400).json({ message: "Email already registered" })
  }

  const user = new User({ email, password, firstName, lastName })
  await user.save()

  const token = generateToken(user._id, user.isAdmin)
  res.status(201).json({
    token,
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isAdmin: user.isAdmin,
    },
  })
})

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" })
  }

  const user = await User.findOne({ email }).select("+password")
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" })
  }

  const isPasswordCorrect = await user.comparePassword(password)
  if (!isPasswordCorrect) {
    return res.status(401).json({ message: "Invalid credentials" })
  }

  const token = generateToken(user._id, user.isAdmin)
  res.json({
    token,
    user: {
      id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      isAdmin: user.isAdmin,
    },
  })
})

export default router
