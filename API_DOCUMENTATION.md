# Fashion E-Commerce API Documentation

## Base URL

\`http://localhost:5000/api\`

## Authentication

Most protected endpoints require a JWT token in the Authorization header:

\`\`\`
Authorization: Bearer {token}
\`\`\`

## Endpoints

### Authentication

#### POST /auth/signup
Register a new user.

**Request:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
\`\`\`

**Response:**
\`\`\`json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "isAdmin": false
  }
}
\`\`\`

#### POST /auth/login
Login with email and password.

**Request:**
\`\`\`json
{
  "email": "user@example.com",
  "password": "password123"
}
\`\`\`

**Response:** Same as signup

### Products

#### GET /products
Get all products with optional filters.

**Query Parameters:**
- \`category\` (string): 'mens', 'womens', 'unisex'
- \`gender\` (string): 'male', 'female', 'unisex'
- \`size\` (string): Any size value
- \`minPrice\` (number): Minimum price
- \`maxPrice\` (number): Maximum price
- \`search\` (string): Search in title
- \`page\` (number): Page number (default: 1)
- \`limit\` (number): Items per page (default: 12)

**Response:**
\`\`\`json
{
  "products": [...],
  "total": 42,
  "pages": 4,
  "currentPage": 1
}
\`\`\`

#### GET /products/:id
Get single product by ID.

**Response:**
\`\`\`json
{
  "_id": "507f1f77bcf86cd799439011",
  "title": "Classic White Tee",
  "description": "Timeless white t-shirt",
  "price": 29.99,
  "category": "mens",
  "gender": "male",
  "sizes": ["XS", "S", "M", "L", "XL"],
  "stock": 50,
  "images": [{ "public_id": "...", "secure_url": "..." }],
  "rating": 0,
  "reviews": [],
  "isDemo": true,
  "createdAt": "2025-01-15T10:30:00Z"
}
\`\`\`

### Orders

#### POST /orders/demo
Create a demo order (no real payment processing).

**Request:**
\`\`\`json
{
  "items": [
    {
      "product": "507f1f77bcf86cd799439011",
      "title": "Classic White Tee",
      "price": 29.99,
      "quantity": 2,
      "size": "M",
      "image": "url"
    }
  ],
  "totalPrice": 59.98,
  "shippingAddress": {
    "fullName": "John Doe",
    "email": "john@example.com",
    "address": "123 Main St",
    "city": "New York",
    "zipCode": "10001",
    "country": "USA"
  }
}
\`\`\`

**Response:**
\`\`\`json
{
  "_id": "507f1f77bcf86cd799439012",
  "items": [...],
  "totalPrice": 59.98,
  "shippingAddress": {...},
  "paymentMethod": "demo",
  "paymentStatus": "completed",
  "orderStatus": "processing",
  "isDemo": true,
  "createdAt": "2025-01-15T10:30:00Z"
}
\`\`\`

#### GET /orders/my-orders
Get user's order history. **Requires authentication.**

**Response:**
\`\`\`json
[{...order1}, {...order2}]
\`\`\`

#### GET /orders/:id
Get single order by ID.

**Response:** Order object (see POST response)

### Admin

#### POST /admin/products
Create a new product. **Admin only.**

**Request:**
\`\`\`json
{
  "title": "New Product",
  "description": "Product description",
  "price": 99.99,
  "category": "mens",
  "gender": "male",
  "sizes": ["S", "M", "L"],
  "stock": 20,
  "images": [{ "secure_url": "https://..." }]
}
\`\`\`

**Response:** Created product object

#### PUT /admin/products/:id
Update a product. **Admin only.**

**Request:** Same as POST (any field can be updated)

**Response:** Updated product object

#### DELETE /admin/products/:id
Delete a product. **Admin only.**

**Response:**
\`\`\`json
{ "message": "Product deleted" }
\`\`\`

#### GET /admin/orders
Get all orders. **Admin only.**

**Response:**
\`\`\`json
[{...order1}, {...order2}]
\`\`\`

#### GET /admin/users
Get all users. **Admin only.**

**Response:**
\`\`\`json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "isAdmin": false
  }
]
\`\`\`

#### POST /admin/upload
Upload image to Cloudinary. **Admin only.**

**Request:**
\`\`\`json
{
  "file": "data:image/png;base64,iVBORw0KGgoAAAANS..."
}
\`\`\`

**Response:**
\`\`\`json
{
  "public_id": "fashion-ecommerce/abc123",
  "secure_url": "https://res.cloudinary.com/..."
}
\`\`\`

### Health Check

#### GET /health
Check server status.

**Response:**
\`\`\`json
{ "status": "ok" }
\`\`\`

## Error Responses

All errors follow this format:

\`\`\`json
{
  "message": "Error description"
}
\`\`\`

Common status codes:
- \`400\`: Bad request
- \`401\`: Unauthorized (invalid token)
- \`403\`: Forbidden (insufficient permissions)
- \`404\`: Not found
- \`500\`: Server error
\`\`\`
