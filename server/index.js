"use strict";

require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productsRouter = require("./routes/products");

const app = express();
const portNumber = process.env.PORT || 3000;
const cartRouter = require("./routes/cart");
const ordersRouter = require("./routes/orders");

app.use(express.json());

app.get("/api/hello", (request, response) => {
  response.json({ message: "Hello from Shell Out" });
});

app.use("/api/products", productsRouter);
app.use("/api/cart", cartRouter);
app.use("/api/orders", ordersRouter);

const path = require("path");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
    console.log("Connected to MongoDB");

    app.listen(portNumber, () => {
      console.log(`Server running: http://localhost:${portNumber}/api/hello`);
    });
  } catch (e) {
    console.log("Could not connect to MongoDB:", e.message);
    process.exit(1);
  }
})();
