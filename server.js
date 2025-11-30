import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import "express-async-errors"
import dotenv from "dotenv"
import path from "path"
import { fileURLToPath } from "url"

// Import routes
import authRoutes from "./routes/auth.js"
import productRoutes from "./routes/products.js"
import cartRoutes from "./routes/cart.js"
import orderRoutes from "./routes/orders.js"
import adminRoutes from "./routes/admin.js"

// Import middleware
import { errorHandler } from "./middleware/errorHandler.js"
import { seedDatabase } from "./scripts/seedProducts.js"

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()

// Middleware
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "https://ecomfrontend-seven.vercel.app",
    credentials: true,
  }),
)
app.use(express.json())
app.use(express.urlencoded({ limit: "50mb", extended: true }))

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI || "mongodb+srv://webmastersmma:ZnojFZfnZc3wC2og@cluster0.qm8swic.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
  .then(async () => {
    console.log("MongoDB connected")
    // Seed database if not production
    if (process.env.NODE_ENV !== "production") {
      await seedDatabase()
    }
  })
  .catch((err) => console.error("MongoDB connection error:", err))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/cart", cartRoutes)
app.use("/api/orders", orderRoutes)
app.use("/api/admin", adminRoutes)

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" })
})

// Error handling middleware
app.use(errorHandler)

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
