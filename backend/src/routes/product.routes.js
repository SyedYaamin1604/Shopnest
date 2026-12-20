import { Router } from "express";
import { upload } from "../middlewares/multer.middlewares.js";
import { verifyJWT, authorizeRoles } from "../middlewares/auth.middlewares.js";
import {
  addProductImages,
  createProduct,
  deleteProduct,
  deleteProductImage,
  getNewArrivals,
  getProductById,
  getProducts,
  setPrimaryImage,
  updateProduct,
} from "../controllers/Product.controllers.js";

const router = Router();

//User Routes
router.get("/all", getProducts);
router.get("/new-arrivals", getNewArrivals);
router.get("/:id", getProductById);

// Admin Routes
router.post(
  "/create",
  verifyJWT,
  authorizeRoles("admin"),
  upload.array("images", 10),
  createProduct,
);
router.delete("/:id/delete", verifyJWT, authorizeRoles("admin"), deleteProduct);
router.put(
  "/:id/update",
  upload.none(),
  verifyJWT,
  authorizeRoles("admin"),
  updateProduct,
);
router.post(
  "/:id/images",
  verifyJWT,
  authorizeRoles("admin"),
  upload.single("image"),
  addProductImages,
);
router.put(
  "/:id/images/:imageId/primary",
  upload.none(),
  verifyJWT,
  authorizeRoles("admin"),
  setPrimaryImage,
);
router.delete(
  "/:id/images/:imageId/delete",
  verifyJWT,
  authorizeRoles("admin"),
  deleteProductImage,
);

export default router;
