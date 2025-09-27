import React, { useState } from 'react';
import axios from 'axios';

function AdminPanel() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const addProduct = async () => {
    await axios.post('https://<your-ELB-url>/catalog/admin/add', { name, price });
    alert('Product added!');
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      <input type="text" placeholder="Product Name" onChange={e => setName(e.target.value)} />
      <input type="number" placeholder="Price" onChange={e => setPrice(e.target.value)} />
      <button onClick={addProduct}>Add Product</button>
    </div>
  );
}

export default AdminPanel;
