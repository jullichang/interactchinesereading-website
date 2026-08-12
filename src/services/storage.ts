import { Article, FavoriteWord, SegmentedWord } from '../types';
import { SAMPLE_ARTICLES } from '../data/sampleArticles';
import { pinyinToZhuyin } from '../utils/pinyinToZhuyin';

const ARTICLES_KEY = 'zh_reading_articles_v2';
const ACTIVE_ARTICLE_KEY = 'zh_reading_active_id_v2';
const FAVORITES_KEY = 'zh_reading_favorites_v2';

let idCounter = 0;
export function generateId(prefix: string = 'id'): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}-${Math.random().toString(36).substring(2, 7)}`;
}

// Ensure every word has Zhuyin computed if missing
export function enrichArticleWithZhuyin(article: Article): Article {
  const titleZhuyin = article.titleZhuyin || pinyinToZhuyin(article.titlePinyin || '');
  const enrichedWords = (article.words || []).map((w, idx) => ({
    ...w,
    id: w.id || generateId(`w${idx}`),
    zhuyin: w.zhuyin || (w.pinyin ? pinyinToZhuyin(w.pinyin) : ''),
    exampleZhuyin: w.exampleZhuyin || (w.examplePinyin ? pinyinToZhuyin(w.examplePinyin) : ''),
  }));

  return {
    ...article,
    id: article.id || generateId('art'),
    titleZhuyin,
    words: enrichedWords,
  };
}

export function getSavedArticles(): Article[] {
  try {
    const raw = localStorage.getItem(ARTICLES_KEY);
    if (!raw) {
      const enrichedSamples = SAMPLE_ARTICLES.map(enrichArticleWithZhuyin);
      saveArticles(enrichedSamples);
      return enrichedSamples;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.map(enrichArticleWithZhuyin);
    }
    const enrichedSamples = SAMPLE_ARTICLES.map(enrichArticleWithZhuyin);
    return enrichedSamples;
  } catch (e) {
    console.error('Failed to load articles from storage:', e);
    return SAMPLE_ARTICLES.map(enrichArticleWithZhuyin);
  }
}

export function saveArticles(articles: Article[]): void {
  try {
    localStorage.setItem(ARTICLES_KEY, JSON.stringify(articles));
  } catch (e) {
    console.error('Failed to save articles:', e);
  }
}

export function getActiveArticleId(): string {
  try {
    const id = localStorage.getItem(ACTIVE_ARTICLE_KEY);
    if (id) return id;
  } catch (e) {
    // fallback
  }
  return SAMPLE_ARTICLES[0]?.id || '';
}

export function setActiveArticleId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_ARTICLE_KEY, id);
  } catch (e) {
    console.error('Failed to set active article id:', e);
  }
}

export function saveSingleArticle(article: Article): Article[] {
  const enriched = enrichArticleWithZhuyin(article);
  const articles = getSavedArticles();
  const index = articles.findIndex((a) => a.id === enriched.id);
  if (index >= 0) {
    articles[index] = enriched;
  } else {
    articles.unshift(enriched);
  }
  saveArticles(articles);
  return articles;
}

export function deleteArticle(articleId: string): Article[] {
  const articles = getSavedArticles().filter((a) => a.id !== articleId);
  saveArticles(articles);
  return articles;
}

export function restoreDefaultArticles(): Article[] {
  const enriched = SAMPLE_ARTICLES.map(enrichArticleWithZhuyin);
  saveArticles(enriched);
  return enriched;
}

// ---------------- Favorites & Vocabulary Book Storage ----------------

export function getFavoriteWords(): FavoriteWord[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    console.error('Failed to load favorites:', e);
    return [];
  }
}

export function saveFavoriteWords(favorites: FavoriteWord[]): void {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch (e) {
    console.error('Failed to save favorites:', e);
  }
}

export function toggleFavoriteWord(
  articleId: string,
  articleTitle: string,
  word: SegmentedWord
): { isFavorite: boolean; favorites: FavoriteWord[] } {
  const favorites = getFavoriteWords();
  const existingIdx = favorites.findIndex(
    (f) => f.word.text === word.text || (f.word.id && f.word.id === word.id)
  );

  let isFav = false;
  if (existingIdx >= 0) {
    favorites.splice(existingIdx, 1);
    isFav = false;
  } else {
    favorites.unshift({
      id: generateId('fav'),
      articleId,
      articleTitle,
      word,
      addedAt: new Date().toISOString(),
    });
    isFav = true;
  }

  saveFavoriteWords(favorites);
  return { isFavorite: isFav, favorites };
}

export function isWordFavorite(wordText: string): boolean {
  const favorites = getFavoriteWords();
  return favorites.some((f) => f.word.text === wordText);
}
