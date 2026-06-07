import Product from "../models/Product.js";

export const createProduct = async (
  req,
  res,
  next
) => {
  try {
    const {
      title,
      description,
      category,
      brand,
      price,
      stock,
      featured,
      image,
    } = req.body;

    if (
      !title ||
      !description ||
      !category ||
      !brand ||
      !price
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please fill all required fields",
      });
    }

    const product =
      await Product.create({
        title,
        description,
        category,
        brand,
        price,
        stock,
        featured,

        images: image
          ? [
              {
                url: image,
                public_id: "",
              },
            ]
          : [],
      });

    return res.status(201).json({
      success: true,
      product,
    });
  } catch (error) {
    console.error(
      "CREATE PRODUCT ERROR:"
    );
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getProducts = async (
  req,
  res,
  next
) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 12;

    const skip =
      (page - 1) * limit;

    const search =
      req.query.search || "";

    const category =
      req.query.category || "";

    const query = {};

    if (search.trim()) {
      query.$text = {
        $search: search,
      };
    }

    if (category.trim()) {
      query.category = category;
    }

    const products =
      await Product.find(query)
        .skip(skip)
        .limit(limit)
        .sort({
          createdAt: -1,
        });

    const total =
      await Product.countDocuments(
        query
      );

    return res.status(200).json({
      success: true,
      page,
      total,
      products,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById =
  async (req, res, next) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        product,
      });
    } catch (error) {
      next(error);
    }
  };

export const updateProduct =
  async (req, res, next) => {
    try {
      const product =
        await Product.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
            runValidators: true,
          }
        );

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        product,
      });
    } catch (error) {
      next(error);
    }
  };

export const deleteProduct =
  async (req, res, next) => {
    try {
      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      await Product.findByIdAndDelete(
        req.params.id
      );

      return res.status(200).json({
        success: true,
        message:
          "Product deleted successfully",
      });
    } catch (error) {
      next(error);
    }
  };