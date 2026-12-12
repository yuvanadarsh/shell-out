const express = require("express");
const Cart = require("../models/Cart");
const router = express.Router();

const productsBase = "https://dummyjson.com/products";

router.get("/:cartId", async (request, response) => {
  try {
    const carts = await Cart.find({ cartId: request.params.cartId });

    if (carts.length === 0) {
      return response.json({ cartId: request.params.cartId, items: [] });
    }

    response.json(carts[0]);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.post("/:cartId/items", async (request, response) => {
  try {
    const productId = Number(request.body.productId);
    const quantity = Number(request.body.quantity) || 1;

    const apiResponse = await fetch(`${productsBase}/${productId}`);
    if (!apiResponse.ok) {
      return response.status(404).json({ error: "Product not found" });
    }
    const product = await apiResponse.json();

    const carts = await Cart.find({ cartId: request.params.cartId });

    if (carts.length === 0) {
      const newCart = await Cart.create({
        cartId: request.params.cartId,
        items: [
          {
            productId: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: quantity,
          },
        ],
      });
      return response.json(newCart);
    }

    const cart = carts[0];
    const alreadyInCart = cart.items.find((item) => item.productId === product.id);

    if (alreadyInCart) {
      cart.items = cart.items.map((item) => (item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item));
    } else {
      cart.items = [
        ...cart.items,
        {
          productId: product.id,
          title: product.title,
          price: product.price,
          thumbnail: product.thumbnail,
          quantity: quantity,
        },
      ];
    }

    await cart.save();
    response.json(cart);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.put("/:cartId/items/:productId", async (request, response) => {
  try {
    const productId = Number(request.params.productId);
    const quantity = Number(request.body.quantity);

    const carts = await Cart.find({ cartId: request.params.cartId });
    if (carts.length === 0) {
      return response.status(404).json({ error: "Cart not found" });
    }

    const cart = carts[0];

    if (quantity <= 0) {
      cart.items = cart.items.filter((item) => item.productId !== productId);
    } else {
      cart.items = cart.items.map((item) => (item.productId === productId ? { ...item, quantity: quantity } : item));
    }

    await cart.save();
    response.json(cart);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.delete("/:cartId/items/:productId", async (request, response) => {
  try {
    const productId = Number(request.params.productId);

    const carts = await Cart.find({ cartId: request.params.cartId });
    if (carts.length === 0) {
      return response.status(404).json({ error: "Cart not found" });
    }

    const cart = carts[0];
    cart.items = cart.items.filter((item) => item.productId !== productId);

    await cart.save();
    response.json(cart);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.delete("/:cartId", async (request, response) => {
  try {
    await Cart.deleteMany({ cartId: request.params.cartId });
    response.json({ cartId: request.params.cartId, items: [] });
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
