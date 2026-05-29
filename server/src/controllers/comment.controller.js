import Comment from "../models/Comment.model.js";
import Document from "../models/Document.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({ document: req.params.documentId }).populate("author", "name avatar").sort({ createdAt: -1 });
  res.json({ success: true, comments });
});

export const createComment = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.documentId);
  if (!document || document.status !== "published") return res.status(404).json({ success: false, message: "Published document not found" });

  const comment = await Comment.create({ document: document._id, author: req.user._id, body: req.body.body });
  await comment.populate("author", "name avatar");
  res.status(201).json({ success: true, comment });
});

export const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findOneAndDelete({ _id: req.params.commentId, author: req.user._id });
  if (!comment) return res.status(404).json({ success: false, message: "Comment not found" });
  res.json({ success: true, message: "Comment deleted" });
});
