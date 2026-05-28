import { Router } from "express";
import { ProductModel } from "./models/product.model.js";
import { CartModel } from "./models/cart.model.js";

const router = Router();

router.get("/products", async (req, res) => {
  try {
    const { limit = 10, page = 1 } = req.query;

    const result = await ProductModel.paginate(
      {},
      {
        limit: Number(limit),
        page: Number(page),
        lean: true
      }
    );

    res.render("products", {
      products: result.docs,
      totalPages: result.totalPages,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage
    });

  } catch (error) {
    res.status(500).send("Error loading products");
  }
});

router.get("/products/:pid", async (req, res) => {
  try {
    const product = await ProductModel.findById(req.params.pid).lean();

    if (!product) {
      return res.status(404).send("Product not found");
    }

    res.render("productDetail", {
      product
    });

  } catch (error) {
    res.status(500).send("Error loading product");
  }
});

router.get("/carts/:cid", async (req, res) => {
  try {
    const cart = await CartModel.findById(req.params.cid)
      .populate("products.product")
      .lean();

    if (!cart) {
      return res.status(404).send("Cart not found");
    }

    res.render("cart", {
      cart
    });

  } catch (error) {
    res.status(500).send("Error loading cart");
  }
});

export default router;