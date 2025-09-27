const express = require('express');
const app = express();
app.use(express.json());

let orders = [];

app.post('/checkout', (req, res) => {
  const { user, cart } = req.body;
  const order = { id: orders.length + 1, user, cart, status: 'confirmed' };
  orders.push(order);
  res.json({ message: 'Order placed', order });
});

app.get('/orders', (req, res) => res.json(orders));

app.listen(3004, () => console.log('Order service running on port 3004'));
