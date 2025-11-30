import mongoose from "mongoose"

const orderSchema = new mongoose.Schema({
  user: mongoose.Schema.Types.ObjectId,
  items: [
    {
      product: mongoose.Schema.Types.ObjectId,
      title: String,
      price: Number,
      quantity: Number,
      size: String,
      image: String,
    },
  ],
  totalPrice: Number,
  shippingAddress: {
    fullName: String,
    email: String,
    address: String,
    city: String,
    zipCode: String,
    country: String,
  },
  paymentMethod: {
    type: String,
    enum: ["stripe", "demo"],
    default: "demo",
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "pending",
  },
  orderStatus: {
    type: String,
    enum: ["processing", "shipped", "delivered", "cancelled"],
    default: "processing",
  },
  stripeSessionId: String,
  isDemo: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model("Order", orderSchema)
