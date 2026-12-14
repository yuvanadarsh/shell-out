const mongoose = require("mongoose");

const ordersSchema = new mongoose.Schema({
  cartId: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  items: {
    type: Array,
    default: [],
  },
  total: {
    type: Number,
    required: true,
  },
  orderedAt: {
    type: Date,
    default: () => Date.now(),
    immutable: true,
  },
});

const Order = mongoose.model("Order", ordersSchema);
module.exports = Order;
