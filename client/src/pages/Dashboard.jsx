import { useEffect,useState } from "react";
import API from "../services/api";
import "./dashboard.css";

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
  const [orders,setOrders]=useState([]);

useEffect(()=>{
  API.get("/orders/my")
    .then(res=>setOrders(res.data));
},[]);

  const checkout = async()=>{

  try{

    const ids = cart.map(i=>i._id);

    console.log("Sending IDs:", ids);

    await API.post("/orders",{
      ingredients: ids,
      totalPrice: total
    });

    alert("Order placed!");

    setCart([]);

  }catch(err){
    console.log(err.response?.data || err);
    alert("Order failed");
  }
};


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
          ) : (
            cart.map((c,i)=>(
              <p key={i}>
                {c.name} ₹{c.price}
                <button
                  className="remove-btn"
                  onClick={()=>removeItem(i)}>
                  X
                </button>
              </p>
            ))
          )}

          <h3>Total ₹{total}</h3>

          <button className="checkout" onClick={checkout}>
            Checkout
          </button>
        </div>
      )}

    </div>
  );
}
