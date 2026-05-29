import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  url: { type: String, required: true },
  publicId: { type: String, required: true },
  resourceType: { type: String, default: "image" },
  originalName: String,
  size: Number
}, { timestamps: true });

export default mongoose.model("Media", mediaSchema);
