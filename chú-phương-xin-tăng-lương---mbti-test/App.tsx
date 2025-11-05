import React, { useState, useCallback } from 'react';
import QuestionComponent from './components/QuestionComponent';
import ResultComponent from './components/ResultComponent';
import { QUESTIONS } from './constants';
import { getMbtiAnalysis } from './services/geminiService';
import { MbtiDimension, MbtiResult } from './types';

type GameState = 'start' | 'quiz' | 'loading' | 'result' | 'error';

const LoadingIndicator = () => (
    <div className="flex flex-col items-center justify-center h-full space-y-4">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-sky-500"></div>
        <p className="text-slate-600 dark:text-slate-300 text-lg">Đang phân tích kết quả của bạn...</p>
        <p className="text-slate-500 dark:text-slate-400 max-w-sm text-center">AI đang tổng hợp những lời khuyên sự nghiệp tốt nhất dành cho bạn. Vui lòng chờ trong giây lát.</p>
    </div>
);

const ErrorDisplay: React.FC<{ message: string; onRetry: () => void }> = ({ message, onRetry }) => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16 text-red-500 mb-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
        </svg>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">Đã có lỗi xảy ra</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">{message}</p>
        <button onClick={onRetry} className="bg-sky-600 text-white font-bold py-2 px-6 rounded-full hover:bg-sky-700 transition-colors">
            Thử lại
        </button>
    </div>
);

const StartScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => (
    <div className="text-center p-8">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 dark:text-white leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-indigo-500">CHÚ PHƯƠNG</span>
            <br />
            <span className="text-3xl md:text-5xl">XIN TĂNG LƯƠNG</span>
        </h1>
        <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Khám phá tiềm năng bản thân và tìm ra con đường sự nghiệp phù hợp nhất với bạn qua bài trắc nghiệm tính cách MBTI.
        </p>
        <div className="mt-10">
            <button
                onClick={onStart}
                className="bg-sky-600 text-white font-bold text-xl py-4 px-10 rounded-full hover:bg-sky-700 transition-all duration-300 shadow-lg transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-sky-300 dark:focus:ring-sky-800"
            >
                Bắt đầu ngay
            </button>
        </div>
    </div>
);

const App: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>('start');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState<MbtiDimension[]>([]);
    const [resultData, setResultData] = useState<MbtiResult | null>(null);
    const [errorMessage, setErrorMessage] = useState('');

    const handleAnswer = (type: MbtiDimension) => {
        const newAnswers = [...answers, type];
        setAnswers(newAnswers);

        if (currentQuestionIndex < QUESTIONS.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            processResults(newAnswers);
        }
    };

    const processResults = useCallback(async (finalAnswers: MbtiDimension[]) => {
        setGameState('loading');
        try {
            const scores: Record<string, number> = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
            finalAnswers.forEach(answer => {
                scores[answer]++;
            });

            const mbtiType = [
                scores['E'] > scores['I'] ? 'E' : 'I',
                scores['S'] > scores['N'] ? 'S' : 'N',
                scores['T'] > scores['F'] ? 'T' : 'F',
                scores['J'] > scores['P'] ? 'J' : 'P'
            ].join('');

            const analysis = await getMbtiAnalysis(mbtiType);
            setResultData(analysis);
            setGameState('result');
        } catch (error) {
            const message = error instanceof Error ? error.message : "Đã xảy ra lỗi không xác định.";
            setErrorMessage(message);
            setGameState('error');
        }
    }, []);
    
    const handleRestart = () => {
        setGameState('quiz');
        setCurrentQuestionIndex(0);
        setAnswers([]);
        setResultData(null);
        setErrorMessage('');
    };
    
    const handleStart = () => {
        setGameState('quiz');
    };

    const renderContent = () => {
        switch (gameState) {
            case 'start':
                return <StartScreen onStart={handleStart} />;
            case 'quiz':
                return (
                    <QuestionComponent
                        questionData={QUESTIONS[currentQuestionIndex]}
                        onAnswer={handleAnswer}
                        questionNumber={currentQuestionIndex + 1}
                        totalQuestions={QUESTIONS.length}
                    />
                );
            case 'loading':
                return <LoadingIndicator />;
            case 'result':
                return resultData && <ResultComponent resultData={resultData} onRestart={handleRestart} />;
            case 'error':
                return <ErrorDisplay message={errorMessage} onRetry={() => processResults(answers)} />;
            default:
                return null;
        }
    };

    return (
        <main className="min-h-screen w-full flex items-center justify-center font-sans bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-50 transition-colors duration-500">
            <div className="container mx-auto px-4 py-8">
                {renderContent()}
            </div>
        </main>
    );
};

export default App;
