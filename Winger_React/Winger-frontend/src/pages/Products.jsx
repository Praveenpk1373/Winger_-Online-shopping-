import { useEffect, useState } from "react";
import axios from "axios";
import "./products.css";
import { useNavigate } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      alert("Already in cart");
      return;
    }

    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    axios.get("http://localhost:8080/products", {
      headers: {
        Authorization: "Bearer " + token
      }
    })
    .then(res => setProducts(res.data))
    .catch(err => console.log(err));

  }, []);

  return (
    <div className="container">
      <h2 className="title">Products</h2>

      <div className="product-grid">
        {products.map(p => (
          <div className="product-card" key={p.id}>
            <img src={p.imageUrl} alt={p.name} className="product-img" />
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <p className="price">₹ {p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;