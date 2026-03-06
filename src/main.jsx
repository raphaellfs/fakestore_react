import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Cart from './Cart.jsx'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function Root() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | 
        <Link to="/cart">Cart ({cartItems.length})</Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<App cartItems={cartItems} setCartItems={setCartItems} />}
        />

        <Route
          path="/cart"
          element={<Cart cartItems={cartItems} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>
)
