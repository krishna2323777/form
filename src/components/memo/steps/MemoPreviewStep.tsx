import React, { memo } from 'react';
import { FileTextIcon, CheckCircleIcon, GlobeIcon, BuildingIcon, ShieldIcon, PercentIcon, InfoIcon } from 'lucide-react';
import type { MemoFormData } from '../../../types/memo';

interface MemoPreviewStepProps {
  formData: MemoFormData;
  updateFormData: (data: Partial<MemoFormData>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function MemoPreviewStep({
  formData,
  updateFormData,
  onNext,
  onBack
}: MemoPreviewStepProps) {
  const handleMemoNameChange = (name: string) => {
    updateFormData({ memoName: name });
  };
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  return <div className="text-white">
      <h3 className="text-xl font-bold mb-4">Preview Your Market Entry Memo</h3>
      <p className="text-purple-200 mb-6">
        Review the information you've provided before generating your
        personalized market entry roadmap
      </p>
      <div className="bg-[#0A0826] border border-[#EA3A70]/30 rounded-lg p-4 mb-6">
        <div className="flex">
          <InfoIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-purple-200">
            Your market entry memo is ready to be generated. The free version
            includes the executive summary and high-level recommendations.
            Unlock the premium version for detailed tax analysis and
            implementation roadmap.
          </p>
        </div>
      </div>
      {/* Memo Name */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-purple-100 mb-2">
          Memo Name
        </label>
        <input
          type="text"
          value={formData.memoName}
          onChange={e => handleMemoNameChange(e.target.value)}
          placeholder={`${formData.businessName || 'Your Company'} - ${formData.primaryJurisdiction || 'European'} Market Entry Strategy`}
          className="w-full bg-[#0A0826] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]"
        />
      </div>
      {/* Preview Card */}
      <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333] mb-6">
        <div className="flex items-center mb-4">
          <FileTextIcon className="h-6 w-6 text-[#EA3A70] mr-2" />
          <h2 className="text-xl font-medium text-white">
            {formData.memoName || `${formData.businessName || 'Your Company'} - ${formData.primaryJurisdiction || 'European'} Market Entry Strategy`}
          </h2>
        </div>
        <div className="text-sm text-purple-200 mb-4">Generated on: {currentDate}</div>
        <div className="space-y-6">
          {/* Business Profile */}
          <div>
            <h3 className="text-md font-medium text-white mb-2 flex items-center">
              <BuildingIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
              Business Profile
            </h3>
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333]">
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="text-purple-200">Company Name:</div>
                <div className="text-white">{formData.businessName || 'Not specified'}</div>
                <div className="text-purple-200">Industry:</div>
                <div className="text-white">{formData.industry || 'Not specified'}</div>
                <div className="text-purple-200">Company Size:</div>
                <div className="text-white">{formData.companySize || 'Not specified'}</div>
                <div className="text-purple-200">Current Markets:</div>
                <div className="text-white">{formData.currentMarkets.length > 0 ? formData.currentMarkets.join(', ') : 'Not specified'}</div>
                <div className="text-purple-200">Entry Goals:</div>
                <div className="text-white">{formData.entryGoals.length > 0 ? formData.entryGoals.join(', ') : 'Not specified'}</div>
                <div className="text-purple-200">Timeline:</div>
                <div className="text-white">{formData.timeline || 'Not specified'}</div>
              </div>
            </div>
          </div>
          {/* Target Markets */}
          <div>
            <h3 className="text-md font-medium text-white mb-2 flex items-center">
              <GlobeIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
              Target Markets
            </h3>
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333]">
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <div className="text-purple-200">Primary Market:</div>
                <div className="text-white">{formData.primaryJurisdiction || 'Not specified'}</div>
                <div className="text-purple-200">Secondary Markets:</div>
                <div className="text-white">{formData.secondaryJurisdictions.length > 0 ? formData.secondaryJurisdictions.join(', ') : 'None selected'}</div>
                <div className="text-purple-200">Tax Treaties:</div>
                <div className="text-white">{formData.taxTreaties.length > 0 ? formData.taxTreaties.join(', ') : 'None selected'}</div>
              </div>
            </div>
          </div>
          {/* Corporate Structure */}
          <div>
            <h3 className="text-md font-medium text-white mb-2 flex items-center">
              <BuildingIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
              Corporate Structure
            </h3>
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333]">
              {formData.companies.length > 0 ? (
                <div className="space-y-2 text-sm">
                  <div className="text-purple-200">Structure Type:</div>
                  <div className="text-white mb-2">{formData.businessStructure || 'Custom structure'}</div>
                  <div className="text-purple-200">Entities ({formData.companies.length}):</div>
                  <ul className="list-disc pl-5 space-y-1">
                    {formData.companies.map(company => (
                      <li key={company.id} className="text-white">
                        {company.name} ({company.country}) - {company.type || 'Unspecified type'}
                      </li>
                    ))}
                  </ul>
                  {formData.relationships.length > 0 && (
                    <>
                      <div className="text-purple-200 mt-2">Relationships ({formData.relationships.length}):</div>
                      <ul className="list-disc pl-5 space-y-1">
                        {formData.relationships.map(relationship => (
                          <li key={relationship.id} className="text-white">
                            {formData.companies.find(c => c.id === relationship.sourceId)?.name} → {formData.companies.find(c => c.id === relationship.targetId)?.name}: {relationship.type}
                            {relationship.percentage && ` (${relationship.percentage}%)`}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              ) : (
                <p className="text-purple-200">No corporate structure defined</p>
              )}
            </div>
          </div>
          {/* Tax Considerations */}
          <div>
            <h3 className="text-md font-medium text-white mb-2 flex items-center">
              <PercentIcon className="h-4 w-4 text-[#EA3A70] mr-2" />
              Tax Considerations
            </h3>
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333]">
              {formData.taxQueries.length > 0 || formData.transactionTypes.length > 0 || formData.specificConcerns ? (
                <div className="space-y-3 text-sm">
                  {formData.taxQueries.length > 0 && (
                    <>
                      <div className="text-purple-200">Tax Topics:</div>
                      <div className="flex flex-wrap gap-2">
                        {formData.taxQueries.map(query => (
                          <span key={query} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#4A2D80] text-white">
                            {query}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                  {formData.transactionTypes.length > 0 && (
                    <>
                      <div className="text-purple-200 mt-2">Transaction Types:</div>
                      <div className="flex flex-wrap gap-2">
                        {formData.transactionTypes.map(type => (
                          <span key={type} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#EA3A70]/20 text-[#EA3A70]">
                            {type}
                          </span>
                        ))}
                      </div>
                    </>
                  )}
                  {formData.specificConcerns && (
                    <>
                      <div className="text-purple-200 mt-2">Specific Concerns:</div>
                      <p className="text-white bg-[#1E1B3F] p-2 rounded-md">{formData.specificConcerns}</p>
                    </>
                  )}
                </div>
              ) : (
                <p className="text-purple-200">No tax considerations specified</p>
              )}
            </div>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-[#333333]">
          <div className="flex justify-between">
            <button onClick={onBack} className="px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#444444]">Back</button>
            <button onClick={onNext} className="px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90">Continue</button>
          </div>
        </div>
      </div>
    </div>;
}