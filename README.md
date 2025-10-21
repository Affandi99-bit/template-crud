# Clothing Store Application

A full-stack e-commerce application for managing and displaying clothing products with a modern React frontend and Express backend.

## Features

### Frontend

- **Homepage**: Displays all available products with images, prices, and details
- **Admin Panel**: Complete CRUD operations for product management
- **Responsive Design**: Beautiful UI with Tailwind CSS
- **Real-time Updates**: Dynamic product listing and management

### Backend

- **RESTful API**: Express.js server with MongoDB database
- **Product Management**: Full CRUD operations
- **Image Upload**: Support for multiple product images
- **Filtering**: Get all products or only available products

## Tech Stack

### Frontend

- React 19
- React Router DOM
- Axios
- Tailwind CSS 4
- Vite

### Backend

- Express.js
- MongoDB with Mongoose
- CORS enabled
- Body Parser for JSON handling

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- npm or yarn

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (optional, defaults are provided):

```env
PORT=5000
MONGOURI=your_mongodb_connection_string
```

4. Start the backend server:

```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## Usage

### Accessing the Application

1. **Homepage** (`/`):

   - Browse all available products
   - View product details, prices, sizes, and colors
   - See product images and stock information

2. **Admin Panel** (`/admin`):
   - View all products (including unavailable ones)
   - Add new products with details
   - Edit existing products
   - Delete products
   - Toggle product availability

### Adding a Product

1. Navigate to Admin panel
2. Click "Add New Product" button
3. Fill in the form:
   - **Name**: Product name (required)
   - **Description**: Detailed product description (required)
   - **Price**: Product price in USD (required)
   - **Stock**: Available quantity (required)
   - **Category**: Product category (default: Clothing)
   - **Sizes**: Comma-separated sizes (e.g., S, M, L, XL)
   - **Colors**: Comma-separated colors (e.g., Red, Blue, Black)
   - **Available**: Checkbox to set product availability
4. Click "Create Product"

### Editing a Product

1. In the Admin panel, find the product in the table
2. Click "Edit" button
3. Modify the fields as needed
4. Click "Update Product"

### Deleting a Product

1. In the Admin panel, find the product in the table
2. Click "Delete" button
3. Confirm the deletion

## API Endpoints

### Products

- `GET /api/products` - Get all products
- `GET /api/products/available` - Get only available products
- `GET /api/products/:id` - Get a single product by ID
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product
- `POST /api/products/:id/images` - Upload product images

## Database Schema

```javascript
{
  name: String (required),
  description: String (required),
  price: Number (required),
  stock: Number (required, default: 0),
  category: String (default: "Clothing"),
  sizes: [String],
  colors: [String],
  images: [String],
  isAvailable: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

## Project Structure

```
template/
├── backend/
│   ├── controller/
│   │   └── productController.js
│   ├── model/
│   │   └── productModel.js
│   ├── routes/
│   │   └── productRoute.js
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   └── Admin.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   └── package.json
└── README.md
```

## Development

### Frontend

- The frontend uses Vite for fast development and hot module replacement
- Tailwind CSS is configured for utility-first styling
- React Router handles client-side routing

### Backend

- Express middleware for CORS and body parsing
- MongoDB connection with error handling
- RESTful API design following best practices

## Troubleshooting

### CORS Issues

Make sure the backend CORS configuration includes your frontend URL:

```javascript
app.use(
  cors({
    origin: ["http://localhost:5173"],
  })
);
```

### Database Connection

If you have trouble connecting to MongoDB:

1. Check your MongoDB URI in the `.env` file
2. Ensure your IP is whitelisted in MongoDB Atlas
3. Verify your database credentials

### Port Conflicts

If ports 5000 or 5173 are already in use:

- Backend: Change `PORT` in `.env` file
- Frontend: Change port in `vite.config.js`

## Future Enhancements

- User authentication and authorization
- Shopping cart functionality
- Payment integration
- Product reviews and ratings
- Search and filter functionality
- Image optimization
- Product categories management
- Order management system

## License

This project is open source and available under the MIT License.
