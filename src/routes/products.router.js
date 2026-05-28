import { Router } from "express";
import { ProductsMongoDAO } from "../dao/mongo/products.dao.js";
import { io } from "../app.js";
import { validateProduct } from "../middlewares/validateProduct.middleware.js";

const router = Router();
const productsDAO = new ProductsMongoDAO();

router.get("/", async (req, res) => {
  try {
    const { limit = 10, page = 1, query, sort } = req.query;

    const filter = {};

    if (query) {
      if (query === "available") filter.status = true;
      else if (query === "unavailable") filter.status = false;
      else filter.category = query;
    }

    const options = {
      limit: Number(limit),
      page: Number(page),
      lean: true
    };

    if (sort === "asc") options.sort = { price: 1 };
    if (sort === "desc") options.sort = { price: -1 };

    const result = await productsDAO.getProducts(filter, options);

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}` : null,
      nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}` : null
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

router.get("/:pid", async (req, res) => {
  try {
    const product = await productsDAO.getProductById(req.params.pid);

    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found"
      });
    }

    res.json({
      status: "success",
      payload: product
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

router.post("/", validateProduct, async (req, res) => {
  try {
    const product = await productsDAO.createProduct(req.body);

    const products = await productsDAO.getAllProductsLean();
    io.emit("productsUpdated", products);

    res.status(201).json({
      status: "success",
      payload: product
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message
    });
  }
});

router.put("/:pid", async (req, res) => {
  try {
    const product = await productsDAO.updateProduct(req.params.pid, req.body);

    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found"
      });
    }

    const products = await productsDAO.getAllProductsLean();
    io.emit("productsUpdated", products);

    res.json({
      status: "success",
      payload: product
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message
    });
  }
});

router.delete("/:pid", async (req, res) => {
  try {
    const product = await productsDAO.deleteProduct(req.params.pid);

    if (!product) {
      return res.status(404).json({
        status: "error",
        message: "Product not found"
      });
    }

    const products = await productsDAO.getAllProductsLean();
    io.emit("productsUpdated", products);

    res.json({
      status: "success",
      message: "Product deleted"
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

export default router;