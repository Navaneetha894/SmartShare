require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Donation = require('./models/donation');
const User = require('./models/User');
const sendEmail = require('./utils/sendEmail');

const app = express();

app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

// AUTH
const auth = (req, res, next) => {
 const header = req.headers.authorization || '';
 const token = header.split(' ')[1];

 if (!token) return res.status(401).json({ message: 'No token provided' });

 jwt.verify(token, JWT_SECRET, (err, decoded) => {
  if (err) return res.status(401).json({ message: 'Invalid token' });
  req.userId = decoded.userId;
  req.userRole = decoded.role;
  next();
 });
};

app.get('/', (req, res) => res.send('SmartShare API running'));

// REGISTER
app.post('/api/auth/register', async (req, res) => {
 try {
  const { name,email,password,role } = req.body;

  const existing = await User.findOne({ email });
  if(existing) return res.status(400).json({message:"Email exists"});

  const hashed = await bcrypt.hash(password,10);

  const user = await User.create({
   name,
   email,
   password:hashed,
   role: role==="ngo"?"ngo":"donor"
  });

  const token = jwt.sign({userId:user._id,role:user.role},JWT_SECRET);

  res.json({token,user});
 } catch {
  res.status(500).json({message:"Register error"});
 }
});

// LOGIN
app.post('/api/auth/login', async (req,res)=>{
 try{
  const user = await User.findOne({email:req.body.email});
  if(!user) return res.status(400).json({message:"Invalid"});

  const ok = await bcrypt.compare(req.body.password,user.password);
  if(!ok) return res.status(400).json({message:"Invalid"});

  const token = jwt.sign({userId:user._id,role:user.role},JWT_SECRET);
  res.json({token,user});
 }catch{
  res.status(500).json({message:"Login error"});
 }
});

// COOKED
app.post('/api/donations/cooked', auth, async(req,res)=>{
 try{
  const donation = await Donation.create({
   type:"cooked",
   mealType:req.body.mealType,
   peopleCount:req.body.peopleCount,
   city:req.body.city,
   state:req.body.state,
   lat:req.body.lat,
   lng:req.body.lng,
   donorId:req.userId
  });
  res.json(donation);
 }catch{
  res.status(500).json({message:"Cooked error"});
 }
});

// RAW
app.post('/api/donations/raw', auth, async(req,res)=>{
 try{
  const donation = await Donation.create({
   type:"raw",
   itemName:req.body.itemName,
   quantityKg:req.body.quantityKg,
   city:req.body.city,
   state:req.body.state,
   lat:req.body.lat,
   lng:req.body.lng,
   donorId:req.userId
  });
  res.json(donation);
 }catch{
  res.status(500).json({message:"Raw error"});
 }
});

// DONATIONS
app.get('/api/donations', async(req,res)=>{
 const donations = await Donation.find();
 res.json(donations);
});

// ADMIN STATS
app.get('/api/admin/stats', auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);

 const users=await User.countDocuments();
 const ngos=await User.countDocuments({role:"ngo"});
 const donations=await Donation.countDocuments();

 res.json({users,ngos,donations});
});

// ADMIN USERS
app.get('/api/admin/users', auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);
 res.json(await User.find());
});

// ADMIN DONATIONS
app.get('/api/admin/donations', auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);
 res.json(await Donation.find());
});

// ADMIN DONORS
app.get('/api/admin/donors', auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);
 res.json(await User.find({role:"donor"}));
});

// ADMIN NGOS
app.get('/api/admin/ngos', auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);
 res.json(await User.find({role:"ngo"}));
});

// DELETE USER
app.delete('/api/admin/user/:id', auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);
 await User.findByIdAndDelete(req.params.id);
 res.json({message:"Deleted"});
});

// DONOR HISTORY
app.get("/api/history/donor", auth, async(req,res)=>{
 if(req.userRole!=="donor") return res.sendStatus(403);

 const donations = await Donation.find({donorId:req.userId})
 .populate("acceptedBy","name email")
 .sort({createdAt:-1});

 res.json(donations);
});


// NGO HISTORY
app.get("/api/history/ngo", auth, async(req,res)=>{
 if(req.userRole!=="ngo") return res.sendStatus(403);

 const donations = await Donation.find({acceptedBy:req.userId})
 .populate("donorId","name email")
 .sort({createdAt:-1});

 res.json(donations);
});


// ADMIN DONOR HISTORY
app.get("/api/admin/history/donor/:id", auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);

 const donations = await Donation.find({donorId:req.params.id})
 .populate("acceptedBy","name email")
 .sort({createdAt:-1});

 res.json(donations);
});

// ADMIN NGO HISTORY
app.get("/api/admin/history/ngo/:id", auth, async(req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);

 const donations = await Donation.find({acceptedBy:req.params.id})
 .populate("donorId","name email")
 .sort({createdAt:-1});

 res.json(donations);
});


// ACCEPT + EMAIL
app.patch('/api/donations/:id/accept', auth, async(req,res)=>{
 try{
  if(req.userRole!=="ngo") return res.sendStatus(403);

  const donation = await Donation.findByIdAndUpdate(
   req.params.id,
   {status:"accepted",acceptedBy:req.userId},
   {new:true}
  );

  const mapLink=`https://www.google.com/maps?q=${donation.lat},${donation.lng}`;

  const donor=await User.findById(donation.donorId);
  const ngo=await User.findById(req.userId);

  if(donor && ngo){
    // EMAIL TO DONOR
   await sendEmail(
     donor.email,
     "Donation Accepted",
`Hello ${donor.name},

Good news! Your donation has been accepted.

NGO Details:
Name: ${ngo.name}
Email: ${ngo.email}

They will contact you shortly for pickup.

Thank you for your kindness.`
   );
      // EMAIL TO NGO
   await sendEmail(
     ngo.email,
     "Pickup Details",
`Hello ${ngo.name},

Donation ready for pickup

Donor Details:
Name: ${donor.name}
Email: ${donor.email}

Food Type: ${donation.type}
City: ${donation.city}

Pickup Location:
${mapLink}`
   );

  }

  res.json(donation);
 }catch(err){
  console.log(err);
  res.status(500).json({message:"Accept error"});
 }
});

//prediction
const fs = require("fs");

// EXPORT DONATIONS TO CSV
app.get("/api/export", async (req,res)=>{
 const donations = await Donation.find();

 let csv="day,quantity\n";

 donations.forEach((d,i)=>{
  csv += `${i+1},${d.peopleCount || 5}\n`;
 });

 fs.writeFileSync("donations.csv",csv);

 res.send("CSV created");
});
//http://localhost:5000/api/export

//charts data
app.get("/api/admin/donation-trend", auth, async (req,res)=>{
 if(req.userRole!=="admin") return res.sendStatus(403);

 const donations = await Donation.find();

 const map = {};

 donations.forEach(d=>{
  const day = d.createdAt.toISOString().split("T")[0];
  map[day] = (map[day] || 0) + (d.peopleCount || 5);
 });

 const result = Object.keys(map).map(k=>({
  day:k,
  total:map[k]
 }));

 res.json(result);
});



mongoose.connect(process.env.MONGO_URI)
.then(()=>{
 console.log("Mongo connected");
 app.listen(5000,()=>console.log("Server started"));
});
