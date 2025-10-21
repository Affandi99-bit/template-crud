# Clothing Brand API Documentation

Simple and easy-to-use API for managing your clothing brand products.

## Base URL

```
http://localhost:PORT/api/products
```

---

## Product Model

```javascript
{
  name: String,           // Product name (e.g., "Black Hoodie")
  description: String,    // Product description
  price: Number,          // Price in your currency
  stock: Number,          // Available quantity
  category: String,       // Default: "Clothing"
  sizes: [String],        // e.g., ["S", "M", "L", "XL"]
  colors: [String],       // e.g., ["Black", "White", "Navy"]
  images: [String],       // Array of image URLs/base64
  isAvailable: Boolean,   // Show/hide product
  createdAt: Date,        // Auto-generated
  updatedAt: Date         // Auto-generated
}
```

---

## API Endpoints

### 1. Create Product

**POST** `/api/products/`

```json
{
  "name": "Black Hoodie",
  "description": "Premium cotton hoodie with embroidered logo",
  "price": 450000,
  "stock": 20,
  "sizes": ["S", "M", "L", "XL"],
  "colors": ["Black", "Navy", "Grey"],
  "isAvailable": true
}
```

---

### 2. Get All Products

**GET** `/api/products/`

Returns all products (newest first)

---

### 3. Get Available Products Only

**GET** `/api/products/available`

Returns only products where `isAvailable: true`

---

### 4. Get Single Product

**GET** `/api/products/:id`

Get product details by ID

---

### 5. Update Product

**PUT** `/api/products/:id`

```json
{
  "price": 400000,
  "stock": 15,
  "isAvailable": true
}
```

Update any field(s) you want

---

### 6. Delete Product

**DELETE** `/api/products/:id`

---

### 7. Upload Product Images

**POST** `/api/products/:id/images`

**Content-Type:** `multipart/form-data`

Upload up to 10 images per request

---

## Example Usage

### Using JavaScript Fetch

```javascript
// Create a product
const response = await fetch("http://localhost:3000/api/products/", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "White T-Shirt",
    description: "Classic white cotton t-shirt",
    price: 150000,
    stock: 50,
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Cream"],
  }),
});

const product = await response.json();
console.log(product);

// Get all available products
const products = await fetch("http://localhost:3000/api/products/available");
const data = await products.json();
console.log(data);

// Update stock
await fetch(`http://localhost:3000/api/products/${productId}`, {
  method: "PUT",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ stock: 30 }),
});

// Upload images
const formData = new FormData();
formData.append("images", imageFile1);
formData.append("images", imageFile2);

await fetch(`http://localhost:3000/api/products/${productId}/images`, {
  method: "POST",
  body: formData,
});
```

---

## Quick Tips

1. **Price**: Use numbers without currency symbols (e.g., 150000 for Rp 150,000)
2. **Stock**: Set to 0 when out of stock, or set `isAvailable: false`
3. **Sizes**: Common sizes: ["XS", "S", "M", "L", "XL", "XXL"]
4. **Images**: Can upload real images or use image URLs
5. **Category**: Default is "Clothing", but you can add others like "Accessories"

---

## Error Responses

All errors return:

```json
{
  "error": "Error message here"
}
```

---

## Testing

Test with cURL:

```bash
# Get all products
curl http://localhost:3000/api/products

# Create product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Blue Jeans","description":"Slim fit jeans","price":500000,"stock":15,"sizes":["28","30","32","34"]}'

# Update product
curl -X PUT http://localhost:3000/api/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -d '{"stock":10}'

# Delete product
curl -X DELETE http://localhost:3000/api/products/PRODUCT_ID
```

---

That's it! Simple and ready to use for your clothing brand. 👕
