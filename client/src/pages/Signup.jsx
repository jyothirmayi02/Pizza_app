import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Signup(){

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async ()=>{
    try{
      await API.post("/auth/register",{name,email,password});
      alert("Signup success 🎉");
      navigate("/");
    }catch{
      alert("Signup failed ❌");
    }
  };

  return(
    <div className="container">
      <div className="card">
        <h1>🍕 Create Account</h1>

        <input placeholder="Name"
          onChange={e=>setName(e.target.value)}/>

        <input placeholder="Email"
          onChange={e=>setEmail(e.target.value)}/>

        <input type="password"
          placeholder="Password"
          onChange={e=>setPassword(e.target.value)}/>

        <button onClick={handleSignup}>Signup</button>

        <p>
          Already user? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}
