const express = require('express');
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

const product = []

// ADD PRODUCT
app.post('/products', (req, res) => {
  const { name, price, description, size, color, quantity, brand, category, weight, material} = req.body;
  if (!name || !price || !description || !size || !color || !quantity || !brand || !category || !weight || !material) {
    return res.status(400).json({ error: 'All fields are required' });
  }else {
    const newData = {
        id: product.length,
        name,
        price,
        description,
        size,
        color,
        quantity,
        brand,
        category,
        weight,
        material
    }
    product.push(newData);
    res.status(201).json(newData);
  }
});

// GET ALL PRODUCTS
app.get('/products', (req, res) => {
  res.json(product);
});

// GET PRODUCT ATTRIBUTES
app.get('/products/brand', (req, res) => {
  res.json(product.map(p => p.brand));
});

// GET PRODUCT ATTRIBUTES
app.get('/products/category', (req, res) => {
  res.json(product.map(p => p.category));
});


// GET PRODUCT ATTRIBUTES
app.get('/products/size', (req, res) => {
  res.json(product.map(p => p.size));
});


// GET PRODUCT ATTRIBUTES
app.get('/products/color', (req, res) => {
  res.json(product.map(p => p.color));
});


// GET PRODUCT ATTRIBUTES
app.get('/products/material', (req, res) => {
  res.json(product.map(p => p.material));
});


// GET PRODUCT BY ID
app.get('/products/:id', (req, res) => {
    const id = parseInt(req.params.id)
    if (id < 0 || id >= product.length){
        res.status(404).json({message:"Product not found"})
    }
    res.json(product[id])
});


// UPDATE PRODUCT BY ID
app.patch('/products/:id', (req, res) => {
  const id = req.params.id;
  const {name,
        price,
        description,
        size,
        color,
        quantity,
        brand, 
        category,
        weight,
        material} = req.body || {};
  const productIndex = product.findIndex((p) => p.id === parseInt(id));

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  } else {
    product[productIndex] = { ...product[productIndex], name, price, description, size, color, quantity, brand, category, weight, material}
    res.status(201).json(product[productIndex])
  }
  Object.assign(product, req.body)
  res.json(product);
})

// DELETE PRODUCT BY ID
app.delete('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = product.findIndex((p) => p.id === id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  } else {
    product.splice(productIndex, 1);
    res.json({ message: "Product deleted successfully" });
  }
});


app.use((err, req, res, next) => {
  res.status(500).json({ message: "Internal server error" });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
} );