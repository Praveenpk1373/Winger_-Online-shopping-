import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    axios.get("http://localhost:8080/api/orders", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
    .then(res => setOrders(res.data))
    .catch(err => console.log(err));

  }, []);

  return (
    <div className="orders-container">
      <h2>Your Orders</h2>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map(order => (
        <div key={order.id} className="order-card">

          <h3>Order ID: {order.id}</h3>
          <p><b>Total:</b> ₹ {order.totalAmount}</p>
          <p><b>Address:</b> {order.address}</p>
          <p><b>Phone:</b> {order.phone}</p>
          <p><b>Date:</b> {order.createdAt}</p>
          <p><b>Status:</b> {order.status}</p>

          <div className="order-items">
            <h4>Items:</h4>

            {order.items && order.items.map((item, index) => (
              <div key={index} className="order-item">
                
                <img 
                  src={item.imageUrl} 
                  alt={item.productName}
                />

                <div>
                  <p>{item.productName}</p>
                  <p>₹ {item.price}</p>
                </div>

              </div>
            ))}

          </div>
        </div>
      ))}

    </div>
  );
}

export default Orders;