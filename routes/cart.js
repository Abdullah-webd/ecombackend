import express from "express"

const router = express.Router()

// Cart routes are handled client-side with localStorage
// These endpoints are optional for server-side cart management

router.post("/sync", (req, res) => {
  // Optional: sync client cart with server
  res.json({ message: "Cart synced" })
})

export default router
