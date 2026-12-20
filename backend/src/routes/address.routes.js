import { Router } from "express";
import { verifyJWT } from "../middlewares/auth.middlewares.js";
import { upload } from "../middlewares/multer.middlewares.js";
import { createAddress, deleteAddress, getMyAddress, updateAddress } from "../controllers/Address.controllers.js";

const router = Router();

router.post("/create", verifyJWT, upload.none(), createAddress);
router.get("/all", verifyJWT, getMyAddress);
router.patch("/update/:id", verifyJWT, upload.none(), updateAddress);
router.delete("/delete/:id", verifyJWT, deleteAddress);

export default router;