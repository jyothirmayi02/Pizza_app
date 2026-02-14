require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const auth = require("./middleware/auth");
const ingredientRoutes = require("./routes/ingredients");
const pizzaRoutes = require("./routes/pizza");
const orderRoutes = require("./routes/orders");
const paymentRoutes = require("./routes/payment");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/ingredients", ingredientRoutes);
app.use("/api/pizza", pizzaRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);

app.get("/", (req,res)=>{
  res.send("API Running");
});

app.get("/api/test", auth, (req,res)=>{
  res.json({
    msg:"Protected data",
    user:req.user
  });
});
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

const PORT = 5000;
app.listen(PORT, ()=>console.log(`Server running on ${PORT}`));
