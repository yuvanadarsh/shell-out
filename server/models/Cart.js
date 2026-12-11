const mongoose = require("mongoose");

const cartsSchema = new mongoose.Schema({
  cartId: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    default: [],
  },
});

const Cart = mongoose.model("Cart", cartsSchema);
module.exports = Cart;
