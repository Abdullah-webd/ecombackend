import express from "express"
import Product from "../models/Product.js"

const router = express.Router()

// Get all products with filters
router.get("/", async (req, res) => {
  const { category, gender, size, minPrice, maxPrice, search, page = 1, limit = 12 } = req.query

  const filter = {}

  if (category) filter.category = category
  if (gender) filter.gender = gender
  if (size) filter.sizes = size
  if (minPrice || maxPrice) {
    filter.price = {}
    if (minPrice) filter.price.$gte = Number(minPrice)
    if (maxPrice) filter.price.$lte = Number(maxPrice)
  }
  if (search) {
    filter.title = { $regex: search, $options: "i" }
  }

  const skip = (page - 1) * limit
  const products = await Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit))

  const total = await Product.countDocuments(filter)

  res.json({
    products,
    total,
    pages: Math.ceil(total / limit),
    currentPage: Number(page),
  })
})

// Get single product
router.get("/:id", async (req, res) => {
  const product = await Product.findById(req.params.id)
  if (!product) {
    return res.status(404).json({ message: "Product not found" })
  }
  res.json(product)
})

export default router
