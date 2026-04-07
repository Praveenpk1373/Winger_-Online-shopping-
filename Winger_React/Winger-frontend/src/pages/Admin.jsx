import { useState, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./admin.css"

function Admin() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [editId, setEditId] = useState(null);
  const navigate = useNavigate();

    useEffect(() => {
    const role = localStorage.getItem("role");

    if (!role ||role !== "ADMIN") {
        navigate("/");
    }
    }, [navigate]);

  useEffect(() => {
    axios.get("http://localhost:8080/products")
      .then(res => setProducts(res.data));
  }, []);

  useEffect(() => {
  axios.get("http://localhost:8080/api/orders")
    .then(res => setOrders(res.data));
}, []);

  const addProduct = () => {
    axios.post("http://localhost:8080/products", {
      name,
      price,
      imageUrl,
      description
    })
    .then(() => {
      alert("Product added");
      setName("");
      setPrice("");
      setImageUrl("");
      setDescription("");

      return axios.get("http://localhost:8080/products");
    })
    .then(res => setProducts(res.data))
    .catch(() => alert("Error"));
  };

  const deleteProduct = (id) => {
    axios.delete(`http://localhost:8080/products/${id}`)
      .then(() => {
        setProducts(products.filter(p => p.id !== id));
      });
  };

    const completeOrder = (id) => {
    axios.put(`http://localhost:8080/api/orders/complete/${id}`)
        .then(() => {
        setOrders(orders.map(o =>
            o.id === id ? { ...o, status: "COMPLETED" } : o
        ));
        });
    };

    const deleteOrder = (id) => {
    axios.delete(`http://localhost:8080/api/orders/${id}`)
        .then(() => {
        setOrders(orders.filter(o => o.id !== id));
        });
    };

    const editProduct = (p) => {
    setName(p.name);
    setPrice(p.price);
    setImageUrl(p.imageUrl);
    setDescription(p.description);
    };

    const updateProduct = () => {
  axios.put(`http://localhost:8080/products/${editId}`, {
    name,
    price,
    imageUrl,
    description
  })
  .then(() => {
    alert("Product updated");

    return axios.get("http://localhost:8080/products");
  })
  .then(res => setProducts(res.data));
};

  return (
  <div style={{ padding: "20px" }}>

    <h2>Admin Dashboard</h2>

    <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} /><br/><br/>
    <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} /><br/><br/>
    <input placeholder="Image URL" value={imageUrl} onChange={e => setImageUrl(e.target.value)} /><br/><br/>
    <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} /><br/><br/>

    {editId ? (
    <button onClick={updateProduct}>Update Product</button>
    ) : (
    <button onClick={addProduct}>Add Product</button>
    )}

    <hr />

    <h3>Products</h3>

    <div className="admin-products">
    {products.map(p => (
        <div key={p.id} className="admin-card">
        <img src={p.imageUrl} style={{width:"100%", height:"100px"}} />
        <p>{p.name}</p>
        <button onClick={() => deleteProduct(p.id)}>Delete</button>
        <button onClick={() => editProduct(p)}>Edit</button>
        </div>
    ))}
    </div>

    <hr />

    <h2>Orders</h2>

    {orders.map(o => (
      <div key={o.id} style={{border:"1px solid black", margin:"10px", padding:"10px"}}>
        <p><b>ID:</b> {o.id}</p>
        <p><b>Total:</b> ₹ {o.totalAmount}</p>
        <p><b>Status:</b> {o.status}</p>

        <button onClick={() => completeOrder(o.id)}>Complete</button>
        <button onClick={() => deleteOrder(o.id)}>Delete</button>
      </div>
    ))}
    {orders.length === 0 && <p>No orders found</p>}

  </div>
);
}

export default Admin;