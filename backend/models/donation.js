const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
 {
  type:{type:String,enum:['cooked','raw'],required:true},

  city:String,
  state:String,

  lat:Number,
  lng:Number,

  mealType:String,
  peopleCount:Number,

  itemName:String,
  quantityKg:Number,

  status:{
   type:String,
   enum:['pending','accepted'],
   default:'pending'
  },

  donorId:{
   type:mongoose.Schema.Types.ObjectId,
   ref:"User"
  },

  acceptedBy:{
   type:mongoose.Schema.Types.ObjectId,
   ref:"User"
  }

 },
 {timestamps:true}
);

module.exports = mongoose.model("Donation", donationSchema);
