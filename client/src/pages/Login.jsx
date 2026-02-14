import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Login(){

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async ()=>{
    try{
      const res = await API.post("/auth/login",{email,password});
      localStorage.setItem("token",res.data.token);

      alert("Login successful 🎉");
      navigate("/dashboard");
    }catch{
      alert("Invalid credentials ❌");
    }
  };

  return(
    <div className="container">
      <div className="card">
        <h1>🍕 Pizza Palace</h1>

        <input placeholder="Email"
          onChange={e=>setEmail(e.target.value)}/>

        <input type="password"
          placeholder="Password"
          onChange={e=>setPassword(e.target.value)}/>

        <button onClick={handleLogin}>Login</button>

        <p>
          Not a user? <Link to="/signup">Signup</Link>
        </p>
      </div>
    </div>
  );
}
