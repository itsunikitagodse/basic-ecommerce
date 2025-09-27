import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get('https://<your-ELB-url>/catalog/products')
      .then(res => setProducts(res.data));
  }, []);

  return (
    <div>
      <h1>Product Catalog</h1>
      <ul>
        {products.map(p => (
          <li key={p.id}>{p.name} - ₹{p.price}</li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
