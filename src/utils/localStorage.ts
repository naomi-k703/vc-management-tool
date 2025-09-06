import { VCFund } from '@/types/vc';

const STORAGE_KEY = 'vc-management-funds';

export const saveFundsToStorage = (funds: VCFund[]) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(funds));
  }
};

export const loadFundsFromStorage = (): VCFund[] => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        return parsed.map((fund: VCFund) => ({
          ...fund,
          createdAt: new Date(fund.createdAt),
          updatedAt: new Date(fund.updatedAt),
          lastContactDate: fund.lastContactDate ? new Date(fund.lastContactDate) : undefined,
          nextFollowUpDate: fund.nextFollowUpDate ? new Date(fund.nextFollowUpDate) : undefined,
        }));
      } catch (error) {
        console.error('Error parsing stored funds:', error);
      }
    }
  }
  return [];
};