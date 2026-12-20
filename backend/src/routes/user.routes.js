import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  deleteUser,
  getMyProfile,
  updateUser,
  updateProfileImage,
  updatePassword,
  getAllUsers,
  getUserById,
  updateRoles,
} from "../controllers/User.controllers.js";
import { upload } from "../middlewares/multer.middlewares.js";
import { verifyJWT, authorizeRoles } from "../middlewares/auth.middlewares.js";

const router = Router();

// User Routes
router.post("/register", upload.none(), registerUser);
router.post("/login", upload.none(), loginUser);
router.post("/logout", verifyJWT, logoutUser);
router.get("/me", verifyJWT, getMyProfile);
router.put("/update", verifyJWT, upload.none(), updateUser);
router.put(
  "/update-profile-image",
  verifyJWT,
  upload.single("profileImage"),
  updateProfileImage,
);
router.put("/update-password", verifyJWT, upload.none(), updatePassword);

//Admin Routes
router.get("/all-users", verifyJWT, authorizeRoles("admin"), getAllUsers);
router.get("/single-user/:id", verifyJWT, authorizeRoles("admin"), getUserById);
router.put(
  "/update-role/:id",
  verifyJWT,
  authorizeRoles("admin"),
  upload.none(),
  updateRoles,
);
router.delete("/delete/:id", verifyJWT, authorizeRoles("admin"), deleteUser);

export default router;
