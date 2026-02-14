const router = require("express").Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const Ingredient = require("../models/Ingredient");

// PLACE ORDER
router.post("/", auth, async(req,res)=>{
  try{
    const { ingredients, totalPrice } = req.body;

   for(const id of ingredients){

  const item = await Ingredient.findByIdAndUpdate(
    id,
    { $inc: { stock: -1 } },
    { new:true }
  );

  // 🚨 Low stock check
  if(item.stock < 20){
    console.log(`⚠️ LOW STOCK ALERT: ${item.name} only ${item.stock} left!`);
  }
}

    // 2️⃣ Create order
    const order = await Order.create({
      userId: req.user.id,
      ingredients,
      totalPrice
    });

    res.json(order);

  }catch(err){
    res.status(500).json(err.message);
  }
});


// PLACE ORDER
/*router.post("/", auth, async(req,res)=>{
  try{
    const { ingredients, totalPrice } = req.body;

    const order = await Order.create({
      userId: req.user.id,
      ingredients,
      totalPrice
    });

    res.json(order);

  }catch(err){
    res.status(500).json(err.message);
  }
});*/


// GET MY ORDERS
router.get("/my", auth, async(req,res)=>{
  const orders = await Order.find({userId:req.user.id})
    .populate("ingredients");

  res.json(orders);
});

router.get("/all", auth, admin, async(req,res)=>{
  const orders = await Order.find()
    .populate("ingredients")
    .populate("userId","email");

  res.json(orders);
});

router.put("/:id/status", auth, admin, async(req,res)=>{
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new:true }
  );




  res.json(order);
});


module.exports = router;
