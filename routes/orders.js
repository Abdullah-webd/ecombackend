import express from "express"
import Order from "../models/Order.js"
import { protect } from "../middleware/auth.js"

const router = express.Router()

// Get user orders
router.get("/my-orders", protect, async (req, res) => {
  const orders = await Order.find({ user: req.userId }).sort({ createdAt: -1 })
  res.json(orders)
})

// Create demo order (for testing without Stripe) - now associates with authenticated user
router.post("/demo", protect, async (req, res) => {
  const { items, totalPrice, shippingAddress } = req.body

  const order = new Order({
    user: req.userId, // added user reference
    items,
    totalPrice,
    shippingAddress,
    paymentMethod: "demo",
    paymentStatus: "completed",
    isDemo: true,
  })

  await order.save()
  res.status(201).json(order)
})

router.put("/:id/status", protect, async (req, res) => {
  const { orderStatus } = req.body

  const order = await Order.findById(req.params.id)
  if (!order) {
    return res.status(404).json({ message: "Order not found" })
  }

  // Allow if user is admin or is the order owner
  if (!req.isAdmin && order.user.toString() !== req.userId) {
    return res.status(403).json({ message: "Not authorized to update this order" })
  }

  if (!["processing", "shipped", "delivered", "cancelled"].includes(orderStatus)) {
    return res.status(400).json({ message: "Invalid order status" })
  }

  order.orderStatus = orderStatus
  await order.save()
  res.json(order)
})

// Get order by ID
router.get("/:id", async (req, res) => {
  const order = await Order.findById(req.params.id)
  if (!order) {
    return res.status(404).json({ message: "Order not found" })
  }
  res.json(order)
})

export default router
