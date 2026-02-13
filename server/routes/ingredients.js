const router = require("express").Router();
const Ingredient = require("../models/Ingredient");
const auth = require("../middleware/auth");


// ADD ingredient (Admin later)
router.post("/", async(req,res)=>{
  try{
    const item = await Ingredient.create(req.body);
    res.json(item);
  }catch(err){
    res.status(500).json(err.message);
  }
});


// GET all ingredients (User)
router.get("/", async(req,res)=>{
  const items = await Ingredient.find();
  res.json(items);
});

module.exports = router;
