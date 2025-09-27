import React from 'react';
import axios from 'axios';

function Checkout({ cart }) {
  const handleCheckout = async () => {
    const token = localStorage.getItem('token');
    await axios.post('https://<your-ELB-url>/order/checkout', {
      user: 'demoUser',
      cart
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert('Order placed!');
  };

  return <button onClick={handleCheckout}>Checkout</button>;
}

export default Checkout;
