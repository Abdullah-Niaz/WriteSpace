import api from "./axios";

export const createDocument = async (payload) => (await api.post("/documents", payload)).data.document;
export const getDocuments = async (params) => (await api.get("/documents", { params })).data.documents;
export const getDocument = async (id) => (await api.get(`/documents/${id}`)).data.document;
export const updateDocument = async ({ id, payload }) => (await api.patch(`/documents/${id}`, payload)).data.document;
export const deleteDocument = async (id) => (await api.delete(`/documents/${id}`)).data;
export const publishDocument = async ({ id, status }) => (await api.patch(`/documents/${id}/publish`, { status })).data.document;
export const getPublicArticle = async (slug) => (await api.get(`/documents/public/${slug}`)).data.document;
export const getVersions = async (id) => (await api.get(`/documents/${id}/versions`)).data.versions;
export const restoreVersion = async ({ id, versionId }) => (await api.post(`/documents/${id}/versions/${versionId}/restore`)).data.document;
