export interface VCFund {
  id: string;
  name: string;
  description?: string;
  focusStage: 'pre-seed' | 'seed' | 'series-a' | 'series-b' | 'series-c+';
  focusIndustry: string[];
  investmentRange: {
    min: number;
    max: number;
  };
  website?: string;
  contactEmail?: string;
  status: 'prospect' | 'contacted' | 'meeting-scheduled' | 'pitch-sent' | 'due-diligence' | 'decision-pending' | 'rejected' | 'invested';
  notes?: string;
  lastContactDate?: Date;
  nextFollowUpDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface InvestmentProgress {
  fundId: string;
  stage: string;
  date: Date;
  notes?: string;
  nextSteps?: string;
}

export type FundStatus = VCFund['status'];
export type FocusStage = VCFund['focusStage'];