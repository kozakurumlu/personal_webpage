import { blogPosts, buildFromFiles } from "./parseContent";
export type { ContentItem, ContentMeta } from "./parseContent";

// Articles collection
const articleFiles = import.meta.glob<string>('/src/content/articles/**/*.md', { query: '?raw', import: 'default', eager: true });
const { index: articlesIndex, list: articlesList } = buildFromFiles(articleFiles);
// Sidequests collection
const sidequestFiles = import.meta.glob<string>('/src/content/sidequests/**/*.md', { query: '?raw', import: 'default', eager: true });
const { index: sidequestsIndex, list: sidequestsList } = buildFromFiles(sidequestFiles);

export const articles = articlesList;
export const posts = blogPosts(articles);
export const articlesBySlug = articlesIndex;

export const sidequests = sidequestsList;
export const sidequestsBySlug = sidequestsIndex;

