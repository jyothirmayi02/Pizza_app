const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type:String, required:true },
  email: { type:String, unique:true, required:true },
  password: { type:String, required:true },
  role: { type:String, enum:["user","admin"], default:"user" },
  verified: { type:Boolean, default:true } // keep true for now (email verify later)
},{timestamps:true});

module.exports = mongoose.model("User", userSchema);
