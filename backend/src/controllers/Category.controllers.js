import mongoose from "mongoose";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import generateSlug from "../utils/generateSlug.js";
import { Category } from "../models/Category.models.js";
import UploadOnCloudinary from "../utils/cloudinary.js";

// <=========================== Category Api no authentication needed ============================>

// GET ==> /api/v1/categories/all-categories
const getCategories = asyncHandler(async (req, res) => {
  const { search, parentOnly } = req.query;

  const filter = {};

  if (search && search.trim()) {
    filter.name = { $regex: search.trim(), $options: "i" };
  }

  if (parentOnly === "true") {
    filter.parent = null;
  }

  const categories = await Category.find(filter)
    .populate("parent", "name slug")
    .sort({ name: 1 })
    .lean();

  return res
    .status(200)
    .json(
      new ApiResponse(200, categories, "Categories fetched Successfully!X"),
    );
});

// GET ==> /api/v1/categories/single-category/:id
const getCategoryById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Category Id!");
  }

  const targetId = new mongoose.Types.ObjectId(id);

  const rootCategory = await Category.findOne({
    $or: [
      { _id: targetId },
      { "subCategories._id": targetId },
      { "subCategories.subCategories._id": targetId },
    ],
  }).lean();

  if (!rootCategory) {
    throw new ApiError(404, "Category not Found!");
  }

  const category =
    rootCategory._id.toString() === id
      ? rootCategory
      : rootCategory.subCategories.find((sub) => sub._id.toString() === id) ||
        rootCategory.subCategories
          .flatMap((sub) => sub.subCategories || [])
          .find((nested) => nested._id.toString() === id);

  return res
    .status(200)
    .json(new ApiResponse(200, category, "Category Fetched Successfully!"));
});

// <======================== Category Api (Admin) authentication needed =========================>

//POST ==> /api/v1/categories/create
const createCategory = asyncHandler(async (req, res) => {
  const { name, slug, parent } = req.body || {};

  if (!name || !name.trim()) {
    throw new ApiError(400, "Category name is needed!");
  }

  const finalSlug =
    slug && slug.trim() ? generateSlug(slug) : generateSlug(name);
  if (!finalSlug) {
    throw new ApiError(400, "Valid Slug is needed!");
  }

  let parentId = null;
  let isSubCategoryParent = null;

  if (
    parent !== undefined &&
    parent !== null &&
    parent !== "" &&
    parent !== "null"
  ) {
    if (!mongoose.Types.ObjectId.isValid(parent)) {
      throw new ApiError(400, "Invalid Parent Category Id");
    }

    const parentObjectId = new mongoose.Types.ObjectId(parent);
    const parentCategory = await Category.findOne({
      $or: [{ _id: parentObjectId }, { "subCategories._id": parentObjectId }],
    });
    if (!parentCategory) {
      throw new ApiError(404, "Parent Category not Found!");
    }
    parentId = parentObjectId;
    isSubCategoryParent = parentCategory._id.toString() !== parent;
  }

  const existingSlug = await Category.findOne({
    $or: [
      { slug: finalSlug },
      { "subcategories.slug": finalSlug },
      { "subCategories.subCategories.slug": finalSlug },
    ],
  });
  if (existingSlug) {
    throw new ApiError(409, "A category with this slug already exists!");
  }

  const categoryLocalPath = req.file?.path;
  if (!categoryLocalPath) {
    throw new ApiError(400, "Image file is missing!");
  }

  const categoryImage = await UploadOnCloudinary(categoryLocalPath);
  if (!categoryImage?.url) {
    throw new ApiError(500, "Failed to upload category image!");
  }

  const newSubCategory = {
    name: name.trim(),
    slug: finalSlug,
    categoryImage: categoryImage.url,
  };

  const category = !parentId
    ? await Category.create({ ...newSubCategory, parent: null })
    : isSubCategoryParent
      ? await Category.findOneAndUpdate(
          { "subCategories._id": parentId },
          { $push: { "subCategories.$.subCategories": newSubCategory } },
          { new: true },
        )
      : await Category.findByIdAndUpdate(
          parentId,
          { $push: { subCategories: newSubCategory } },
          { new: true },
        );

  return res
    .status(201)
    .json(new ApiResponse(201, category, "Category created Successfully!"));
});

//DELETE ==> /api/v1/categories/delete/:id
const deleteCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(404, "Invalid Category Id");
  }

  const parentCategory = await Category.findById(id);

  if (parentCategory && parentCategory.subCategories.length > 0) {
    throw new ApiError(
      400,
      "Cannot delete this category because it has subcategories",
    );
  }

  const subCategoryId = new mongoose.Types.ObjectId(id);

  const parentWithSub = !parentCategory
    ? await Category.findOne({ "subCategories._id": subCategoryId })
    : null;

  const targetSubCategory = parentWithSub?.subCategories.id(subCategoryId);

  if (targetSubCategory && targetSubCategory.subCategories.length > 0) {
    throw new ApiError(
      400,
      "Cannot delete this category because it has subcategories",
    );
  }

  const deletedCategory = parentCategory
    ? await Category.findByIdAndDelete(id)
    : parentWithSub
      ? await Category.findOneAndUpdate(
          { "subCategories._id": subCategoryId },
          { $pull: { subCategories: { _id: subCategoryId } } },
          { new: true },
        )
      : await Category.findOneAndUpdate(
          { "subCategories.subCategories._id": subCategoryId },
          {
            $pull: { "subCategories.$.subCategories": { _id: subCategoryId } },
          },
          { new: true },
        );

  if (!deletedCategory) {
    throw new ApiError(404, "Category not found!");
  }

  return res
    .status(200)
    .json(
      new ApiResponse(200, deletedCategory, "Category Deleted Successfully!"),
    );
});

//PATCH ==> /api/v1/categories/update/:id
const updateCategory = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { name, slug } = req.body || {};

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Category Id!");
  }

  if (!name?.trim() && !slug?.trim() && !req.file) {
    throw new ApiError(400, "Atleast one field is required to update!");
  }

  const subCategoryId = new mongoose.Types.ObjectId(id);
  const category = await Category.findOne({
    $or: [
      { _id: id },
      { "subCategories._id": subCategoryId },
      { "subCategories.subCategories._id": subCategoryId },
    ],
  });

  if (!category) {
    throw new ApiError(404, "Category not found!");
  }

  const isParent = category._id.toString() === id;
  const isSubCategory = Boolean(category.subCategories.id(subCategoryId));
  const finalSlug = slug?.trim()
    ? generateSlug(slug)
    : name?.trim()
      ? generateSlug(name)
      : null;

  if (finalSlug) {
    const existingSlug = await Category.findOne({
      $or: [
        { slug: finalSlug, _id: { $ne: id } },
        {
          subCategories: {
            $elemMatch: { slug: finalSlug, _id: { $ne: subCategoryId } },
          },
        },
        {
          "subCategories.subCategories": {
            $elemMatch: { slug: finalSlug, _id: { $ne: subCategoryId } },
          },
        },
      ],
    });

    if (existingSlug) {
      throw new ApiError(409, "A category with this slug already exists!");
    }
  }

  let imageUrl = null;
  if (req.file?.path) {
    const categoryImage = await UploadOnCloudinary(req.file.path);
    if (!categoryImage?.url) {
      throw new ApiError(500, "Failed to upload Category Image!");
    }
    imageUrl = categoryImage.url;
  }

  const prefix = isParent
    ? ""
    : isSubCategory
      ? "subCategories.$."
      : "subCategories.$.subCategories.$[nested].";
  const updateFields = {};

  if (name?.trim()) updateFields[`${prefix}name`] = name.trim();
  if (finalSlug) updateFields[`${prefix}slug`] = finalSlug;
  if (imageUrl) updateFields[`${prefix}categoryImage`] = imageUrl;

  const updatedCategory = await Category.findOneAndUpdate(
    isParent
      ? { _id: id }
      : isSubCategory
        ? { "subCategories._id": subCategoryId }
        : { "subCategories.subCategories._id": subCategoryId },
    { $set: updateFields },
    {
      new: true,
      ...(!isParent &&
        !isSubCategory && {
          arrayFilters: [{ "nested._id": subCategoryId }],
        }),
    },
  );

  return res
    .status(200)
    .json(
      new ApiResponse(200, updatedCategory, "Category Updated Successfully!"),
    );
});

export {
  getCategories,
  getCategoryById,
  createCategory,
  deleteCategory,
  updateCategory,
};
