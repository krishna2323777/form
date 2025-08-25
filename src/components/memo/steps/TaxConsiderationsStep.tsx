import React, { useState, memo } from 'react';
import { FileTextIcon, PlusIcon, XIcon, InfoIcon, PercentIcon } from 'lucide-react';
interface TaxConsiderationsStepProps {
  formData: {
    taxQueries: string[];
    specificConcerns: string;
    transactionTypes: string[];
    primaryJurisdiction: string;
  };
  updateFormData: (data: Partial<typeof formData>) => void;
  onNext: () => void;
  onBack: () => void;
}
export function TaxConsiderationsStep({
  formData,
  updateFormData,
  onNext,
  onBack
}: TaxConsiderationsStepProps) {
  const [newQuery, setNewQuery] = useState('');
  const commonTaxQueries = ['Corporate income tax implications', 'Value-added tax (VAT) registration and compliance', 'Withholding tax on dividends, interest, and royalties', 'Transfer pricing requirements', 'Permanent establishment risks', 'Tax treaty benefits and limitations', 'Substance requirements', 'Payroll tax obligations', 'Double taxation prevention'];
  const transactionTypeOptions = ['Sale of goods', 'Provision of services', 'Software licensing', 'IP transfers', 'Intra-group financing', 'Management services', 'Employee secondment', 'Real estate', 'E-commerce'];
  const handleAddQuery = (query: string) => {
    if (query && !formData.taxQueries.includes(query)) {
      updateFormData({
        taxQueries: [...formData.taxQueries, query]
      });
      setNewQuery('');
    }
  };
  const handleRemoveQuery = (query: string) => {
    updateFormData({
      taxQueries: formData.taxQueries.filter(q => q !== query)
    });
  };
  const handleToggleTransactionType = (type: string) => {
    if (formData.transactionTypes.includes(type)) {
      updateFormData({
        transactionTypes: formData.transactionTypes.filter(t => t !== type)
      });
    } else {
      updateFormData({
        transactionTypes: [...formData.transactionTypes, type]
      });
    }
  };
  return <div className="text-white">
      <h3 className="text-xl font-bold mb-4">Tax Considerations</h3>
      <p className="text-purple-200 mb-6">
        Specify tax considerations for your market entry strategy
      </p>
      <div className="bg-[#0A0826] border border-[#EA3A70]/30 rounded-lg p-4 mb-6">
        <div className="flex">
          <InfoIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-purple-200">
            Tax planning is a critical component of successful market entry. The
            information you provide here will help us identify tax-efficient
            structures and compliance requirements for your business.
          </p>
        </div>
      </div>
      {/* Tax Topics */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-purple-100 mb-2">
          Tax Topics to Address
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          {commonTaxQueries.map(query => <button key={query} type="button" onClick={() => handleAddQuery(query)} className={`flex items-center justify-between p-3 rounded-lg border ${formData.taxQueries.includes(query) ? 'border-[#EA3A70] bg-[#EA3A70]/10' : 'border-[#333333] hover:border-[#EA3A70]/50 bg-[#0A0826]'}`}>
              <span className="text-sm">{query}</span>
              {formData.taxQueries.includes(query) ? <div className="bg-[#EA3A70] rounded-full p-1">
                  <CheckIcon className="h-3 w-3 text-white" />
                </div> : <PlusIcon className="h-4 w-4 text-purple-200" />}
            </button>)}
        </div>
        <div className="mb-4">
          <label className="block text-sm font-medium text-purple-100 mb-1">
            Add Custom Tax Topic
          </label>
          <div className="flex">
            <input type="text" value={newQuery} onChange={e => setNewQuery(e.target.value)} className="flex-1 bg-[#0A0826] border border-[#333333] text-white rounded-l-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" placeholder="Enter custom tax topic..." />
            <button onClick={() => handleAddQuery(newQuery)} className="bg-[#EA3A70] text-white px-4 py-2 rounded-r-lg hover:bg-[#EA3A70]/90">
              <PlusIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
        {formData.taxQueries.length > 0 && <div className="bg-[#1E1B3F] rounded-lg p-3 border border-[#333333]">
            <h4 className="text-sm font-medium text-white mb-2">
              Selected Tax Topics
            </h4>
            <div className="flex flex-wrap gap-2">
              {formData.taxQueries.map(query => <span key={query} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#4A2D80] text-white">
                  {query}
                  <button type="button" onClick={() => handleRemoveQuery(query)} className="ml-2 text-purple-200 hover:text-white">
                    <XIcon className="h-4 w-4" />
                  </button>
                </span>)}
            </div>
          </div>}
      </div>
      {/* Transaction Types */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-purple-100 mb-2">
          Transaction Types
        </label>
        <p className="text-sm text-purple-200 mb-3">
          Select the types of transactions your business will conduct in{' '}
          {formData.primaryJurisdiction || 'the target market'}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {transactionTypeOptions.map(type => <button key={type} type="button" onClick={() => handleToggleTransactionType(type)} className={`flex items-center justify-start px-4 py-2 rounded-lg border ${formData.transactionTypes.includes(type) ? 'border-[#EA3A70] bg-[#EA3A70]/20' : 'border-[#333333] hover:border-[#EA3A70]/50'}`}>
              <div className={`w-5 h-5 rounded-md border flex items-center justify-center mr-2 ${formData.transactionTypes.includes(type) ? 'border-[#EA3A70] bg-[#EA3A70]' : 'border-[#666666]'}`}>
                {formData.transactionTypes.includes(type) && <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>}
              </div>
              <span className="text-sm">{type}</span>
            </button>)}
        </div>
      </div>
      {/* Specific Concerns */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-purple-100 mb-2">
          Specific Questions or Concerns
        </label>
        <textarea rows={4} value={formData.specificConcerns} onChange={e => updateFormData({
        specificConcerns: e.target.value
      })} placeholder="Enter any specific tax questions or concerns you have about your market entry..." className="w-full bg-[#0A0826] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" />
      </div>
      {/* Tax Rates Information */}
      {formData.primaryJurisdiction && <div className="bg-[#1E1B3F] rounded-lg p-4 border border-[#333333]">
          <div className="flex items-center mb-3">
            <PercentIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
            <h4 className="text-md font-medium text-white">
              {formData.primaryJurisdiction} Tax Overview
            </h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#0A0826] p-3 rounded-lg">
              <h5 className="text-sm font-medium text-white mb-1">
                Corporate Income Tax
              </h5>
              <p className="text-sm text-purple-200">
                {getTaxRateInfo(formData.primaryJurisdiction, 'corporate')}
              </p>
            </div>
            <div className="bg-[#0A0826] p-3 rounded-lg">
              <h5 className="text-sm font-medium text-white mb-1">
                Value Added Tax (VAT)
              </h5>
              <p className="text-sm text-purple-200">
                {getTaxRateInfo(formData.primaryJurisdiction, 'vat')}
              </p>
            </div>
            <div className="bg-[#0A0826] p-3 rounded-lg">
              <h5 className="text-sm font-medium text-white mb-1">
                Withholding Tax
              </h5>
              <p className="text-sm text-purple-200">
                {getTaxRateInfo(formData.primaryJurisdiction, 'withholding')}
              </p>
            </div>
            <div className="bg-[#0A0826] p-3 rounded-lg">
              <h5 className="text-sm font-medium text-white mb-1">
                Tax Incentives
              </h5>
              <p className="text-sm text-purple-200">
                {getTaxRateInfo(formData.primaryJurisdiction, 'incentives')}
              </p>
            </div>
          </div>
          <p className="text-xs text-purple-200 mt-3">
            Note: This is preliminary information. Your full market entry memo
            will contain detailed tax analysis.
          </p>
        </div>}
    </div>;
}
// Helper function to get tax information based on jurisdiction
function getTaxRateInfo(jurisdiction: string, taxType: string): string {
  const taxInfo: Record<string, Record<string, string>> = {
    Netherlands: {
      corporate: '15% on profits up to €395,000, 25.8% above. Participation exemption available for qualifying shareholdings.',
      vat: 'Standard rate: 21%, Reduced rates: 9% and 0% for specific goods and services.',
      withholding: 'Dividends: 15% (can be reduced under tax treaties). No withholding tax on interest and royalties to EU countries.',
      incentives: 'Innovation Box regime (9% tax rate), R&D wage tax credit (WBSO), 30% ruling for certain expatriates.'
    },
    Germany: {
      corporate: '15% corporate tax plus 5.5% solidarity surcharge and trade tax (14-17%), resulting in combined rate of ~30%.',
      vat: 'Standard rate: 19%, Reduced rate: 7% for food, books, and other essentials.',
      withholding: 'Dividends: 25% (plus 5.5% solidarity surcharge), Interest: 0%, Royalties: 15%.',
      incentives: 'R&D tax credit, special depreciation allowances for SMEs, grants for investments in eastern Germany.'
    },
    France: {
      corporate: '25% standard rate. Small companies may benefit from reduced rates.',
      vat: 'Standard rate: 20%, Reduced rates: 10%, 5.5%, and 2.1% for specific goods and services.',
      withholding: 'Dividends: 26.5% (can be reduced under tax treaties), Interest: 0%, Royalties: 26.5%.',
      incentives: 'R&D tax credit (30% of expenses), Patent Box regime, tax credits for innovative startups.'
    },
    'United Kingdom': {
      corporate: '25% standard rate. Small companies with profits under £50,000 pay 19%.',
      vat: 'Standard rate: 20%, Reduced rates: 5% and 0% for specific goods and services.',
      withholding: 'Dividends: 0%, Interest: 20%, Royalties: 20% (can be reduced under tax treaties).',
      incentives: 'R&D tax credits, Patent Box (10% rate), Annual Investment Allowance for capital expenditure.'
    }
  };
  // Default information for jurisdictions not specifically defined
  const defaultInfo: Record<string, string> = {
    corporate: 'Varies by jurisdiction. Full analysis will be provided in your memo.',
    vat: 'Most EU countries have standard VAT rates between 17-27% with reduced rates for certain goods and services.',
    withholding: 'Varies by jurisdiction and transaction type. May be reduced under applicable tax treaties.',
    incentives: 'Various incentives may be available depending on business activities and location.'
  };
  return jurisdiction in taxInfo ? taxInfo[jurisdiction][taxType] : defaultInfo[taxType];
}
// Helper component for the CheckIcon
function CheckIcon({
  className
}: {
  className: string;
}) {
  return <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>;
}