import { useEffect,useState } from "react";
import API from "../services/api";
import "./dashboard.css";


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
export default function Dashboard(){

  const [items,setItems]=useState([]);
  const [cart,setCart]=useState([]);
  const [showCart,setShowCart]=useState(false);

  useEffect(()=>{
    API.get("/ingredients")
      .then(res=>setItems(res.data));
  },[]);

  // ADD
  const addToCart=(item)=>{
    setCart([...cart,item]);
  };

  // REMOVE
  const removeItem=(index)=>{
    const updated=[...cart];
    updated.splice(index,1);
    setCart(updated);
  };

  const total=cart.reduce((sum,i)=>sum+i.price,0);
  const [orders,setOrders] = useState([]);

useEffect(()=>{
  API.get("/orders/my")
    .then(res=>{
      console.log("Orders:",res.data);
      setOrders(res.data);
    })
    .catch(err=>console.log(err));
},[]);


const checkout = async ()=>{
  try{
    const ingredientIds = cart.map(i=>i._id);

    await API.post("/orders",{
      ingredients: ingredientIds,
      totalPrice: total
    });

    alert("✅ Order placed!");

    setCart([]);
    setShowCart(false);

  }catch(err){
    alert("Login required or error placing order");
  }
};

  return(
    <div className="dashboard">

      <h1>🍕 Pizza Dashboard</h1>

      

      {/* CART BUTTON */}
      <div className="cart-btn" onClick={()=>setShowCart(!showCart)}>
        🛒
        {cart.length>0 && <span className="badge">{cart.length}</span>}
      </div>



      {/* GRID */}
      <div className="grid">
        {items.map(i=>(
          <div key={i._id} className="pizza-card">
            <img
  src={
    pizzaImages[i.name] ||
    "https://via.placeholder.com/150"
  }
  alt={i.name}
  style={{
    width:"100%",
    height:"150px",
    objectFit:"cover",
    borderRadius:"10px"
  }}
/>

            <h3>{i.name}</h3>
            <p>₹{i.price}</p>
            <p>Stock: {i.stock}</p>
            <button onClick={()=>addToCart(i)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* CART PANEL */}
      {showCart && (
  <div className="cart-panel">
    <h2>🛒 Your Cart</h2>

    {cart.length===0 ? (
      <p>Cart empty</p>
    ):(
      cart.map((c,i)=>(
        <div
          key={i}
          style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            marginBottom:"10px"
          }}
        >
          <span>
            {c.name} — ₹{c.price}
          </span>

          <button
            className="remove-btn"
            onClick={()=>removeItem(i)}
          >
            ❌
          </button>
        </div>
      ))
    )}

    <h3>Total ₹{total}</h3>

    <button
      className="checkout"
      onClick={checkout}
    >
      Checkout 💳
    </button>
  </div>
)}

      <button
      className="orders-btn"
  onClick={()=>window.location.href="/my-orders"}
>
  📦 My Orders
</button>

      <button
  className="logout-btn"
  onClick={()=>{
    localStorage.removeItem("token");
    window.location.href="/";
  }}
>
  Logout
</button>


    </div>
  );
}
