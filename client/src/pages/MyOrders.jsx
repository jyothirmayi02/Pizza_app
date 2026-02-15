import { useEffect, useState } from "react";
import API from "../services/api";
import "./dashboard.css";

import "./dashboard.css";

/* ✅ ADD HERE */
const pizzaImages = {
  "Thin Crust":
    "https://images.unsplash.com/photo-1601924582975-7e8a5f9c8b3a",

  "Cheese Burst":
    "https://images.unsplash.com/photo-1594007654729-407eedc4be65",

  "Farmhouse":
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",

  "Veggie Delight":
    "https://images.unsplash.com/photo-1548365328-9f547fb0953d"
};

export default function MyOrders(){

  const [orders,setOrders] = useState([]);
  const [openTrack,setOpenTrack] = useState(null);

  useEffect(()=>{
    API.get("/orders/my")
      .then(res=>setOrders(res.data));
  },[]);

  const steps=[
    "Order Received",
    "In Kitchen",
    "Out for Delivery",
    "Delivered"
  ];

  return(
  <div style={{padding:"30px"}}>
    <h1>📦 My Orders</h1>

    <div className="orders-container">

      {orders.map(o=>(
        <div key={o._id} className="order-card">

          {/* HEADER */}
          <div className="order-header">
            <h3>₹{o.totalPrice}</h3>
            <span>{o.status}</span>
          </div>

          {/* ITEMS */}
          <div className="order-items">
            <b>Items:</b>
            {o.ingredients?.map((i,idx)=>(
              <div key={idx} style={{display:"flex",gap:"10px"}}>
    <img
      src={
        pizzaImages[i.name] ||
        "https://via.placeholder.com/60"
      }
      alt=""
      style={{
        width:"60px",
        height:"60px",
        objectFit:"cover",
        borderRadius:"8px"
      }}
    />
    <p>{i.name}</p>
  </div>
            ))}
          </div>

          {/* TRACK BUTTON */}
          <button
            className="track-btn"
            onClick={()=>setOpenTrack(
              openTrack===o._id ? null : o._id
            )}
          >
            📍 Track Order
          </button>

          {/* TRACK FLOW */}
          {openTrack===o._id && (
            <div className="status-bar">
              {steps.map(s=>(
                <div
                  key={s}
                  className={`step ${
                    steps.indexOf(s)<=steps.indexOf(o.status)
                    ? "active":""
                  }`}
                >
                  {s}
                </div>
              ))}
            </div>
          )}

        </div>
      ))}

    </div>

  </div>
);

}
