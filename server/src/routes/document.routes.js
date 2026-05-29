import express from "express";
import { createDocument, deleteDocument, getDocumentById, getMyDocuments, getPublicArticle, getVersions, publishDocument, restoreVersion, updateDocument } from "../controllers/document.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { documentSchema, updateDocumentSchema } from "../validators/document.validator.js";

const router = express.Router();

router.get("/public/:slug", getPublicArticle);
router.use(protect);
router.route("/").get(getMyDocuments).post(validate(documentSchema), createDocument);
router.route("/:id").get(getDocumentById).patch(validate(updateDocumentSchema), updateDocument).delete(deleteDocument);
router.patch("/:id/publish", publishDocument);
router.get("/:id/versions", getVersions);
router.post("/:id/versions/:versionId/restore", restoreVersion);

export default router;
