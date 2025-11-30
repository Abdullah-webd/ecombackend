import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please provide a product title"],
  },
  description: String,
  price: {
    type: Number,
    required: [true, "Please provide a price"],
  },
  category: {
    type: String,
    enum: ["mens", "womens", "unisex"],
    required: true,
  },
  gender: {
    type: String,
    enum: ["male", "female", "unisex"],
    required: true,
  },
  sizes: [String],
  stock: {
    type: Number,
    default: 0,
  },
  images: [
    {
      public_id: String,
      secure_url: String,
    },
  ],
  rating: {
    type: Number,
    default: 0,
  },
  reviews: [
    {
      user: mongoose.Schema.Types.ObjectId,
      comment: String,
      rating: Number,
    },
  ],
  isDemo: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

export default mongoose.model("Product", productSchema)
