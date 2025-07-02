import React, { useState } from 'react';
import { Search, Volume2, Star, Filter } from 'lucide-react';

const VocabularyPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [savedWords, setSavedWords] = useState<number[]>([1, 3, 5]);

  // Mock vocabulary data
  const vocabulary = [
    { id: 1, word: 'mother', meaning: 'female parent', example: 'My mother is kind', lesson: 19, level: 'A1' },
    { id: 2, word: 'father', meaning: 'male parent', example: 'His father is a doctor', lesson: 19, level: 'A1' },
    { id: 3, word: 'brother', meaning: 'male sibling', example: 'I have one brother', lesson: 19, level: 'A1' },
    { id: 4, word: 'sister', meaning: 'female sibling', example: 'She has two sisters', lesson: 19, level: 'A1' },
    { id: 5, word: 'grandmother', meaning: 'mother of parent', example: 'My grandmother is 80', lesson: 19, level: 'A1' },
    { id: 6, word: 'beautiful', meaning: 'attractive, pretty', example: 'The sunset is beautiful', lesson: 18, level: 'A1' },
    { id: 7, word: 'important', meaning: 'having great significance', example: 'Education is important', lesson: 17, level: 'A2' },
    { id: 8, word: 'understand', meaning: 'comprehend the meaning', example: 'I understand English', lesson: 16, level: 'A2' },
  ];

  const filteredVocabulary = vocabulary.filter(word => {
    const matchesSearch = word.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         word.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'saved') {
      return matchesSearch && savedWords.includes(word.id);
    }
    
    return matchesSearch;
  });

  const toggleSaveWord = (wordId: number) => {
    if (savedWords.includes(wordId)) {
      setSavedWords(savedWords.filter(id => id !== wordId));
    } else {
      setSavedWords([...savedWords, wordId]);
    }
  };

  const playAudio = (word: string) => {
    // Mock audio playback
    console.log(`Playing audio for: ${word}`);
  };

  const tabs = [
    { id: 'all', label: 'All Words', count: vocabulary.length },
    { id: 'saved', label: 'Saved Words', count: savedWords.length },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Vocabulary Book
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Review and practice your learned vocabulary
        </p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder="Search words or meanings..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>

      {/* Vocabulary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVocabulary.map((word) => (
          <div
            key={word.id}
            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                  {word.word}
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    word.level === 'A1' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                      : 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
                  }`}>
                    {word.level}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Lesson {word.lesson}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => playAudio(word.word)}
                  className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
                <button
                  onClick={() => toggleSaveWord(word.id)}
                  className={`p-2 rounded-lg transition-colors ${
                    savedWords.includes(word.id)
                      ? 'text-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
                      : 'text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <Star className={`h-4 w-4 ${savedWords.includes(word.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-gray-600 dark:text-gray-400 font-medium">
                  {word.meaning}
                </p>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  <span className="font-medium">Example:</span> {word.example}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredVocabulary.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-600 mb-4">
            <Search className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-medium text-gray-900 dark:text-white mb-2">
            No words found
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {activeTab === 'saved' 
              ? "You haven't saved any words yet. Click the star icon to save words for later review."
              : "Try adjusting your search terms or browse all vocabulary."
            }
          </p>
        </div>
      )}

      {/* Stats Footer */}
      <div className="mt-12 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-900/20 dark:to-secondary-900/20 rounded-xl p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">
              {vocabulary.length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Total Words Learned
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-secondary-600 dark:text-secondary-400">
              {savedWords.length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Words Saved for Review
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent-600 dark:text-accent-400">
              {vocabulary.filter(w => w.level === 'A2').length}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Advanced Level Words
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VocabularyPage;