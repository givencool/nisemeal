
export interface OfficeOfEducation {
  code: string;
  name: string;
}

export interface SchoolInfo {
  ATPT_OFCDC_SC_CODE: string;
  SD_SCHUL_CODE: string;
  SCHUL_NM: string;
  ORG_RDNMA: string;
}

export interface MealInfo {
  MLSV_YMD: string;
  MMEAL_SC_NM: string;
  DDISH_NM: string;
  ORPLC_INFO: string;
  CAL_INFO: string;
  NTR_INFO: string;
}

export interface SearchParams {
  officeCode: string;
  schoolName: string;
  startDate: string;
  endDate: string;
}
