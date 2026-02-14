const router = require("express").Router();

// Fake Razorpay order creation
router.post("/create-order",(req,res)=>{
  const { amount } = req.body;

  res.json({
    id: "fake_order_" + Date.now(),
    amount: amount * 100,
    currency: "INR"
  });
});

module.exports = router;
