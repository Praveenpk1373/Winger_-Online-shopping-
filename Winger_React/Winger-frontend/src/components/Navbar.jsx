import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    alert("Logged out");
    navigate("/login");
  };

  return (
    <nav className="nav">
      <h2>WINGER</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/orders">Orders</Link>
        {localStorage.getItem("role") === "ADMIN" && (
        <Link to="/admin">Admin</Link>
        )}

        <div className="dropdown">
          <button onClick={() => setOpen(!open)}>Account ⬇</button>

          {open && (
            <div className="dropdown-menu">

              {!token ? (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/register">Signup</Link>
                </>
              ) : (
                <>
                  <button onClick={logout}>Logout</button>
                </>
              )}

            </div>
          )}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;