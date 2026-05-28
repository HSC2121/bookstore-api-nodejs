export const validateProduct = (req, res, next) => {
    const {
      title,
      description,
      code,
      price,
      stock,
      category
    } = req.body;
  
    if (!title || !description || !code || !price || stock === undefined || !category) {
      return res.status(400).json({
        status: "error",
        message: "Missing required product fields"
      });
    }
  
    next();
  };