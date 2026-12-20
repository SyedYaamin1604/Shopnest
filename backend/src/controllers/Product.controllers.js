import mongoose from "mongoose";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import UploadOnCloudinary from "../utils/cloudinary.js";
import { Product } from "../models/Products.models.js";
import { Category } from "../models/Category.models.js";
import generateSlug from "../utils/generateSlug.js";
import { Review } from "../models/Review.models.js";
import attachCategoryName from "../utils/attachCategoryName.js";

// <=========================== Product Api no authentication needed ============================>

// GET ==> /api/v1/products/all
const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  const data = await attachCategoryName(products);

  return res
    .status(200)
    .json(new ApiResponse(200, data, "Products Fetched Successfully!"));
});

// GET ==> /api/v1/products/single-product
const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Product Id!");
  }

  const product = await Product.findById(id).lean();

  if (!product) {
    throw new ApiError(404, "Product not found!");
  }

  const [productData] = await attachCategoryName([product]);

  const reviews = await Review.find({ product: product._id }).lean();
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        ...productData,
        averageRating: Number(averageRating.toFixed(1)),
        reviewCount: reviews.length,
      },
      "Product Fetched Successfully!",
    ),
  );
});

// GET ==> /api/v1/products/new-arrivals
const getNewArrivals = asyncHandler(async (req, res) => {
  const twoWeeksAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);

  const products = await Product.find({ createdAt: { $gte: twoWeeksAgo } })
    .sort({ createdAt: -1 })
    .lean();

  if (!products || products.length === 0) {
    throw new ApiError(404, "No New Arrivals Found!");
  }

  const data = await attachCategoryName(products);

  return res
    .status(200)
    .json(new ApiResponse(200, data, "New Arrivals Fetched Successfully!"));
});

// POST ==> /api/v1/products/create
const createProduct = asyncHandler(async (req, res) => {
  const { category, name, slug, price, discountPrice, stock, brand, images } =
    req.body || {};

  if (!category || !name?.trim() || price === undefined || !brand?.trim()) {
    throw new ApiError(400, "Category, name, price, and brand are required!");
  }

  if (!mongoose.Types.ObjectId.isValid(category)) {
    throw new ApiError(400, "Invalid Category Id!");
  }

  const categoryId = new mongoose.Types.ObjectId(category);
  const existingCategory = await Category.findOne({
    $or: [
      { _id: categoryId },
      { "subCategories._id": categoryId },
      { "subCategories.subCategories._id": categoryId },
    ],
  });

  if (!existingCategory) {
    throw new ApiError(404, "Category not found!");
  }

  if (isNaN(Number(price)) || Number(price) < 0) {
    throw new ApiError(400, "Valid price is required!");
  }

  if (discountPrice !== undefined) {
    if (isNaN(Number(discountPrice)) || Number(discountPrice) < 0) {
      throw new ApiError(400, "Valid Discount price is required!");
    }

    if (Number(discountPrice) >= Number(price)) {
      throw new ApiError(400, "Discount price must be less than actual price!");
    }
  }

  if (stock !== undefined && (isNaN(Number(stock)) || Number(stock) < 0)) {
    throw new ApiError(400, "Stock cannot be negative!");
  }

  const finalSlug = slug?.trim() ? generateSlug(slug) : generateSlug(name);
  if (!finalSlug) {
    throw new ApiError(400, "Valid Slug is needed!");
  }

  const existingProduct = await Product.findOne({ slug: finalSlug });
  if (existingProduct) {
    throw new ApiError(409, "Product with this slug already exists!");
  }

  let productImages = Array.isArray(images) ? images : [];
  if (req.files?.length > 0) {
    const uploadedFiles = await Promise.all(
      req.files.map((file) => UploadOnCloudinary(file.path)),
    );

    if (uploadedFiles.some((file) => !file?.url)) {
      throw new ApiError(500, "Failed to upload one or more product images!");
    }

    productImages = uploadedFiles.map((file, index) => ({
      url: file.url,
      isPrimary: index === 0,
    }));
  }

  if (productImages.length === 0) {
    throw new ApiError(400, "Atleast one product image is needed!");
  }

  const product = await Product.create({
    category,
    createdBy: req.user._id,
    name: name.trim(),
    slug: finalSlug,
    price: Number(price),
    ...(discountPrice !== undefined && {
      discountPrice: Number(discountPrice),
    }),
    ...(stock !== undefined && {
      stock: Number(stock),
    }),
    brand: brand.trim(),
    images: productImages,
  });

  if (!product) {
    throw new ApiError(500, "Failed to create product!");
  }

  const [data] = await attachCategoryName([product.toObject()]);

  return res
    .status(200)
    .json(new ApiResponse(200, data, "Product Created Successfully!"));
});

// PATCH ==> /api/v1/products/:id/update
const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { category, name, slug, price, discountPrice, stock, brand } =
    req.body || {};

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Product Id!");
  }

  const existingProduct = await Product.findById(id);
  if (!existingProduct) {
    throw new ApiError(404, "Product not Found!");
  }

  if (category) {
    if (!mongoose.Types.ObjectId.isValid(category)) {
      throw new ApiError(400, "Invalid Category Id!");
    }
    const categoryId = new mongoose.Types.ObjectId(category);
    const existingCategory = await Category.findOne({
      $or: [
        { _id: categoryId },
        { "subCategories._id": categoryId },
        { "subCategories.subCategories._id": categoryId },
      ],
    });
    if (!existingCategory) {
      throw new ApiError(404, "Category not Found!");
    }
  }

  if (price !== undefined && (isNaN(Number(price)) || Number(price) < 0)) {
    throw new ApiError(400, "Valid price is required!");
  }

  const effectivePrice =
    price !== undefined ? Number(price) : existingProduct.price;

  if (discountPrice !== undefined) {
    if (isNaN(Number(discountPrice)) || Number(discountPrice) < 0) {
      throw new ApiError(400, "Valid discountPrice is required!");
    }
    if (Number(discountPrice) >= effectivePrice) {
      throw new ApiError(400, "Discount price must be less than actual price!");
    }
  }

  if (stock !== undefined && (isNaN(Number(stock)) || Number(stock) < 0)) {
    throw new ApiError(400, "Stock cannot be negative!");
  }

  const finalSlug = slug?.trim()
    ? generateSlug(slug)
    : name?.trim()
      ? generateSlug(name)
      : null;

  if (finalSlug) {
    const duplicateSlug = await Product.findOne({
      slug: finalSlug,
      _id: { $ne: id },
    });
    if (duplicateSlug) {
      throw new ApiError(409, "A product with this slug already exists!");
    }
  }

  const updateFields = {};
  if (category) updateFields.category = category;
  if (name?.trim()) updateFields.name = name.trim();
  if (finalSlug) updateFields.slug = finalSlug;
  if (price !== undefined) updateFields.price = Number(price);
  if (discountPrice !== undefined)
    updateFields.discountPrice = Number(discountPrice);
  if (stock !== undefined) updateFields.stock = Number(stock);
  if (brand?.trim()) updateFields.brand = brand.trim();

  if (Object.keys(updateFields).length === 0) {
    throw new ApiError(400, "Atleast one field is required to update!");
  }

  const product = await Product.findByIdAndUpdate(
    id,
    { $set: updateFields },
    { new: true, runValidators: true },
  );

  const [data] = await attachCategoryName([product.toObject()]);

  return res
    .status(200)
    .json(new ApiResponse(200, data, "Product Updated Successfully!"));
});

// POST ==> /api/v1/products/:id/images
const addProductImages = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { url, isPrimary } = req.body || {};

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Product Id!");
  }

  const product = await Product.findById(id);
  if (!product) {
    throw new ApiError(404, "Product not Found!");
  }

  let imageUrl = url?.trim();
  if (req.file?.path) {
    const uploadedImage = await UploadOnCloudinary(req.file.path);
    if (!uploadedImage?.url) {
      throw new ApiError(500, "Failed to upload Product image!");
    }

    imageUrl = uploadedImage.url;
  }

  if (!imageUrl) {
    throw new ApiError(400, "Product image or url is required!");
  }

  const makePrimary =
    isPrimary === true || isPrimary === "true" || product.images.length === 0;

  if (makePrimary) {
    product.images.forEach((image) => {
      image.isPrimary = false;
    });
  }

  product.images.push({ url: imageUrl, isPrimary: makePrimary });
  await product.save();

  return res
    .status(200)
    .json(
      new ApiResponse(200, product.images, "Product Image added successfully!"),
    );
});

// DELETE ==> /api/v1/products/:/id/delete
const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id?.trim() || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Product Id!");
  }
  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    throw new ApiError(404, "Product not found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, product, "Product Deleted Successfully!"));
});

// PUT ==> /api/v1/products/:id/images/:imageid/primary
const setPrimaryImage = asyncHandler(async (req, res) => {
  const { id, imageId } = req.params;

  if (!id?.trim() || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Product Id!");
  }

  if (!imageId?.trim() || !mongoose.Types.ObjectId.isValid(imageId)) {
    throw new ApiError(400, "Invalid image Id!");
  }

  const product = await Product.findById(id);

  if (!product) {
    throw new ApiError(404, "Product not found!");
  }

  const targetImage = product.images.id(imageId);

  if (!targetImage) {
    throw new ApiError(404, "Image not found!");
  }

  if (targetImage.isPrimary) {
    throw new ApiError(400, "Image is already set as primary!");
  }

  product.images.forEach((image) => {
    image.isPrimary = image._id.toString() === imageId;
  });

  await product.save();

  return res
    .status(200)
    .json(new ApiResponse(200, product, "Primary image updated successfully!"));
});

// DELETE ==> /api/v1/products/:id/images/:imageId/delete
const deleteProductImage = asyncHandler(async (req, res) => {
  const { id, imageId } = req.params;

  if (!id?.trim() || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Product Id!");
  }

  if (!imageId?.trim() || !mongoose.Types.ObjectId.isValid(imageId)) {
    throw new ApiError(400, "Invalid image Id!");
  }

  const product = await Product.findById(id);

  if (!product) {
    throw new ApiError(404, "Product not found!");
  }

  const targetImage = product.images.id(imageId);

  if (!targetImage) {
    throw new ApiError(404, "Image not found!");
  }

  targetImage.deleteOne();
  await product.save();

  return res
    .status(200)
    .json(new ApiResponse(200, product, "Product Image Deleted Successfully!"));
});

export {
  getProducts,
  createProduct,
  getProductById,
  updateProduct,
  deleteProduct,
  addProductImages,
  setPrimaryImage,
  deleteProductImage,
  getNewArrivals,
};
