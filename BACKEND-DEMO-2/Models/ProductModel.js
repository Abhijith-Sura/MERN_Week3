import { Schema, model } from "mongoose";

const productSchema = new Schema({
  pid: {
    type: Number,
    required: [true, "pid is required"],
    minLength: [4, "Min length should be 3"]
  },
  productname: {
    type: String,
    required: [true, "productname is required"],
    minLength: [4, "Min length should be 4"],
    maxLength: [10, "Max length is exceeded"]
  },
  Price: {
    type: String,
    required: [true, "Price is required"]
  }
}, {
  strict: "throw"
});

export const ProductModel = model("product", productSchema);
