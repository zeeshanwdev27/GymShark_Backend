import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  image: {
    type: String, 
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  sizeType: {
    type: String,
  },
  size: {
    type: String,
    enum: ["XS", "S", "M", "L", "XL", "XXL", "3XL"],
    default: "M",
  },
  color: {
    type: String,
    enum: [
      "Black",
      "Grey",
      "Blue",
      "White",
      "Green",
      "Brown",
      "Pink",
      "Purple",
      "Red",
      "Yellow",
    ],
    default: "Black",
  },
  price: {
    type: Number,
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  quantity: {
    type: Number,
    default: 1,
  },
  shipping: {
    type: Number,
    default: 0,
  },
  total: {
    type: Number,
  },
},
{timestamps: true});


const Product = mongoose.model("Product", productSchema);
export default Product;
