import mongoose from "mongoose";

const product = new mongoose.Schema({
    name: String,
    quantity: Number,
    code: Number,
    price: Number,
    category: String
});

export default mongoose.model("Product", product);