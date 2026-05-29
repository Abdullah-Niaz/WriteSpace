import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import Media from "../models/Media.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) return cb(new Error("Only images are allowed"));
    cb(null, true);
  }
});

const uploadToCloudinary = (fileBuffer) => new Promise((resolve, reject) => {
  const stream = cloudinary.uploader.upload_stream({ folder: "writespace" }, (error, result) => {
    if (error) reject(error);
    else resolve(result);
  });
  stream.end(fileBuffer);
});

export const uploadImage = asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: "Image file is required" });
  if (!process.env.CLOUDINARY_CLOUD_NAME) return res.status(500).json({ success: false, message: "Cloudinary is not configured" });

  const result = await uploadToCloudinary(req.file.buffer);
  const media = await Media.create({ owner: req.user._id, url: result.secure_url, publicId: result.public_id, originalName: req.file.originalname, size: req.file.size });

  res.status(201).json({ success: true, media, url: result.secure_url });
});
