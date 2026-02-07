
import React, { useState } from 'react';
import { OFFICES } from '../constants';
import { SearchParams } from '../types';

interface SearchFormProps {
  onSearch: (params: SearchParams) => void;
  isLoading: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, isLoading }) => {
  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  
  const [params, setParams] = useState<SearchParams>({
    officeCode: OFFICES[0].code,
    schoolName: '',
    startDate: today,
    endDate: nextWeek,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.schoolName.trim()) {
      alert("학교명을 입력해주세요.");
      return;
    }
    onSearch(params);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 -mt-20 border border-slate-100">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
        <div className="md:col-span-3">
          <label className="block text-sm font-semibold text-slate-700 mb-2">교육청 선택</label>
          <select 
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all cursor-pointer"
            value={params.officeCode}
            onChange={(e) => setParams({ ...params, officeCode: e.target.value })}
          >
            {OFFICES.map((office) => (
              <option key={office.code} value={office.code}>{office.name}</option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label className="block text-sm font-semibold text-slate-700 mb-2">학교명 입력</label>
          <input 
            type="text"
            placeholder="예: 재현고등학교"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
            value={params.schoolName}
            onChange={(e) => setParams({ ...params, schoolName: e.target.value })}
          />
        </div>

        <div className="md:col-span-4">
          <label className="block text-sm font-semibold text-slate-700 mb-2">조회 기간</label>
          <div className="flex items-center gap-2">
            <input 
              type="date"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              value={params.startDate}
              onChange={(e) => setParams({ ...params, startDate: e.target.value })}
            />
            <span className="text-slate-400">~</span>
            <input 
              type="date"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-700 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all"
              value={params.endDate}
              onChange={(e) => setParams({ ...params, endDate: e.target.value })}
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <button 
            type="submit"
            disabled={isLoading}
            className={`w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
               <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            )}
            조회
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
