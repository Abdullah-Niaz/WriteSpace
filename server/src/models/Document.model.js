import mongoose from "mongoose";

const documentSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  slug: { type: String, required: true, unique: true, index: true },
  excerpt: { type: String, maxlength: 300, default: "" },
  contentJSON: { type: Object, required: true },
  contentHTML: { type: String, required: true },
  coverImage: String,
  tags: [{ type: String, trim: true }],
  category: { type: String, trim: true, default: "General" },
  status: { type: String, enum: ["draft", "published", "private"], default: "draft" },
  wordCount: { type: Number, default: 0 },
  readingTime: { type: Number, default: 1 },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  lastSavedAt: Date,
  publishedAt: Date
}, { timestamps: true });

documentSchema.index({ title: "text", excerpt: "text", tags: "text", category: "text" });

export default mongoose.model("Document", documentSchema);
