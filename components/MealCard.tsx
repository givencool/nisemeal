
import React from 'react';
import { MealInfo } from '../types';

interface MealCardProps {
  meal: MealInfo;
}

const MealCard: React.FC<MealCardProps> = ({ meal }) => {
  // Parsing date from YYYYMMDD to YYYY년 MM월 DD일
  const year = meal.MLSV_YMD.substring(0, 4);
  const month = meal.MLSV_YMD.substring(4, 6);
  const day = meal.MLSV_YMD.substring(6, 8);
  const formattedDate = `${year}년 ${month}월 ${day}일`;

  // Menu items are usually returned with <br/> or separated by some string.
  // The NEIS API often provides menu items as one string with <br/> tags.
  const menuItems = meal.DDISH_NM
    .split('<br/>')
    .map(item => item.trim())
    // Clean up characters like (5.6.13) which represent allergens
    .map(item => item.replace(/\([0-9.]+\)/g, '').trim())
    .filter(item => item.length > 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-1">{formattedDate}</h3>
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-sm font-medium">
            {meal.MMEAL_SC_NM}
          </span>
        </div>
        <div className="text-right">
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold">
            {meal.CAL_INFO}
          </span>
        </div>
      </div>

      <div className="mt-4 flex-grow">
        <h4 className="text-sm font-semibold text-slate-400 mb-3 uppercase tracking-wider">오늘의 메뉴</h4>
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index} className="text-slate-700 font-medium">
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MealCard;
