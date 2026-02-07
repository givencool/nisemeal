
import { NEIS_API_KEY } from '../constants';
import { SchoolInfo, MealInfo } from '../types';

const BASE_URL = 'https://open.neis.go.kr/hub';

export const fetchSchoolInfo = async (officeCode: string, schoolName: string): Promise<SchoolInfo[]> => {
  const url = `${BASE_URL}/schoolInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SCHUL_NM=${encodeURIComponent(schoolName)}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.schoolInfo) {
      return data.schoolInfo[1].row;
    }
    return [];
  } catch (error) {
    console.error('Error fetching school info:', error);
    throw error;
  }
};

export const fetchMealInfo = async (
  officeCode: string, 
  schoolCode: string, 
  startDate: string, 
  endDate: string
): Promise<MealInfo[]> => {
  const url = `${BASE_URL}/mealServiceDietInfo?KEY=${NEIS_API_KEY}&Type=json&ATPT_OFCDC_SC_CODE=${officeCode}&SD_SCHUL_CODE=${schoolCode}&MLSV_FROM_YMD=${startDate.replace(/-/g, '')}&MLSV_TO_YMD=${endDate.replace(/-/g, '')}`;
  
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.mealServiceDietInfo) {
      return data.mealServiceDietInfo[1].row;
    }
    return [];
  } catch (error) {
    console.error('Error fetching meal info:', error);
    throw error;
  }
};
