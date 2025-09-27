const express = require('express');
const app = express();
app.use(express.json());

let cart = [];

app.post('/add', (req, res) => {
  cart.push(req.body);
  res.json({ cart });
});

app.get('/items', (req, res) => res.json(cart));

app.delete('/clear', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

app.listen(3003, () => console.log('Cart service running on port 3003'));
