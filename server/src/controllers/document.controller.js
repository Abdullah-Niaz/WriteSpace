import slugify from "slugify";
import Document from "../models/Document.model.js";
import Version from "../models/Version.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const buildSlug = (title) => `${slugify(title || "untitled", { lower: true, strict: true })}-${Date.now()}`;

export const createDocument = asyncHandler(async (req, res) => {
  const doc = await Document.create({ ...req.body, slug: buildSlug(req.body.title), author: req.user._id, lastSavedAt: new Date() });
  res.status(201).json({ success: true, document: doc });
});

export const getMyDocuments = asyncHandler(async (req, res) => {
  const { search = "", status, tag, category } = req.query;
  const query = { author: req.user._id };
  if (status) query.status = status;
  if (tag) query.tags = tag;
  if (category) query.category = category;
  if (search) query.$text = { $search: search };

  const documents = await Document.find(query).sort({ updatedAt: -1 });
  res.json({ success: true, documents });
});

export const getDocumentById = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, author: req.user._id });
  if (!document) return res.status(404).json({ success: false, message: "Document not found" });
  res.json({ success: true, document });
});

export const updateDocument = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, author: req.user._id });
  if (!document) return res.status(404).json({ success: false, message: "Document not found" });

  const shouldSnapshot = document.contentHTML !== req.body.contentHTML || document.title !== req.body.title;
  if (shouldSnapshot) {
    await Version.create({ document: document._id, title: document.title, contentJSON: document.contentJSON, contentHTML: document.contentHTML, savedBy: req.user._id });
  }

  Object.assign(document, req.body, { lastSavedAt: new Date() });
  if (req.body.title && req.body.title !== document.title) document.slug = buildSlug(req.body.title);
  await document.save();

  res.json({ success: true, document });
});

export const deleteDocument = asyncHandler(async (req, res) => {
  const document = await Document.findOneAndDelete({ _id: req.params.id, author: req.user._id });
  if (!document) return res.status(404).json({ success: false, message: "Document not found" });
  await Version.deleteMany({ document: document._id });
  res.json({ success: true, message: "Document deleted" });
});

export const publishDocument = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const document = await Document.findOne({ _id: req.params.id, author: req.user._id });
  if (!document) return res.status(404).json({ success: false, message: "Document not found" });

  document.status = status || "published";
  document.publishedAt = document.status === "published" ? new Date() : undefined;
  await document.save();

  res.json({ success: true, document });
});

export const getPublicArticle = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ slug: req.params.slug, status: "published" }).populate("author", "name avatar bio");
  if (!document) return res.status(404).json({ success: false, message: "Article not found" });
  res.json({ success: true, document });
});

export const getVersions = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, author: req.user._id });
  if (!document) return res.status(404).json({ success: false, message: "Document not found" });
  const versions = await Version.find({ document: document._id }).sort({ createdAt: -1 }).limit(30);
  res.json({ success: true, versions });
});

export const restoreVersion = asyncHandler(async (req, res) => {
  const document = await Document.findOne({ _id: req.params.id, author: req.user._id });
  if (!document) return res.status(404).json({ success: false, message: "Document not found" });

  const version = await Version.findOne({ _id: req.params.versionId, document: document._id });
  if (!version) return res.status(404).json({ success: false, message: "Version not found" });

  document.title = version.title;
  document.contentJSON = version.contentJSON;
  document.contentHTML = version.contentHTML;
  document.lastSavedAt = new Date();
  await document.save();

  res.json({ success: true, document });
});
