import mongoose from "mongoose";

const versionSchema = new mongoose.Schema({
  document: { type: mongoose.Schema.Types.ObjectId, ref: "Document", required: true },
  title: String,
  contentJSON: Object,
  contentHTML: String,
  savedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  note: { type: String, default: "Autosave snapshot" }
}, { timestamps: true });

export default mongoose.model("Version", versionSchema);
