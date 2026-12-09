"use strict";

const express = require("express");
const productsRouter = require("./routes/products");

const app = express();
const portNumber = process.env.PORT || 3000;

app.use(express.json());

app.get("/api/hello", (request, response) => {
  response.json({ message: "Hello from Shell Out" });
});

app.use("/api/products", productsRouter);

app.listen(portNumber, () => {
  console.log(`Server running: http://localhost:${portNumber}/api/hello`);
});
