export interface Company {
  id: string;
  name: string;
  country: string;
  type?: string;
  registrationNumber?: string;
  address?: string;
}

export interface Relationship {
  id: string;
  sourceId: string;
  targetId: string;
  type: string;
  percentage?: number;
}

export interface MemoFormData {
  // Business profile data
  businessName: string;
  industry: string;
  companySize: string;
  currentMarkets: string[];
  entryGoals: string[];
  timeline: string;
  
  // Jurisdiction data
  primaryJurisdiction: string;
  secondaryJurisdictions: string[];
  taxTreaties: string[];
  
  // Business structure data
  businessStructure: string;
  companies: Company[];
  relationships: Relationship[];
  
  // Tax considerations
  taxQueries: string[];
  specificConcerns: string;
  transactionTypes: string[];
  
  // Entry options
  targetMarkets: string[];
  activities: string[];
  expectedRevenue: string;
  entryOption: string;
  compliancePriorities: string[];
  
  // Memo data
  memoName: string;
}

export interface MarketEntryMemo {
  id: string;
  created_at: string;
  updated_at: string;
  
  // Memo metadata
  memo_name: string;
  status: 'draft' | 'completed' | 'archived';
  
  // Business Profile Data
  business_name: string;
  industry: string;
  company_size: string;
  current_markets: string[];
  entry_goals: string[];
  timeline: string;
  
  // Jurisdiction Data
  primary_jurisdiction: string;
  secondary_jurisdictions: string[];
  tax_treaties: string[];
  
  // Business Structure Data
  business_structure: string;
  companies: Company[];
  relationships: Relationship[];
  
  // Tax Considerations Data
  tax_queries: string[];
  specific_concerns: string;
  transaction_types: string[];
  
  // Entry Options Data
  target_markets: string[];
  activities: string[];
  expected_revenue: string;
  entry_option: string;
  compliance_priorities: string[];
  
  // User and session data
  user_id: string;
  session_id?: string;
  
  // Memo generation data
  memo_content?: any;
  memo_version: 'free' | 'premium';
  generated_at?: string;
  
  // Additional metadata
  tags?: string[];
  notes?: string;
}

export interface MemoSummary {
  id: string;
  memo_name: string;
  business_name: string;
  primary_jurisdiction: string;
  status: string;
  created_at: string;
  updated_at: string;
  memo_version: string;
  current_markets_count: number;
  target_markets_count: number;
  companies_count: number;
}
