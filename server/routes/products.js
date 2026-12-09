const express = require("express");
const router = express.Router();

const base = "https://dummyjson.com/products";

router.get("/", async (request, response) => {
  try {
    const apiResponse = await fetch(base);

    if (!apiResponse.ok) {
      console.log("Error, Invalid Response");
      return response.status(502).json({ error: "DummyJSON request failed" });
    }

    const data = await apiResponse.json();
    response.json(data);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.get("/search", async (request, response) => {
  try {
    const apiResponse = await fetch(`${base}/search?q=${encodeURIComponent(request.query.q)}`);

    if (!apiResponse.ok) {
      console.log("Error, Invalid Response");
      return response.status(502).json({ error: "DummyJSON request failed" });
    }

    const data = await apiResponse.json();
    response.json(data);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.get("/categories", async (request, response) => {
  try {
    const apiResponse = await fetch(`${base}/categories`);

    if (!apiResponse.ok) {
      console.log("Error, Invalid Response");
      return response.status(502).json({ error: "DummyJSON request failed" });
    }

    const data = await apiResponse.json();
    response.json(data);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.get("/category/:slug", async (request, response) => {
  try {
    const slug = encodeURIComponent(request.params.slug);
    const apiResponse = await fetch(`${base}/category/${slug}`);

    if (!apiResponse.ok) {
      console.log("Error, Invalid Response");
      return response.status(502).json({ error: "DummyJSON request failed" });
    }

    const data = await apiResponse.json();
    response.json(data);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

router.get("/:id", async (request, response) => {
  try {
    const id = encodeURIComponent(request.params.id);
    const apiResponse = await fetch(`${base}/${id}`);

    if (apiResponse.status === 404) {
      return response.status(404).json({ error: "Product not found" });
    }

    if (!apiResponse.ok) {
      console.log("Error, Invalid Response");
      return response.status(502).json({ error: "DummyJSON request failed" });
    }

    const data = await apiResponse.json();
    response.json(data);
  } catch (e) {
    console.log("Error Found", e);
    response.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
