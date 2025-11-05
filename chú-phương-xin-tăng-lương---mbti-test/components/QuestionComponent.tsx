import React from 'react';
import { Question, MbtiDimension } from '../types';

interface QuestionProps {
  questionData: Question;
  onAnswer: (type: MbtiDimension) => void;
  questionNumber: number;
  totalQuestions: number;
}

const QuestionComponent: React.FC<QuestionProps> = ({ questionData, onAnswer, questionNumber, totalQuestions }) => {
  const progressPercentage = (questionNumber / totalQuestions) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-8">
      <div className="bg-white dark:bg-slate-800 shadow-2xl rounded-2xl p-6 md:p-10 transition-all duration-500">
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2 text-slate-600 dark:text-slate-400">
            <span className="text-sm font-medium">Câu hỏi</span>
            <span className="text-sm font-semibold">{questionNumber} / {totalQuestions}</span>
          </div>
          <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
            <div 
              className="bg-sky-500 h-2.5 rounded-full transition-all duration-500" 
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 mb-8 text-center min-h-[100px] flex items-center justify-center">
          {questionData.question}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {questionData.options.map((option, index) => (
            <button
              key={index}
              onClick={() => onAnswer(option.type)}
              className="text-left p-5 bg-slate-100 dark:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-sky-100 dark:hover:bg-sky-900 hover:ring-2 hover:ring-sky-500 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              <p className="text-lg">{option.text}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuestionComponent;
