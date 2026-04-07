import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./cart.css";

function Cart() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const navigate = useNavigate();

  const removeFromCart = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    if (!address || !phone) {
      alert("Please fill address and phone");
      return;
    }

    const orderData = {
      totalAmount: total,
      address: address,
      phone: phone,
      items: cart.map(item => ({
        productName: item.name,
        price: item.price,
        imageUrl: item.imageUrl
      }))
    };

    axios.post("http://localhost:8080/api/orders", orderData, {
      headers: {
        Authorization: "Bearer " + token
      }
    })
    .then(() => {
      alert("Order placed successfully");
      localStorage.removeItem("cart");
      setCart([]);
      setAddress("");
      setPhone("");
    })
    .catch(() => alert("Order failed"));
  };

  return (
    <div className="cart-container">
      <h2>Cart</h2>

      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map(item => (
        <div className="cart-item" key={item.id}>
          
          <img 
            src={item.imageUrl} 
            alt={item.name} 
            className="cart-img"
          />

          <div>
            <h3>{item.name}</h3>
            <p>₹ {item.price}</p>
            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3>Total: ₹ {total}</h3>

      <div className="delivery-box">
        <h3>Delivery Details</h3>

        <input
          placeholder="Enter Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <input
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      <button className="checkout-btn" onClick={placeOrder}>
        Checkout
      </button>
    </div>
  );
}

export default Cart;