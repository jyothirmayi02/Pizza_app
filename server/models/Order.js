const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  ingredients:[
    {
      type: mongoose.Schema.Types.ObjectId,
      ref:"Ingredient"
    }
  ],

  totalPrice:Number,

  status:{
    type:String,
    enum:["Order Received","In Kitchen","Out for Delivery","Delivered"],
    default:"Order Received"
  }

},{timestamps:true});

module.exports = mongoose.model("Order", orderSchema);
