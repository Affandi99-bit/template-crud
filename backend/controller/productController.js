import Product from "../model/productModel.js";

// Create new product
export const create = async (req, res) => {
  try {
    const productData = new Product(req.body);
    const savedProduct = await productData.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all products
export const getAll = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get available products only
export const getAvailable = async (req, res) => {
  try {
    const products = await Product.find({ isAvailable: true }).sort({
      createdAt: -1,
    });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single product by ID
export const getById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update product
export const update = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(updatedProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Upload product images
export const uploadImages = async (req, res) => {
  try {
    const { id } = req.params;
    const files = req.files || [];

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const accepted = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    const newImages = files
      .filter((f) => accepted.includes(f.mimetype))
      .map((f) => `data:${f.mimetype};base64,${f.buffer.toString("base64")}`);

    product.images.push(...newImages);
    await product.save();

    res
      .status(200)
      .json({ message: "Images uploaded", images: product.images });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
