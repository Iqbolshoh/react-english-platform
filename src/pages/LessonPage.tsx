import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Play, Volume2, CheckCircle, ArrowRight, ArrowLeft, Book, FileText } from 'lucide-react';
import { useUser } from '../contexts/UserContext';

const LessonPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addXP, addCoins } = useUser();
  const [currentSection, setCurrentSection] = useState(0);
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [wrongTasks, setWrongTasks] = useState<number[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // Mock lesson data
  const lesson = {
    id: parseInt(id || '1'),
    title: 'Family & Relationships',
    description: 'Learn to talk about your family members and relationships',
    sections: [
      {
        type: 'text',
        title: 'Reading: My Family',
        content: `My name is Sarah and I have a wonderful family. I live with my parents, my younger brother Tom, and our pet dog Max. My father works as a teacher at the local school, and my mother is a nurse at the hospital. We are a close-knit family and spend a lot of time together.

Every Sunday, we have family dinner with my grandparents. My grandmother always cooks delicious traditional food, and my grandfather tells us interesting stories about his childhood. Tom and I love listening to these stories.

I have two aunts and one uncle. Aunt Mary lives nearby with her husband and their twin daughters. Uncle John lives in another city, but he visits us during holidays. Family gatherings are always fun and full of laughter.`
      },
      {
        type: 'video',
        title: 'Video: Family Relationships',
        videoId: 'dQw4w9WgXcQ',
        description: 'Watch this video to learn common family vocabulary and pronunciation'
      },
      {
        type: 'grammar',
        title: 'Grammar: Possessive Adjectives',
        rules: [
          {
            rule: 'Use possessive adjectives before nouns to show ownership',
            examples: ['My family is small', 'Your brother is tall', 'Her sister is a doctor']
          },
          {
            rule: 'Possessive adjectives: my, your, his, her, its, our, their',
            examples: ['This is our house', 'Their children are playing', 'His father works here']
          }
        ]
      },
      {
        type: 'vocabulary',
        title: 'Family Vocabulary',
        words: [
          { word: 'mother', meaning: 'female parent', example: 'My mother is kind', audio: 'mother.mp3' },
          { word: 'father', meaning: 'male parent', example: 'His father is a doctor', audio: 'father.mp3' },
          { word: 'brother', meaning: 'male sibling', example: 'I have one brother', audio: 'brother.mp3' },
          { word: 'sister', meaning: 'female sibling', example: 'She has two sisters', audio: 'sister.mp3' },
          { word: 'grandmother', meaning: 'mother of parent', example: 'My grandmother is 80', audio: 'grandmother.mp3' },
          { word: 'grandfather', meaning: 'father of parent', example: 'His grandfather is wise', audio: 'grandfather.mp3' },
          { word: 'aunt', meaning: 'sister of parent', example: 'My aunt lives nearby', audio: 'aunt.mp3' },
          { word: 'uncle', meaning: 'brother of parent', example: 'Uncle John is funny', audio: 'uncle.mp3' },
          { word: 'cousin', meaning: 'child of aunt/uncle', example: 'My cousin is my age', audio: 'cousin.mp3' },
          { word: 'nephew', meaning: 'son of sibling', example: 'My nephew is cute', audio: 'nephew.mp3' }
        ]
      },
      {
        type: 'tasks',
        title: 'Practice Tasks',
        tasks: [
          {
            type: 'fill-blank',
            question: 'Complete: ___ mother is a teacher.',
            options: ['My', 'Me', 'Mine', 'I'],
            correct: 0
          },
          {
            type: 'translate',
            question: 'Translate: "Моя семья большая"',
            answer: 'My family is big'
          },
          {
            type: 'match',
            question: 'Match family members with descriptions',
            pairs: [
              { left: 'aunt', right: 'sister of your parent' },
              { left: 'nephew', right: 'son of your sibling' },
              { left: 'cousin', right: 'child of your aunt or uncle' }
            ]
          }
        ]
      }
    ]
  };

  const currentSectionData = lesson.sections[currentSection];

  const handleTaskComplete = (taskIndex: number) => {
    if (!completedTasks.includes(taskIndex)) {
      setCompletedTasks([...completedTasks, taskIndex]);
      setWrongTasks(wrongTasks.filter(i => i !== taskIndex));
      addXP(10);
      addCoins(2);
    }
  };

  // Only a correct answer completes a task; a wrong one shows a hint instead.
  const checkAnswer = (taskIndex: number, isCorrect: boolean) => {
    if (isCorrect) {
      handleTaskComplete(taskIndex);
    } else if (!completedTasks.includes(taskIndex) && !wrongTasks.includes(taskIndex)) {
      setWrongTasks([...wrongTasks, taskIndex]);
    }
  };

  const normalize = (text: string) => text.toLowerCase().replace(/[^a-z\s]/g, '').replace(/\s+/g, ' ').trim();

  const handleSectionComplete = () => {
    if (currentSection < lesson.sections.length - 1) {
      setCurrentSection(currentSection + 1);
    } else {
      // Lesson completed
      addXP(50);
      addCoins(10);
      navigate('/dashboard');
    }
  };

  const renderSection = () => {
    switch (currentSectionData.type) {
      case 'text':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="h-6 w-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentSectionData.title}
              </h2>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="prose dark:prose-invert max-w-none">
                {(currentSectionData.content ?? '').split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        );

      case 'video':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Play className="h-6 w-6 text-primary-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentSectionData.title}
              </h2>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                <div className="text-center">
                  <Play className="h-16 w-16 text-primary-600 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Video Player (YouTube: {currentSectionData.videoId})
                  </p>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                {currentSectionData.description}
              </p>
            </div>
          </div>
        );

      case 'grammar':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Book className="h-6 w-6 text-yellow-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentSectionData.title}
              </h2>
            </div>
            <div className="space-y-4">
              {currentSectionData.rules?.map((rule, index) => (
                <div key={index} className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-6 border border-yellow-200 dark:border-yellow-700">
                  <h3 className="text-lg font-semibold text-yellow-800 dark:text-yellow-200 mb-3">
                    {rule.rule}
                  </h3>
                  <div className="space-y-2">
                    {rule.examples.map((example, exIndex) => (
                      <div key={exIndex} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-yellow-600" />
                        <span className="text-yellow-700 dark:text-yellow-300">
                          {example}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'vocabulary':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Book className="h-6 w-6 text-green-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentSectionData.title}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentSectionData.words?.map((word, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {word.word}
                    </h3>
                    <button className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors">
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-2">
                    {word.meaning}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 italic">
                    Example: {word.example}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'tasks':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="h-6 w-6 text-red-600" />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentSectionData.title}
              </h2>
            </div>
            <div className="space-y-6">
              {currentSectionData.tasks?.map((task, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      Task {index + 1}
                    </h3>
                    {completedTasks.includes(index) && (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span className="text-sm font-medium">+10 XP</span>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">
                    {task.question}
                  </p>
                  {wrongTasks.includes(index) && !completedTasks.includes(index) && (
                    <p className="text-sm text-error-600 dark:text-error-400 mb-3">
                      Not quite. Try again!
                    </p>
                  )}
                  {task.type === 'fill-blank' && (
                    <div className="grid grid-cols-2 gap-2">
                      {task.options?.map((option, optIndex) => (
                        <button
                          key={optIndex}
                          onClick={() => checkAnswer(index, optIndex === task.correct)}
                          className="p-3 text-left border border-gray-300 dark:border-gray-600 rounded-lg hover:border-primary-500 transition-colors"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                  {task.type === 'translate' && (
                    <div>
                      <input
                        type="text"
                        placeholder="Your translation..."
                        value={answers[index] ?? ''}
                        onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                        className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                      <button
                        onClick={() => checkAnswer(index, normalize(answers[index] ?? '') === normalize(task.answer ?? ''))}
                        className="mt-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        Check Answer
                      </button>
                    </div>
                  )}
                  {task.type === 'match' && (
                    <div className="space-y-2">
                      {task.pairs?.map((pair, pairIndex) => (
                        <div key={pairIndex} className="flex items-center gap-4">
                          <div className="flex-1 p-2 bg-gray-100 dark:bg-gray-700 rounded">
                            {pair.left}
                          </div>
                          <div className="flex-1 p-2 bg-gray-100 dark:bg-gray-700 rounded">
                            {pair.right}
                          </div>
                        </div>
                      ))}
                      <button
                        onClick={() => handleTaskComplete(index)}
                        className="mt-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        Check Matches
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
          <span>Lesson {lesson.id}</span>
          <span>•</span>
          <span>Section {currentSection + 1} of {lesson.sections.length}</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {lesson.title}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          {lesson.description}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Progress
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {Math.round(((currentSection + 1) / lesson.sections.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-primary-600 to-secondary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentSection + 1) / lesson.sections.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Section Content */}
      <div className="mb-8">
        {renderSection()}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => currentSection > 0 && setCurrentSection(currentSection - 1)}
          disabled={currentSection === 0}
          className="flex items-center gap-2 px-6 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Previous
        </button>

        <button
          onClick={handleSectionComplete}
          className="flex items-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
        >
          {currentSection < lesson.sections.length - 1 ? 'Next' : 'Complete Lesson'}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default LessonPage;