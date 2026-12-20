import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import { User } from "../models/User.models.js";
import ApiResponse from "../utils/ApiResponse.js";
import UploadOnCloudinary from "../utils/cloudinary.js";
import mongoose from "mongoose";

// <===================================== Tokens Method ==========================================>
const generateTokens = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = await user.generateAccessToken();
    const refreshToken = await user.generateRefreshToken();

    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { refreshToken, accessToken };
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wrong while accessing access and refresh token",
    );
  }
};

// <====================================== User Routes ===========================================>

// POST ==> /api/v1/users/register
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body || {};

  if (
    [name, email, password, phone].some(
      (field) => !field || field.trim() === "",
    )
  ) {
    throw new ApiError(400, "All fields are required!");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "Email already registered!");
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
  });

  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  if (!createdUser) {
    throw new ApiError(500, "Something went wrong while creating the user");
  }

  return res
    .status(201)
    .json(new ApiResponse(201, createdUser, "User registered successfully!"));
});

// POST ==> /api/v1/users/login
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    throw new ApiError(400, "Email and Password are required!");
  }

  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(404, "User does not exist!");
  }

  const isPasswordValid = await user.isPasswordCorrect(password);

  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid User Credentials!");
  }

  const { accessToken, refreshToken } = await generateTokens(user._id);

  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken",
  );

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      new ApiResponse(
        200,
        { user: loggedInUser, accessToken, refreshToken },
        "User Logged In Successfully!",
      ),
    );
});

// POST ==> /api/v1/users/logout
const logoutUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { refreshToken: undefined } },
    { new: true },
  );

  const options = {
    httpOnly: true,
    secure: true,
  };

  return res
    .status(200)
    .clearCookie("accessToken", options)
    .clearCookie("refreshToken", options)
    .json(new ApiResponse(200, {}, "User Logged Out Successfully!"));
});

// GET ==> /api/v1/users/me
const getMyProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    throw new ApiError(404, "User Profile not found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, "User Fetched Successfully!"));
});

// PUT ==> /api/v1/users/update
const updateUser = asyncHandler(async (req, res) => {
  const { name, phone, email, DOB, role } = req.body || {};
  if (!name && !phone && !email && !DOB && !role) {
    throw new ApiError(400, "Atleast one field is required to update!");
  }

  if (email) {
    const existingUser = await User.findOne({
      email,
      _id: { $ne: req.user._id },
    });
    if (existingUser) {
      throw new ApiError(409, "Email already Registered!");
    }
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    {
      $set: {
        name,
        phone,
        email,
        DOB,
        role,
      },
    },
    { new: true },
  ).select("-password -refreshToken");

  if (!user) {
    throw new ApiError(404, "User not found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Profile Updated Successfully!"));
});

// PUT ==> /api/v1/users/updateProfileImage
const updateProfileImage = asyncHandler(async (req, res) => {
  const profileImageLocalPath = req.file?.path;

  if (!profileImageLocalPath) {
    throw new ApiError(400, "Image file is missing!");
  }

  const profileImage = await UploadOnCloudinary(profileImageLocalPath);

  if (!profileImage.url) {
    throw new ApiError(400, "Error uploading Profile Image!");
  }

  const user = await User.findByIdAndUpdate(
    req.user._id,
    { $set: { profileImage: profileImage.url } },
    { new: true },
  ).select("-password -refreshToken");

  if (!user) {
    throw new ApiError(400, "User not found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Profile Image Updated Successfully!"));
});

// PUT ==> /api/v1/users/me/updatePassword
const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, "Both current and new passwords are required!");
  }

  const user = await User.findById(req.user._id).select("+password");
  if (!user) {
    throw new ApiError(404, "User not found!");
  }

  const isMatch = await user.isPasswordCorrect(currentPassword);

  if (!isMatch) {
    throw new ApiError(400, "Invalid Password!");
  }

  user.password = newPassword;
  await user.save({ validateBeforeSave: false });

  return res
    .status(200)
    .json(new ApiResponse(200, user, "Password Updated Successfully!"));
});

// <================================ Admin Routes ==================================================>

// GET ==> /api/v1/users/getAllUsers
const getAllUsers = asyncHandler(async (req, res) => {
  const { search, role } = req.query;

  const allowedRoles = ["admin"];
  if (role && !allowedRoles.includes(role)) {
    throw new ApiError(400, "Invalid role! Role must be 'Admin'!");
  }

  const filter = {};

  if (role) {
    filter.role = role;
  }

  if (search && search.trim()) {
    filter.$or = [
      { name: { $regex: search.trim(), $options: "i" } },
      { email: { $regex: search.trim(), $options: "i" } },
    ];
  }

  const users = await User.find(filter)
    .select("-password -refreshToken")
    .sort({ createdAt: -1 })
    .lean();

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        users,
        total: users.length,
      },
      "Users fetched Successfully!",
    ),
  );
});

// GET ==> /api/v1/users/getUserById
const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid user Id!");
  }

  const user = await User.findById(id).select("-password -refreshToken");

  if (!user) {
    throw new ApiError(404, "User not found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, "User Fetched Successfully!"));
});

// PUT ==> /api/v1/users/updateRoles
const updateRoles = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { role } = req.body || {};

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid User Id!");
  }

  const allowedRoles = ["Customer", "Moderator", "Admin"];
  if (!role || !allowedRoles.includes(role)) {
    throw new ApiError(400, "Invalid role! Role must be 'admin'!");
  }

  if (id === req.user._id.toString()) {
    throw new ApiError(400, "You cannot change your own role!");
  }

  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true, runValidators: true },
  ).select("-password -refreshToken");

  if (!user) {
    throw new ApiError(404, "User not Found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, user, "User role updated successfully!"));
});

// DELETE ==> /api/v1/users/delete/:id
const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    throw new ApiError(400, "Invalid User ID!");
  }

  if (id === req.user._id.toString()) {
    throw new ApiError(400, "You cannot delete your own admin account here!");
  }

  const user = await User.findByIdAndDelete(id);

  if (!user) {
    throw new ApiError(404, "User not Found!");
  }

  return res
    .status(200)
    .json(new ApiResponse(200, {}, "User Deleted Successfully!"));
});

export {
  registerUser,
  loginUser,
  logoutUser,
  getMyProfile,
  updateUser,
  updateProfileImage,
  updatePassword,
  getAllUsers,
  getUserById,
  updateRoles,
  deleteUser,
};
