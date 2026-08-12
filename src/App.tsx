import React, { useState, useEffect, useCallback } from 'react';
import { Article, SegmentedWord, AppMode, ArticleQuiz } from './types';
import {
  getSavedArticles,
  getActiveArticleId,
  setActiveArticleId,
  saveSingleArticle,
  deleteArticle,
  restoreDefaultArticles,
  generateId,
  enrichArticleWithZhuyin,
} from './services/storage';
import { Header } from './components/Header';
import { StudentReader } from './components/StudentReader';
import { WordDetailPage } from './components/WordDetailPage';
import { TeacherEditor } from './components/TeacherEditor';
import { ArticleListModal } from './components/ArticleListModal';
import { VocabularyModal } from './components/VocabularyModal';
import { QuizModal } from './components/QuizModal';
import { SettingsModal } from './components/SettingsModal';
import { useFavorites } from './hooks/useFavorites';
import { pinyinToZhuyin } from './utils/pinyinToZhuyin';
import { autoSegmentChineseText } from './utils/chineseTokenizer';

export default function App() {
  // 1. Application Mode: 'student' or 'teacher'
  const [mode, setMode] = useState<AppMode>('student');

  // 2. Saved Articles & Active Article State
  const [articles, setArticles] = useState<Article[]>([]);
  const [activeArticleId, setActiveId] = useState<string>('');

  // 3. Navigation View State: 'reader' | 'word-detail' | 'teacher-editor'
  const [currentView, setCurrentView] = useState<'reader' | 'word-detail' | 'teacher-editor'>('reader');
  const [selectedWord, setSelectedWord] = useState<SegmentedWord | null>(null);

  // 4. Modals State
  const [isArticleModalOpen, setIsArticleModalOpen] = useState<boolean>(false);
  const [isVocabularyModalOpen, setIsVocabularyModalOpen] = useState<boolean>(false);
  const [isQuizModalOpen, setIsQuizModalOpen] = useState<boolean>(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);

  // 5. Favorites Hook
  const { favorites, toggleFavorite, refreshFavorites } = useFavorites();

  // Initialize articles on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const modeParam = params.get('mode');
    if (modeParam === 'teacher') {
      setMode('teacher');
    }

    const loadedArticles = getSavedArticles();
    setArticles(loadedArticles);

    const savedActiveId = getActiveArticleId();
    if (loadedArticles.some((a) => a.id === savedActiveId)) {
      setActiveId(savedActiveId);
    } else if (loadedArticles.length > 0) {
      setActiveId(loadedArticles[0].id);
    }
  }, []);

  const activeArticle = articles.find((a) => a.id === activeArticleId) || articles[0];

  // Handle Mode Change
  const handleModeChange = (newMode: AppMode) => {
    setMode(newMode);
    if (newMode === 'teacher') {
      if (currentView === 'reader') {
        setCurrentView('teacher-editor');
      }
    } else {
      setCurrentView('reader');
    }
  };

  // Handle Article Selection
  const handleSelectArticle = (article: Article) => {
    setActiveId(article.id);
    setActiveArticleId(article.id);
    setSelectedWord(null);
    setCurrentView(mode === 'teacher' ? 'teacher-editor' : 'reader');
  };

  // Handle Word Click -> Direct Jump to Word Detail Page
  const handleSelectWord = (word: SegmentedWord) => {
    setSelectedWord(word);
    setCurrentView('word-detail');
  };

  // Handle Return to Article View from Word Detail Page
  const handleBackToArticle = () => {
    setCurrentView(mode === 'teacher' ? 'teacher-editor' : 'reader');
    setSelectedWord(null);
  };

  // Handle Save Article from Teacher Editor or Word Detail Edit
  const handleSaveArticle = useCallback((updatedArticle: Article) => {
    const updatedList = saveSingleArticle(updatedArticle);
    setArticles(updatedList);
    setActiveId(updatedArticle.id);
  }, []);

  // Handle Word Detail Inline Update
  const handleUpdateSingleWord = (updatedWord: SegmentedWord) => {
    if (!activeArticle) return;
    const exists = activeArticle.words.some((w) => w.id === updatedWord.id);
    let updatedWords: SegmentedWord[];
    if (exists) {
      updatedWords = activeArticle.words.map((w) =>
        w.id === updatedWord.id ? updatedWord : w
      );
    } else {
      updatedWords = [...activeArticle.words, updatedWord];
    }
    const updatedArticle = { ...activeArticle, words: updatedWords };
    handleSaveArticle(updatedArticle);
    setSelectedWord(updatedWord);
  };

  // Handle Add New Article in Teacher Mode
  const handleAddNewArticle = () => {
    const defaultContent = '在美麗的大自然中，我們每天認真學習中文，快樂地閱讀與成長。';
    const initialWords = autoSegmentChineseText(defaultContent);
    const newArticle: Article = {
      id: generateId('art'),
      title: '新自編課文',
      titlePinyin: 'xīn zì biān kè wén',
      titleZhuyin: 'ㄒㄧㄣ ㄗˋ ㄅㄧㄢ ㄎㄜˋ ㄨㄣˊ',
      level: '初級',
      category: '自訂課文',
      author: '授課教師',
      content: defaultContent,
      words: initialWords,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
    };

    const updatedList = saveSingleArticle(newArticle);
    setArticles(updatedList);
    setActiveId(newArticle.id);
    setActiveArticleId(newArticle.id);
    setMode('teacher');
    setCurrentView('teacher-editor');
  };

  // Handle Delete Article
  const handleDeleteArticle = (articleId: string) => {
    const updatedList = deleteArticle(articleId);
    setArticles(updatedList);
    if (updatedList.length > 0) {
      setActiveId(updatedList[0].id);
      setActiveArticleId(updatedList[0].id);
    }
    setCurrentView('reader');
  };

  // Handle Restore Default Articles
  const handleRestoreDefaults = () => {
    if (confirm('確定要恢復預設的經典華語範例課文嗎？')) {
      const defaults = restoreDefaultArticles();
      setArticles(defaults);
      setActiveId(defaults[0].id);
      setActiveArticleId(defaults[0].id);
      setCurrentView('reader');
    }
  };

  // Handle Save Quiz to Active Article
  const handleSaveQuiz = (quiz: ArticleQuiz) => {
    if (!activeArticle) return;
    const updatedArticle = { ...activeArticle, quiz };
    handleSaveArticle(updatedArticle);
  };

  if (!activeArticle) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100 text-stone-600 font-serif">
        載入華語互動閱讀教學平台中...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-100 font-sans text-stone-900 antialiased selection:bg-amber-200 selection:text-amber-900">
      {/* Header Navigation Bar */}
      <Header
        mode={mode}
        onModeChange={handleModeChange}
        activeArticle={activeArticle}
        onOpenArticleList={() => setIsArticleModalOpen(true)}
        onOpenNewArticle={handleAddNewArticle}
        onOpenVocabulary={() => setIsVocabularyModalOpen(true)}
        onOpenQuiz={() => setIsQuizModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
        favoritesCount={favorites.length}
      />

      {/* Main View Router */}
      <main>
        {currentView === 'word-detail' && selectedWord ? (
          <WordDetailPage
            key={`${activeArticle.id}-${selectedWord.id}`}
            word={selectedWord}
            article={activeArticle}
            mode={mode}
            onBackToArticle={handleBackToArticle}
            onUpdateWord={handleUpdateSingleWord}
          />
        ) : currentView === 'teacher-editor' && mode === 'teacher' ? (
          <TeacherEditor
            key={activeArticle.id}
            article={activeArticle}
            onSaveArticle={handleSaveArticle}
            onDeleteArticle={handleDeleteArticle}
            onSelectWordDetail={handleSelectWord}
            onOpenSettings={() => setIsSettingsModalOpen(true)}
            onBackToReader={() => handleModeChange('student')}
          />
        ) : (
          <StudentReader
            key={activeArticle.id}
            article={activeArticle}
            mode={mode}
            onSelectWord={handleSelectWord}
            onOpenArticleList={() => setIsArticleModalOpen(true)}
            onOpenQuiz={() => setIsQuizModalOpen(true)}
            onOpenVocabulary={() => setIsVocabularyModalOpen(true)}
            favoritesCount={favorites.length}
            onRefreshFavorites={refreshFavorites}
          />
        )}
      </main>

      {/* Article Selection Modal */}
      <ArticleListModal
        isOpen={isArticleModalOpen}
        onClose={() => setIsArticleModalOpen(false)}
        articles={articles}
        activeArticleId={activeArticleId}
        onSelectArticle={handleSelectArticle}
        onRestoreDefaults={handleRestoreDefaults}
        onDeleteArticle={handleDeleteArticle}
        mode={mode}
        onAddNewArticle={handleAddNewArticle}
      />

      {/* Vocabulary Book & Flashcards Modal */}
      <VocabularyModal
        isOpen={isVocabularyModalOpen}
        onClose={() => setIsVocabularyModalOpen(false)}
        favorites={favorites}
        onRemoveFavorite={(wordText) => {
          toggleFavorite(activeArticle.id, activeArticle.title, {
            id: '',
            text: wordText,
            pinyin: '',
          });
        }}
        onSelectWord={(word, articleId) => {
          const targetArt = articles.find((a) => a.id === articleId) || activeArticle;
          setActiveId(targetArt.id);
          setSelectedWord(word);
          setCurrentView('word-detail');
        }}
      />

      {/* AI Reading Comprehension Quiz Modal */}
      <QuizModal
        isOpen={isQuizModalOpen}
        onClose={() => setIsQuizModalOpen(false)}
        article={activeArticle}
        onSaveQuiz={handleSaveQuiz}
      />

      {/* Gemini API Settings Modal */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
      />
    </div>
  );
}
