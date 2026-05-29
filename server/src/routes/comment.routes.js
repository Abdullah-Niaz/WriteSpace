import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { createComment, deleteComment, getComments } from "../controllers/comment.controller.js";

const router = express.Router();

router.get("/:documentId", getComments);
router.post("/:documentId", protect, createComment);
router.delete("/:commentId", protect, deleteComment);

export default router;
