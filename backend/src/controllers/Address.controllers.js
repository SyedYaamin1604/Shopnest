import mongoose from "mongoose";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import { Address } from "../models/Address.models.js";

// <=========================== Address Api User authentication needed ============================>

// GET ==> /api/v1/address/all
const getMyAddress = asyncHandler(async (req, res) => {
  const addresses = await Address.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .lean();

  return res
    .status(200)
    .json(new ApiResponse(200, addresses, "Addresses Fetched Successfully!"));
});

// POST ==> /api/v1/address/create
const createAddress = asyncHandler(async (req, res) => {
  const { street, area, city, postalCode, phone } = req.body || {};

  if (
    !street.trim() ||
    !area.trim() ||
    !city.trim() ||
    !postalCode.trim() ||
    !phone.trim()
  ) {
    throw new ApiError(400, "All address fields are required!");
  }

  const existingAddress = await Address.findOne({
    user: req.user._id,
    street: street.trim(),
    area: area.trim(),
    city: city.trim(),
    postalCode: postalCode.trim(),
    phone: phone.trim(),
  });

  if (existingAddress) {
    throw new ApiError(409, "Address is already created!");
  }

  const addresses = await Address.create({
    user: req.user._id,
    street: street.trim(),
    area: area.trim(),
    city: city.trim(),
    postalCode: postalCode.trim(),
    phone: phone.trim(),
  });

  return res
    .status(200)
    .json(new ApiResponse(200, addresses, "Address Created Successfully!"));
});

// PATCH ==> /api/v1/address/update
const updateAddress = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { street, area, city, postalCode, phone } = req.body || {};

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Address Id!");
  }

  if (
    !street?.trim() &&
    !area?.trim() &&
    !city?.trim() &&
    !postalCode?.trim() &&
    !phone?.trim()
  ) {
    throw new ApiError(400, "Atleast one field is required to update!");
  }

  const updateFields = {};
  if (street?.trim()) updateFields.street = street.trim();
  if (area?.trim()) updateFields.area = area.trim();
  if (city?.trim()) updateFields.city = city.trim();
  if (postalCode?.trim()) updateFields.postalCode = postalCode.trim();
  if (phone?.trim()) updateFields.phone = phone.trim();

  const address = await Address.findOneAndUpdate(
    { _id: id, user: req.user._id },
    { $set: updateFields },
    { new: true, runValidators: true },
  );

  if (!address) {
    throw new ApiError(404, "Address not found!");
  }

  return res.status(200).json(new ApiResponse(200, address, updateAddress));
});

// DELETE ==> /api/v1/address/delete
const deleteAddress = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid Address Id!");
  }

  const address = await Address.findOneAndDelete({
    _id: id,
    user: req.user._id,
  });

  if (!address) {
    throw new ApiError(404, "Address not Found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "Address Deleted Successfully!"));
});

export { createAddress, getMyAddress, updateAddress, deleteAddress };
