import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axiosConfig";

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const userId = "test-user";

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await api.get(`/cart/${userId}`);
        setCart(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCart();
  }, []);

  if (!cart) return <div><Navbar /><p>Loading cart...</p></div>;

  return (
    <div className="container py-5">
      <Navbar />
      <h2 className="mb-4">🛒 My Cart</h2>
      {cart.products.length === 0 ? <p>Your cart is empty.</p> :
        <div className="row">
          {cart.products.map((item) => (
            <div key={item.productId} className="col-md-6 mb-3">
              <div className="card p-3 d-flex flex-row align-items-center shadow-sm">
                <img src={item.image} alt={item.name} style={{ width: "100px", height: "100px", objectFit: "cover" }} className="me-3"/>
                <div>
                  <h5>{item.name}</h5>
                  <p>Quantity: {item.quantity}</p>
                  <p>Price: ₹{item.price}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      }
    </div>
  );
};

export default CartPage;
