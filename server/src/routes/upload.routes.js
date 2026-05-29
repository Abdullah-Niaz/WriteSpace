import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { upload, uploadImage } from "../controllers/upload.controller.js";

const router = express.Router();

router.post("/image", protect, upload.single("image"), uploadImage);

export default router;
