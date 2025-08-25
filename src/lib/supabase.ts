import { createClient } from '@supabase/supabase-js';
import { MarketEntryMemo, MemoFormData, MemoSummary } from '../types/memo';

const supabaseUrl = 'https://ioztpmluibvrvkvywvnp.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlvenRwbWx1aWJ2cnZrdnl3dm5wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDcxMzY0OTQsImV4cCI6MjA2MjcxMjQ5NH0.E3ktAWoXBGSpb1NIEaj070ZY6LfngvLUXhZ3iNsH-eg';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

function addIfDefined<T extends object, K extends keyof T>(
  target: Partial<T>,
  source: Partial<T>,
  key: K,
): void {
  if (source[key] !== undefined) {
  
    target[key] = source[key];
  }
}

// Converts form data into DB column names; includes only defined fields
export function convertFormDataToDB(data: Partial<MemoFormData>): Partial<MarketEntryMemo> {
  const out: Partial<MarketEntryMemo> = {};
  addIfDefined(out, { memo_name: data.memoName } as any, 'memo_name');
  addIfDefined(out, { business_name: data.businessName } as any, 'business_name');
  addIfDefined(out, { industry: data.industry } as any, 'industry');
  addIfDefined(out, { company_size: data.companySize } as any, 'company_size');
  addIfDefined(out, { current_markets: data.currentMarkets } as any, 'current_markets');
  addIfDefined(out, { entry_goals: data.entryGoals } as any, 'entry_goals');
  addIfDefined(out, { timeline: data.timeline } as any, 'timeline');
  addIfDefined(out, { primary_jurisdiction: data.primaryJurisdiction } as any, 'primary_jurisdiction');
  addIfDefined(out, { secondary_jurisdictions: data.secondaryJurisdictions } as any, 'secondary_jurisdictions');
  addIfDefined(out, { tax_treaties: data.taxTreaties } as any, 'tax_treaties');
  addIfDefined(out, { business_structure: data.businessStructure } as any, 'business_structure');
  addIfDefined(out, { companies: data.companies } as any, 'companies');
  addIfDefined(out, { relationships: data.relationships } as any, 'relationships');
  addIfDefined(out, { tax_queries: data.taxQueries } as any, 'tax_queries');
  addIfDefined(out, { specific_concerns: data.specificConcerns } as any, 'specific_concerns');
  addIfDefined(out, { transaction_types: data.transactionTypes } as any, 'transaction_types');
  addIfDefined(out, { target_markets: data.targetMarkets } as any, 'target_markets');
  addIfDefined(out, { activities: data.activities } as any, 'activities');
  addIfDefined(out, { expected_revenue: data.expectedRevenue } as any, 'expected_revenue');
  addIfDefined(out, { entry_option: data.entryOption } as any, 'entry_option');
  addIfDefined(out, { compliance_priorities: data.compliancePriorities } as any, 'compliance_priorities');
  return out;
}

export function convertDBToFormData(dbData: MarketEntryMemo): MemoFormData {
  return {
    memoName: dbData.memo_name,
    businessName: dbData.business_name,
    industry: dbData.industry,
    companySize: dbData.company_size,
    currentMarkets: dbData.current_markets,
    entryGoals: dbData.entry_goals,
    timeline: dbData.timeline,
    primaryJurisdiction: dbData.primary_jurisdiction,
    secondaryJurisdictions: dbData.secondary_jurisdictions,
    taxTreaties: dbData.tax_treaties,
    businessStructure: dbData.business_structure,
    companies: dbData.companies,
    relationships: dbData.relationships,
    taxQueries: dbData.tax_queries,
    specificConcerns: dbData.specific_concerns,
    transactionTypes: dbData.transaction_types,
    targetMarkets: dbData.target_markets,
    activities: dbData.activities,
    expectedRevenue: dbData.expected_revenue,
    entryOption: dbData.entry_option,
    compliancePriorities: dbData.compliance_priorities,
  };
}

export const memoService = {
  async create(formData: MemoFormData, userId?: string): Promise<MarketEntryMemo | null> {
    const dbData = convertFormDataToDB(formData);
    const { data, error } = await supabase
      .from('market_entry_memos')
      .insert({
        ...dbData,
        user_id: userId,
        status: 'draft',
        memo_version: 'free'
      })
      .select()
      .single();
    if (error) {
      console.error('Error creating memo:', error);
      return null;
    }
    return data as unknown as MarketEntryMemo;
  },

  async getById(id: string): Promise<MarketEntryMemo | null> {
    const { data, error } = await supabase
      .from('market_entry_memos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error('Error fetching memo:', error);
      return null;
    }
    return data as unknown as MarketEntryMemo;
  },

  async update(id: string, formData: Partial<MemoFormData>): Promise<MarketEntryMemo | null> {
    const dbData = convertFormDataToDB(formData);
    const { data, error } = await supabase
      .from('market_entry_memos')
      .update(dbData)
      .eq('id', id)
      .select()
      .single();
    if (error) {
      console.error('Error updating memo:', error);
      return null;
    }
    return data as unknown as MarketEntryMemo;
  },

  async getAllForUser(userId?: string): Promise<MemoSummary[]> {
    const { data, error } = await supabase
      .from('memo_summaries')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) {
      console.error('Error fetching memos:', error);
      return [];
    }
    return (data || []) as unknown as MemoSummary[];
  },

  async delete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('market_entry_memos')
      .delete()
      .eq('id', id);
    if (error) {
      console.error('Error deleting memo:', error);
      return false;
    }
    return true;
  },

  async markAsCompleted(id: string, memoContent: any): Promise<boolean> {
    const { error } = await supabase
      .from('market_entry_memos')
      .update({
        status: 'completed',
        memo_content: memoContent,
        generated_at: new Date().toISOString()
      })
      .eq('id', id);
    if (error) {
      console.error('Error marking memo as completed:', error);
      return false;
    }
    return true;
  },

  async upgradeToPremium(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('market_entry_memos')
      .update({ memo_version: 'premium' })
      .eq('id', id);
    if (error) {
      console.error('Error upgrading memo to premium:', error);
      return false;
    }
    return true;
  }
};
