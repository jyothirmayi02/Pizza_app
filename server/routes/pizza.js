const router = require("express").Router();
const Ingredient = require("../models/Ingredient");


// Calculate pizza price
router.post("/build", async (req,res)=>{
  try{
    const { ingredients } = req.body;

    let total = 0;

    for(const id of ingredients){
      const item = await Ingredient.findById(id);
      if(item) total += item.price;
    }

    res.json({ totalPrice: total });

  }catch(err){
    res.status(500).json(err.message);
  }
});

module.exports = router;
