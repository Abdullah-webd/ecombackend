import jwt from "jsonwebtoken"

export const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace("Bearer ", "")

    if (!token) {
      return res.status(401).json({ message: "No token provided" })
    }

    const decoded = jwt.verify(token, 'secretkey') // Use your JWT secret here
    req.userId = decoded.id
    req.isAdmin = decoded.isAdmin
    next()
  } catch (error) {
    res.status(401).json({ message: "Invalid token" })
  }
}

export const adminOnly = (req, res, next) => {
  if (!req.isAdmin) {
    return res.status(403).json({ message: "Admin access required" })
  }
  next()
}
