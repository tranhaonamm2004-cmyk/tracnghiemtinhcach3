import React from 'react';
import { MbtiResult } from '../types';

interface ResultProps {
  resultData: MbtiResult;
  onRestart: () => void;
}

const IconWrapper: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
    <div className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full text-white ${className}`}>
        {children}
    </div>
);

const SectionCard: React.FC<{ title: string; icon: React.ReactNode; iconBg: string; children: React.ReactNode }> = ({ title, icon, iconBg, children }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg transform hover:-translate-y-1 transition-transform duration-300">
        <div className="flex items-center mb-4">
            <IconWrapper className={iconBg}>{icon}</IconWrapper>
            <h3 className="ml-4 text-xl font-bold text-slate-800 dark:text-slate-100">{title}</h3>
        </div>
        {children}
    </div>
);


const ResultComponent: React.FC<ResultProps> = ({ resultData, onRestart }) => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 animate-fade-in">
      <div className="text-center mb-10">
        <p className="text-sky-500 font-semibold">Kết quả của bạn</p>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 dark:text-white mt-2">{resultData.mbtiType}</h1>
        <h2 className="text-2xl md:text-3xl text-slate-600 dark:text-slate-300 mt-2">{resultData.title}</h2>
      </div>

      <div className="bg-white dark:bg-slate-800/50 p-6 md:p-8 rounded-2xl shadow-xl mb-8 backdrop-blur-sm">
        <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed text-center">
            {resultData.introduction}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <SectionCard title="Điểm mạnh sự nghiệp" iconBg="bg-green-500" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-3.152a.563.563 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.563.563 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" /></svg>}>
            <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-300">
                {resultData.careerStrengths.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </SectionCard>
        <SectionCard title="Ngành nghề phù hợp" iconBg="bg-sky-500" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.07a2.25 2.25 0 0 1-2.25 2.25H5.625a2.25 2.25 0 0 1-2.25-2.25v-4.07a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v.075a.75.75 0 0 0 1.5 0V12a2.25 2.25 0 0 1 2.25-2.25h1.5a2.25 2.25 0 0 1 2.25 2.25v.075a.75.75 0 0 0 1.5 0V14.15Z" /></svg>}>
            <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-300">
                {resultData.recommendedCareers.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </SectionCard>
        <SectionCard title="Kỹ năng cần trau dồi" iconBg="bg-amber-500" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M10.343 3.94c.09-.542.56-.94 1.11-.94h1.093c.55 0 1.02.398 1.11.94l.149.894c.07.424.384.764.78.93.398.164.855.142 1.205-.108l.737-.527a1.125 1.125 0 0 1 1.45.12l.773.774c.39.39.44 1.022.12 1.45l-.527.737c-.25.35-.272.806-.108 1.204.165.397.505.71.93.78l.893.15c.543.09.94.56.94 1.11v1.093c0 .55-.397 1.02-.94 1.11l-.893.149c-.425.07-.765.383-.93.78-.165.398-.143.854.108 1.204l.527.738c.32.427.27 1.06-.12 1.45l-.773.773a1.125 1.125 0 0 1-1.449.12l-.738-.527c-.35-.25-.806-.272-1.203-.107-.397.165-.71.505-.78.93l-.15.894c-.09.542-.56.94-1.11.94h-1.094c-.55 0-1.019-.398-1.11-.94l-.149-.894c-.07-.424-.384-.764-.78-.93-.398-.164-.855-.142-1.205.108l-.737.527a1.125 1.125 0 0 1-1.45-.12l-.773-.774a1.125 1.125 0 0 1-.12-1.45l.527-.737c.25-.35.272-.806.108-1.204-.165-.397-.505-.71-.93-.78l-.894-.15c-.542-.09-.94-.56-.94-1.11v-1.093c0-.55.398-1.02.94-1.11l.894-.149c.424-.07.765-.383.93-.78.165-.398.143-.854-.108-1.204l-.527-.738a1.125 1.125 0 0 1 .12-1.45l.773-.773a1.125 1.125 0 0 1 1.45-.12l.737.527c.35.25.807.272 1.204.107.397-.165.71-.505.78-.93l.15-.894Z" /></svg>}>
            <ul className="space-y-2 list-disc list-inside text-slate-600 dark:text-slate-300">
                {resultData.skillsToDevelop.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
        </SectionCard>
        <SectionCard title="Top công ty gợi ý" iconBg="bg-indigo-500" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6h1.5m-1.5 3h1.5m-1.5 3h1.5M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>}>
            <div className="space-y-3">
                {resultData.topCompanies.map((item, i) => (
                    <div key={i} className="p-3 bg-slate-100 dark:bg-slate-700/50 rounded-md">
                        <p className="font-semibold text-slate-800 dark:text-slate-100">{item.name}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{item.field}</p>
                    </div>
                ))}
            </div>
        </SectionCard>
      </div>

       <SectionCard title="Người nổi tiếng cùng nhóm tính cách" iconBg="bg-rose-500" icon={<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>}>
            <div className="flex flex-wrap gap-2">
                {resultData.famousPeople.map((item, i) => (
                    <span key={i} className="px-3 py-1 bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300 text-sm font-medium rounded-full">{item}</span>
                ))}
            </div>
        </SectionCard>

      <div className="bg-sky-100 dark:bg-sky-900/50 p-6 rounded-2xl mt-8 text-center">
        <p className="text-sky-800 dark:text-sky-200">
            {resultData.conclusion}
        </p>
      </div>

      <div className="text-center mt-12">
        <button
          onClick={onRestart}
          className="bg-sky-600 text-white font-bold py-3 px-8 rounded-full hover:bg-sky-700 transition-colors duration-300 shadow-lg transform hover:scale-105"
        >
          Làm lại bài trắc nghiệm
        </button>
      </div>
    </div>
  );
};

export default ResultComponent;
