import { ProductModel } from "../../models/product.model.js";

export class ProductsMongoDAO {
  async getProducts(filter, options) {
    return await ProductModel.paginate(filter, options);
  }

  async getProductById(pid) {
    return await ProductModel.findById(pid);
  }

  async createProduct(productData) {
    return await ProductModel.create(productData);
  }

  async updateProduct(pid, productData) {
    delete productData._id;

    return await ProductModel.findByIdAndUpdate(
      pid,
      productData,
      { new: true }
    );
  }

  async deleteProduct(pid) {
    return await ProductModel.findByIdAndDelete(pid);
  }

  async getAllProductsLean() {
    return await ProductModel.find().lean();
  }
}