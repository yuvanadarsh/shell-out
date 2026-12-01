"use strict";

const express = require("express");
const app = express();
const portNumber = process.env.PORT || 3000;

app.get("/api/hello", (request, response) => {
  response.json({ message: "Hello from Shell Out" });
});

app.listen(portNumber, () => {
  console.log(`Server running: http://localhost:${portNumber}/api/hello`);
});
