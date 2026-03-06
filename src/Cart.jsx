import { useState, useEffect } from 'react'
import './App.css'

export default function Cart({ cartItems }) {
  return (
    <div>
      <h1>Cart</h1>

      {cartItems.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} className="product-card">
            <img src={item.image} className="product-image" />
            <h3>{item.title}</h3>
            <p>${item.price}</p>
          </div>
        ))
      )}
    </div>
  );
}

