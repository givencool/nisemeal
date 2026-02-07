
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-indigo-600 to-purple-600 pt-16 pb-32 px-6">
      <div className="max-w-6xl mx-auto text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
              <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
              <path d="M7 2v20" />
              <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">학교 급식 정보 조회</h1>
        </div>
        <p className="text-indigo-100 text-lg opacity-90">
          전국의 학교 식단을 날짜별로 간편하게 확인해보세요.
        </p>
      </div>
    </header>
  );
};

export default Header;
