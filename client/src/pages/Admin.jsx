import { useEffect,useState } from "react";
import API from "../services/api";
import "./dashboard.css";

export default function Admin(){

  const [orders,setOrders]=useState([]);

  useEffect(()=>{
    fetchOrders();
  },[]);

  const fetchOrders=()=>{
    API.get("/orders")
      .then(res=>setOrders(res.data));
  };

  const updateStatus=(id,status)=>{
    API.put(`/orders/${id}`,{status})
      .then(()=>{
        alert("Status updated");
        fetchOrders();
      });
  };

  return(
    <div style={{padding:"30px"}}>
      <h1>👨‍🍳 Admin Panel</h1>

      {orders.map(o=>(
        <div key={o._id} className="order-card">

          <h3>₹{o.totalPrice}</h3>
          <p>User: {o.userId?.email}</p>
          <p>Status: {o.status}</p>

          <select
            onChange={(e)=>updateStatus(o._id,e.target.value)}
            value={o.status}
          >
            <option>Order Received</option>
            <option>In Kitchen</option>
            <option>Out for Delivery</option>
            <option>Delivered</option>
          </select>

        </div>
      ))}

    </div>
  );
}
