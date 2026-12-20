import { Router } from "express";
import {
  createCategory,
  deleteCategory,
  getCategories,
  getCategoryById,
  updateCategory,
} from "../controllers/Category.controllers.js";
import { verifyJWT, authorizeRoles } from "../middlewares/auth.middlewares.js";
import { upload } from "../middlewares/multer.middlewares.js";

const router = Router();

// No Authentication Routes
router.get("/all", getCategories);
router.get("/:id", getCategoryById);

// Admin Authentication Routes
router.post(
  "/create",
  verifyJWT,
  upload.single("categoryImage"),
  authorizeRoles("admin"),
  createCategory,
);
router.delete(
  "/delete/:id",
  verifyJWT,
  authorizeRoles("admin"),
  deleteCategory,
);
router.patch(
  "/update/:id",
  verifyJWT,
  authorizeRoles("admin"),
  upload.single("categoryImage"),
  updateCategory,
);

export default router;
