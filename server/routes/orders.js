const express = require("express");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const router = express.Router();

router.post("/", async (request, response) => {
  try {
    const { cartId, name, email, address } = request.body;

    if (!cartId || !name || !email || !address) {
      return response.status(400).json({ error: "Please fill in all fields" });
    }

    const carts = await Cart.find({ cartId: cartId });
    if (carts.length === 0 || carts[0].items.length === 0) {
      return response.status(400).json({ error: "Your cart is empty" });
    }

    const items = carts[0].items;
    let total = 0;
    items.forEach((item) => {
      total += item.price * item.quantity;
    });

    const order = await Order.create({
      cartId: cartId,
      name: name,
      email: email,
      address: address,
      items: items,
      total: total,
    });

    await Cart.deleteMany({ cartId: cartId });

    response.json(order);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.get("/:cartId", async (request, response) => {
  try {
    const orders = await Order.find({ cartId: request.params.cartId });
    response.json(orders.reverse());
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
