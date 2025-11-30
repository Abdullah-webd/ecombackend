import express from "express"
import Product from "../models/Product.js"
import Order from "../models/Order.js"
import User from "../models/User.js"
import { protect, adminOnly } from "../middleware/auth.js"
import cloudinary from "cloudinary"

const router = express.Router()

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

// Create product (admin only)
router.post("/products", protect, adminOnly, async (req, res) => {
  const { title, description, price, category, gender, sizes, stock, images } = req.body

  const product = new Product({
    title,
    description,
    price,
    category,
    gender,
    sizes: sizes || [],
    stock,
    images: images || [],
  })

  await product.save()
  res.status(201).json(product)
})

// Update product (admin only)
router.put("/products/:id", protect, adminOnly, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })

  if (!product) {
    return res.status(404).json({ message: "Product not found" })
  }

  res.json(product)
})

// Delete product (admin only)
router.delete("/products/:id", protect, adminOnly, async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id)

  if (!product) {
    return res.status(404).json({ message: "Product not found" })
  }

  res.json({ message: "Product deleted" })
})

// Get all orders (admin only)
router.get("/orders", protect, adminOnly, async (req, res) => {
  const orders = await Order.find().populate("user", "firstName lastName email").sort({ createdAt: -1 })
  res.json(orders)
})

// Update order status (admin only)
router.put("/orders/:id/status", protect, adminOnly, async (req, res) => {
  const { orderStatus } = req.body

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus },
    { new: true, runValidators: true },
  ).populate("user", "firstName lastName email")

  if (!order) {
    return res.status(404).json({ message: "Order not found" })
  }

  res.json(order)
})

// Get all users (admin only)
router.get("/users", protect, adminOnly, async (req, res) => {
  const users = await User.find().select("-password")
  res.json(users)
})

// Upload image to Cloudinary (admin only)
router.post("/upload", protect, adminOnly, async (req, res) => {
  try {
    const { file } = req.body // Expects base64 encoded file

    const result = await cloudinary.v2.uploader.upload(file, {
      folder: "fashion-ecommerce",
      resource_type: "auto",
    })

    res.json({
      public_id: result.public_id,
      secure_url: result.secure_url,
    })
  } catch (error) {
    res.status(500).json({ message: "Upload failed", error: error.message })
  }
})

export default router
