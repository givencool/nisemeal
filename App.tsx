
import React, { useState } from 'react';
import Header from './components/Header';
import SearchForm from './components/SearchForm';
import MealCard from './components/MealCard';
import { fetchSchoolInfo, fetchMealInfo } from './services/neisService';
import { MealInfo, SearchParams, SchoolInfo } from './types';

const App: React.FC = () => {
  const [meals, setMeals] = useState<MealInfo[]>([]);
  const [selectedSchool, setSelectedSchool] = useState<SchoolInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setIsLoading(true);
    setError(null);
    setMeals([]);

    try {
      // Step 1: Find School Code
      const schoolList = await fetchSchoolInfo(params.officeCode, params.schoolName);
      
      if (schoolList.length === 0) {
        setError("해당 학교를 찾을 수 없습니다. 교육청과 학교명을 확인해주세요.");
        setIsLoading(false);
        return;
      }

      // We take the first school found (usually the intended one)
      const school = schoolList[0];
      setSelectedSchool(school);

      // Step 2: Fetch Meals
      const mealList = await fetchMealInfo(
        school.ATPT_OFCDC_SC_CODE,
        school.SD_SCHUL_CODE,
        params.startDate,
        params.endDate
      );

      if (mealList.length === 0) {
        setError("조회된 기간에 급식 정보가 없습니다.");
      } else {
        setMeals(mealList);
      }
    } catch (err) {
      setError("데이터를 불러오는 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header />
      
      <main className="flex-grow max-w-6xl mx-auto w-full px-6 pb-20">
        <SearchForm onSearch={handleSearch} isLoading={isLoading} />

        {/* Selected School Info Bar */}
        {selectedSchool && (
          <div className="mt-8 bg-indigo-50 border border-indigo-100 rounded-xl px-4 py-3 flex items-center gap-3 text-indigo-700 font-medium">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-indigo-500">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            현재 선택된 학교: <span className="font-bold underline">{selectedSchool.SCHUL_NM}</span>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mt-12 text-center p-12 bg-white rounded-2xl shadow-sm border border-red-100">
            <div className="inline-block p-4 bg-red-50 rounded-full mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            </div>
            <p className="text-slate-600 text-lg font-medium">{error}</p>
          </div>
        )}

        {/* Initial Empty State */}
        {!selectedSchool && !error && !isLoading && (
          <div className="mt-12 text-center p-20 bg-white rounded-2xl shadow-sm border border-dashed border-slate-200">
            <div className="inline-block p-4 bg-slate-50 rounded-full mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-300">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-400">조회할 학교를 검색해주세요</h3>
            <p className="text-slate-400 mt-2">전국의 초, 중, 고등학교 식단을 한눈에 볼 수 있습니다.</p>
          </div>
        )}

        {/* Results Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {meals.map((meal, index) => (
            <MealCard key={`${meal.MLSV_YMD}-${meal.MMEAL_SC_NM}-${index}`} meal={meal} />
          ))}
        </div>
      </main>

      <footer className="py-8 border-t border-slate-200 bg-white text-center">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-slate-500 font-medium mb-1">© NEIS 학교 급식 조회 매니저</p>
          <p className="text-slate-400 text-xs">
            이 서비스는 교육부 나이스 오픈 API를 연동하여 제공됩니다.
          </p>
          <p className="text-slate-400 text-xs mt-1">개발자: 이상민</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
