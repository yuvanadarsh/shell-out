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

// Serve the built React app: had to research how to do this
// Source: https://www.digitalocean.com/community/tutorials/nodejs-how-to-use__dirname
const distPath = path.join(__dirname, "../client/dist");
app.use(express.static(distPath));

// random url routes to main page
app.get("/{*splat}", (request, response) => {
  response.sendFile(path.join(distPath, "index.html"));
});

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
