import { CartModel } from "../../models/cart.model.js";

export class CartsMongoDAO {
  async createCart() {
    return await CartModel.create({ products: [] });
  }

  async getCartById(cid) {
    return await CartModel.findById(cid).populate("products.product");
  }

  async getCartByIdRaw(cid) {
    return await CartModel.findById(cid);
  }

  async updateCart(cid, products) {
    return await CartModel.findByIdAndUpdate(
      cid,
      { products },
      { new: true }
    );
  }

  async emptyCart(cid) {
    return await CartModel.findByIdAndUpdate(
      cid,
      { products: [] },
      { new: true }
    );
  }
}