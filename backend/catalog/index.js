const express = require('express');
const app = express();
app.use(express.json());

let products = [
  { id: 1, name: 'T-shirt', price: 499 },
  { id: 2, name: 'Shoes', price: 1299 }
];

app.get('/products', (req, res) => res.json(products));

app.post('/admin/add', (req, res) => {
  const newProduct = { id: products.length + 1, ...req.body };
  products.push(newProduct);
  res.json({ message: 'Product added', product: newProduct });
});

app.delete('/admin/delete/:id', (req, res) => {
  products = products.filter(p => p.id !== parseInt(req.params.id));
  res.json({ message: 'Product deleted' });
});

app.listen(3002, () => console.log('Catalog service running on port 3002'));

