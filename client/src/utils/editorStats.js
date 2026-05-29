export const countWords = (text = "") => text.trim().split(/\s+/).filter(Boolean).length;
export const readingTime = (text = "") => Math.max(1, Math.ceil(countWords(text) / 200));
export const excerptFromText = (text = "") => text.trim().slice(0, 250);
