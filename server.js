const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON data from the request body
app.use(express.json());

// Sample data (stored in memory, so it resets when the server restarts)
let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 55000, quantity: 10 },
  { id: 2, name: "Smartphone", category: "Electronics", price: 20000, quantity: 25 },
  { id: 3, name: "Office Chair", category: "Furniture", price: 4500, quantity: 15 },
  { id: 4, name: "Notebook", category: "Stationery", price: 60, quantity: 200 }
];
let nextId = 5;

// Checks the product fields. Returns an error message, or null if all are valid.
function validateProduct(data) {
  const { name, category, price, quantity } = data;

  if (typeof name !== "string" || name.trim() === "") {
    return "name is required and must be a non-empty string";
  }
  if (typeof category !== "string" || category.trim() === "") {
    return "category is required and must be a non-empty string";
  }
  if (typeof price !== "number" || price < 0) {
    return "price is required and must be a number (0 or more)";
  }
  if (!Number.isInteger(quantity) || quantity < 0) {
    return "quantity is required and must be a whole number (0 or more)";
  }
  return null;
}

// Home route
app.get("/", (req, res) => {
  res.json({ message: "Product Management REST API is running. Try GET /products" });
});

// 1. Display all products
app.get("/products", (req, res) => {
  res.json(products);
});

// 2. Filter products by category
app.get("/products/category/:category", (req, res) => {
  const category = req.params.category.toLowerCase();
  const result = products.filter((p) => p.category.toLowerCase() === category);

  if (result.length === 0) {
    return res.status(404).json({ error: `Category '${req.params.category}' not found` });
  }
  res.json(result);
});

// 3. Display a particular product
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ error: `Product with ID ${req.params.id} not found` });
  }
  res.json(product);
});

// 4. Add a new product
app.post("/products", (req, res) => {
  const data = req.body || {};
  const error = validateProduct(data);

  if (error) {
    return res.status(400).json({ error });
  }

  const product = {
    id: nextId++,
    name: data.name.trim(),
    category: data.category.trim(),
    price: data.price,
    quantity: data.quantity
  };
  products.push(product);

  res.status(201).json({ message: "Product added successfully", product });
});

// 5. Update an existing product (send only the fields you want to change)
app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ error: `Product with ID ${req.params.id} not found` });
  }

  const updated = { ...product, ...(req.body || {}), id: product.id };
  const error = validateProduct(updated);

  if (error) {
    return res.status(400).json({ error });
  }

  product.name = updated.name.trim();
  product.category = updated.category.trim();
  product.price = updated.price;
  product.quantity = updated.quantity;

  res.json({ message: "Product updated successfully", product });
});

// 6. Delete a product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${req.params.id} not found` });
  }

  const [deleted] = products.splice(index, 1);
  res.json({ message: "Product deleted successfully", product: deleted });
});

// Unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Errors such as badly formatted JSON
app.use((err, req, res, next) => {
  const status = err.status || 500;
  res.status(status).json({ error: status === 400 ? "Invalid JSON data" : "Something went wrong" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});