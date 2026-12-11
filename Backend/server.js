import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);

import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();

//Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB Connected");
  })
  .catch((err) => {
    console.log("DB Error:", err.message);
  });

//Create a Schema
// const adminSchema = mongoose.Schema({
//   username: {
//     required: true,
//     type: String,
//     unique: true,
//   },
//   email: {
//     required: true,
//     type: String,
//     unique: true,
//   },
//   password: {
//     required: true,
//     type: String,
//   },
// });

// const admin = mongoose.model("admin", adminSchema);
//========================================================
//Category:

const categorySchema = mongoose.Schema({
  categoryname: {
    type: String,
    required: true,
  },
  img: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

const Category = mongoose.model("Category", categorySchema);

//==========================================
//Product:
const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    image: {
      type: String,
      required: true,
      unique: true,
    },
    stock: {
      required: true,
      type: Number,
    },
    price: {
      type: Number,
      required: true,
      unique: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
    },
  },
  { timestamp: true },
);

const Product = mongoose.model("Product", productSchema);

//==========================================

//===================================================

// const demo = {
//   username: "aastha27",
//   email: "aasthatilala@gmail.com",
//   password: "1234",
// };
// app.get("/create-admin", async (req, res) => {
//   const hashPassword = await bcrypt.hash(demo.password, 10);
//   await admin.create({
//     ...demo,
//     password: hashPassword,
//   });
//   res.json({
//     msg: "Admin Created",
//   });
// });

//Add Category:
// app.get("/addcat", async (req, res) => {
//   await Category.create({
//     categoryname: "Gift ",
//     img: "https://theme683-wholesale-store.myshopify.com/cdn…ruit_gift_box_1_377x356_crop_top.png?v=1557401525",
//     description: "Gift Cards and Tickets",
//   });

//   res.json({
//     msg: "Category Created",
//   })
// });

//=================================
//Get Categories:
app.get("/allcat", async (req, res) => {
  const categories = await Category.find();
  res.status(200).json({
    msg: "All Categories",
    categories,
  });
});

//=========================================
//Add product:
app.post("/addproduct", async (req, res) => {
  const productdata = await Product.create(req.body);
  console.log(productdata);
});


//========================
//Get Products:
app.get("/getproducts",async(req,res)=>{
  const allproducts=await Product.find().populate("category");
  res.json({
    msg:"All Products",
    allproducts
  })
})



app.listen(process.env.PORT, () => {
  console.log("Server Running");
});
