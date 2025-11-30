import Product from "../models/Product.js"

const demoProducts = [
  {
    title: "Classic White Tee",
    description: "Timeless white t-shirt perfect for any occasion",
    price: 29.99,
    category: "mens",
    gender: "male",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 50,
    images: [{ secure_url: "/white-tee.png" }],
    isDemo: true,
  },
  {
    title: "Black Skinny Jeans",
    description: "Sleek black jeans that go with everything",
    price: 59.99,
    category: "womens",
    gender: "female",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 35,
    images: [{ secure_url: "/black-jeans.png" }],
    isDemo: true,
  },
  {
    title: "Navy Crew Neck Sweater",
    description: "Cozy navy sweater for fall and winter",
    price: 49.99,
    category: "unisex",
    gender: "unisex",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 40,
    images: [{ secure_url: "/navy-sweater.png" }],
    isDemo: true,
  },
  {
    title: "Floral Summer Dress",
    description: "Lightweight floral dress perfect for summer",
    price: 69.99,
    category: "womens",
    gender: "female",
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 25,
    images: [{ secure_url: "/floral-dress.png" }],
    isDemo: true,
  },
  {
    title: "Khaki Chinos",
    description: "Versatile khaki pants for casual or dressy occasions",
    price: 54.99,
    category: "mens",
    gender: "male",
    sizes: ["28", "30", "32", "34", "36", "38"],
    stock: 45,
    images: [{ secure_url: "/khaki-chinos.jpg" }],
    isDemo: true,
  },
  {
    title: "Leather Jacket",
    description: "Classic black leather jacket for an edgy look",
    price: 149.99,
    category: "unisex",
    gender: "unisex",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    stock: 20,
    images: [{ secure_url: "/black-leather-jacket.png" }],
    isDemo: true,
  },
]

export const seedDatabase = async () => {
  try {
    const count = await Product.countDocuments()

    if (count === 0) {
      await Product.insertMany(demoProducts)
      console.log("Demo products seeded successfully")
    }
  } catch (error) {
    console.error("Seeding error:", error)
  }
}
