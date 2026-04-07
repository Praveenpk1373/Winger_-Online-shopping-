import { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    axios.post("http://localhost:8080/api/auth/register", {
      name,
      email,
      password
    }).then(() => {
      alert("Registered Successfully");
    }).catch(() => {
      alert("Error registering");
    });
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>
      <h2>Sign Up</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} /><br/><br/>
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} /><br/><br/>
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} /><br/><br/>

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;