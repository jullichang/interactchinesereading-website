import { useState, useEffect, useCallback } from 'react';
import { FavoriteWord, SegmentedWord } from '../types';
import {
  getFavoriteWords,
  toggleFavoriteWord as storageToggleFavorite,
  isWordFavorite as storageIsWordFavorite,
} from '../services/storage';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteWord[]>([]);

  useEffect(() => {
    setFavorites(getFavoriteWords());
  }, []);

  const toggleFavorite = useCallback((articleId: string, articleTitle: string, word: SegmentedWord) => {
    const result = storageToggleFavorite(articleId, articleTitle, word);
    setFavorites([...result.favorites]);
    return result.isFavorite;
  }, []);

  const isFavorite = useCallback(
    (wordText: string) => {
      return favorites.some((f) => f.word.text === wordText);
    },
    [favorites]
  );

  const refreshFavorites = useCallback(() => {
    setFavorites(getFavoriteWords());
  }, []);

  return {
    favorites,
    toggleFavorite,
    isFavorite,
    refreshFavorites,
  };
}
