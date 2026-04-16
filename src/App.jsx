import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quizData } from './data/questions';
import { Trophy, Clock, ArrowRight, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

function App() {
  const [gameState, setGameState] = useState('START'); // START, QUIZ, RESULTS
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [answers, setAnswers] = useState([]);

  const startQuiz = (subject) => {
    setSelectedSubject(subject);
    setGameState('QUIZ');
    setCurrentQuestionIndex(0);
    setScore(0);
    setTimeLeft(30);
    setAnswers([]);
  };

  const handleAnswer = useCallback((selectedOption) => {
    const questions = quizData[selectedSubject];
    const isCorrect = selectedOption === questions[currentQuestionIndex].answer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setAnswers((prev) => [...prev, {
      question: questions[currentQuestionIndex].question,
      selected: selectedOption,
      correct: questions[currentQuestionIndex].answer,
      isCorrect
    }]);

    if (currentQuestionIndex + 1 < questions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setTimeLeft(30);
    } else {
      setGameState('RESULTS');
    }
  }, [selectedSubject, currentQuestionIndex]);

  useEffect(() => {
    let timer;
    if (gameState === 'QUIZ' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (gameState === 'QUIZ' && timeLeft === 0) {
      handleAnswer(null); // Time out
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft, handleAnswer]);

  const restart = () => {
    setGameState('START');
    setSelectedSubject(null);
  };

  const progress = selectedSubject ? ((currentQuestionIndex + 1) / quizData[selectedSubject].length) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col items-center justify-center p-4 font-sans">
      <AnimatePresence mode="wait">
        {gameState === 'START' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center max-w-2xl w-full"
          >
            <div className="mb-8 flex justify-center">
              <div className="bg-blue-500/10 p-4 rounded-full">
                <Trophy className="w-16 h-16 text-blue-500" />
              </div>
            </div>
            <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
              NEET Mastery Quiz
            </h1>
            <p className="text-slate-400 text-lg mb-10">
              Test your knowledge and prepare for your medical entrance exam with our comprehensive question bank.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {Object.keys(quizData).map((subject) => (
                <motion.button
                  key={subject}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => startQuiz(subject)}
                  className="group relative overflow-hidden bg-slate-800/50 border border-slate-700 p-6 rounded-2xl transition-all hover:border-blue-500/50 hover:bg-slate-800"
                >
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-1">{subject}</h3>
                    <p className="text-sm text-slate-500 group-hover:text-slate-400">
                      {quizData[subject].length} Questions
                    </p>
                  </div>
                  <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowRight className="w-5 h-5 text-blue-500" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {gameState === 'QUIZ' && (
          <motion.div
            key="quiz"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-2xl bg-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm"
          >
            <div className="flex justify-between items-center mb-8">
              <div className="space-y-1">
                <span className="text-blue-400 text-sm font-bold uppercase tracking-wider">{selectedSubject}</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-48 bg-slate-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-blue-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                    />
                  </div>
                  <span className="text-xs text-slate-500 font-medium">
                    {currentQuestionIndex + 1}/{quizData[selectedSubject].length}
                  </span>
                </div>
              </div>
              <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border ${timeLeft < 10 ? 'bg-red-500/10 border-red-500/50 text-red-400' : 'bg-slate-700/50 border-slate-600 text-slate-300'}`}>
                <Clock className="w-4 h-4" />
                <span className="font-mono font-bold text-lg">
                  0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestionIndex}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-bold mb-8 leading-relaxed">
                  {quizData[selectedSubject][currentQuestionIndex].question}
                </h2>
                <div className="space-y-3">
                  {quizData[selectedSubject][currentQuestionIndex].options.map((option, idx) => (
                    <motion.button
                      key={option}
                      whileHover={{ x: 8, backgroundColor: 'rgba(51, 65, 85, 0.8)' }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(option)}
                      className="w-full text-left p-5 rounded-2xl bg-slate-800/50 border border-slate-700 transition-all flex items-center justify-between group"
                    >
                      <span className="flex items-center gap-4">
                        <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-700 text-slate-400 text-sm font-bold group-hover:bg-blue-500 group-hover:text-white transition-colors">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="text-lg font-medium">{option}</span>
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}

        {gameState === 'RESULTS' && (
          <motion.div
            key="results"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center max-w-2xl w-full"
          >
            <div className="bg-slate-800/50 border border-slate-700 rounded-3xl p-10 backdrop-blur-sm">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 animate-pulse" />
                  <Trophy className="w-20 h-20 text-yellow-500 relative z-10" />
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-2">Quiz Completed!</h2>
              <p className="text-slate-400 mb-8">Great effort! Here's how you performed.</p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-700/30 p-6 rounded-2xl border border-slate-600/50">
                  <p className="text-slate-400 text-sm font-medium uppercase mb-1">Score</p>
                  <p className="text-3xl font-bold text-blue-400">{score}/{quizData[selectedSubject].length}</p>
                </div>
                <div className="bg-slate-700/30 p-6 rounded-2xl border border-slate-600/50">
                  <p className="text-slate-400 text-sm font-medium uppercase mb-1">Accuracy</p>
                  <p className="text-3xl font-bold text-green-400">
                    {Math.round((score / quizData[selectedSubject].length) * 100)}%
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-8 text-left max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {answers.map((ans, i) => (
                  <div key={i} className={`p-4 rounded-xl border ${ans.isCorrect ? 'bg-green-500/5 border-green-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
                    <div className="flex items-start gap-3">
                      {ans.isCorrect ? <CheckCircle2 className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" /> : <XCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />}
                      <div>
                        <p className="font-medium text-slate-200 mb-1">{ans.question}</p>
                        <p className="text-sm">
                          <span className="text-slate-500 text-xs uppercase font-bold mr-2">Your Answer:</span>
                          <span className={ans.isCorrect ? 'text-green-400' : 'text-red-400'}>{ans.selected || 'Timed Out'}</span>
                        </p>
                        {!ans.isCorrect && (
                          <p className="text-sm mt-1">
                            <span className="text-slate-500 text-xs uppercase font-bold mr-2">Correct:</span>
                            <span className="text-green-400">{ans.correct}</span>
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={restart}
                className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-bold transition-all transform hover:scale-[1.02] active:scale-[0.98]"
              >
                <RotateCcw className="w-5 h-5" />
                Try Another Subject
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
