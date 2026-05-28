import { Router } from "express";
import { CartsMongoDAO } from "../dao/mongo/carts.dao.js";

const router = Router();
const cartsDAO = new CartsMongoDAO();

router.post("/", async (req, res) => {
  try {
    const cart = await cartsDAO.createCart();

    res.status(201).json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

router.get("/:cid", async (req, res) => {
  try {
    const cart = await cartsDAO.getCartById(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        message: "Cart not found"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

router.post("/:cid/products/:pid", async (req, res) => {
  try {
    const cart = await cartsDAO.getCartByIdRaw(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        message: "Cart not found"
      });
    }

    const productInCart = cart.products.find(
      item => item.product.toString() === req.params.pid
    );

    if (productInCart) {
      productInCart.quantity++;
    } else {
      cart.products.push({
        product: req.params.pid,
        quantity: 1
      });
    }

    await cart.save();

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const cart = await cartsDAO.getCartByIdRaw(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        message: "Cart not found"
      });
    }

    cart.products = cart.products.filter(
      item => item.product.toString() !== req.params.pid
    );

    await cart.save();

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

router.put("/:cid", async (req, res) => {
  try {
    const { products } = req.body;

    const cart = await cartsDAO.updateCart(req.params.cid, products);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        message: "Cart not found"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message
    });
  }
});

router.put("/:cid/products/:pid", async (req, res) => {
  try {
    const { quantity } = req.body;

    const cart = await cartsDAO.getCartByIdRaw(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        message: "Cart not found"
      });
    }

    const productInCart = cart.products.find(
      item => item.product.toString() === req.params.pid
    );

    if (!productInCart) {
      return res.status(404).json({
        status: "error",
        message: "Product not found in cart"
      });
    }

    productInCart.quantity = quantity;

    await cart.save();

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(400).json({
      status: "error",
      message: error.message
    });
  }
});

router.delete("/:cid", async (req, res) => {
  try {
    const cart = await cartsDAO.emptyCart(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: "error",
        message: "Cart not found"
      });
    }

    res.json({
      status: "success",
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message
    });
  }
});

export default router;