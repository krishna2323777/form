import React, { useState } from 'react';
import { GlobeIcon, PlusIcon, XIcon, InfoIcon } from 'lucide-react';
interface JurisdictionStepProps {
  formData: {
    primaryJurisdiction: string;
    secondaryJurisdictions: string[];
    taxTreaties: string[];
  };
  updateFormData: (data: Partial<typeof formData>) => void;
  onNext: () => void;
  onBack: () => void;
}
export function JurisdictionStep({
  formData,
  updateFormData,
  onNext,
  onBack
}: JurisdictionStepProps) {
  const availableJurisdictions = ['Netherlands', 'Germany', 'France', 'Belgium', 'Luxembourg', 'United Kingdom', 'Ireland', 'Spain', 'Italy', 'Switzerland', 'Denmark', 'Sweden', 'Austria', 'Poland', 'Czech Republic'];
  const handleAddSecondary = (jurisdiction: string) => {
    if (jurisdiction && !formData.secondaryJurisdictions.includes(jurisdiction)) {
      updateFormData({
        secondaryJurisdictions: [...formData.secondaryJurisdictions, jurisdiction]
      });
    }
  };
  const handleRemoveSecondary = (jurisdiction: string) => {
    updateFormData({
      secondaryJurisdictions: formData.secondaryJurisdictions.filter(j => j !== jurisdiction)
    });
  };
  const handleAddTreaty = (treaty: string) => {
    if (treaty && !formData.taxTreaties.includes(treaty)) {
      updateFormData({
        taxTreaties: [...formData.taxTreaties, treaty]
      });
    }
  };
  const handleRemoveTreaty = (treaty: string) => {
    updateFormData({
      taxTreaties: formData.taxTreaties.filter(t => t !== treaty)
    });
  };
  return <div className="text-white">
      <h3 className="text-xl font-bold mb-4">Select Target Jurisdictions</h3>
      <p className="text-purple-200 mb-6">
        Choose the European markets you want to expand into and we'll analyze
        tax implications
      </p>
      <div className="bg-[#0A0826] border border-[#EA3A70]/30 rounded-lg p-4 mb-6">
        <div className="flex">
          <InfoIcon className="h-5 w-5 text-[#EA3A70] mr-2 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-purple-200">
            Select the jurisdictions relevant to your market entry strategy.
            This helps us identify applicable tax treaties, market entry
            requirements, and potential optimization opportunities.
          </p>
        </div>
      </div>
      {/* Primary Jurisdiction */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-purple-100 mb-2">
          Primary Target Market
        </label>
        <select value={formData.primaryJurisdiction} onChange={e => updateFormData({
        primaryJurisdiction: e.target.value
      })} className="w-full bg-[#0A0826] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
          <option value="">Select primary market...</option>
          {availableJurisdictions.map(jurisdiction => <option key={jurisdiction} value={jurisdiction}>
              {jurisdiction}
            </option>)}
        </select>
      </div>
      {/* Secondary Jurisdictions */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-purple-100 mb-2">
          Secondary Markets (Optional)
        </label>
        <div className="mb-3">
          <select onChange={e => {
          handleAddSecondary(e.target.value);
          e.target.value = '';
        }} className="w-full bg-[#0A0826] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
            <option value="">Add secondary market...</option>
            {availableJurisdictions.filter(j => j !== formData.primaryJurisdiction && !formData.secondaryJurisdictions.includes(j)).map(jurisdiction => <option key={jurisdiction} value={jurisdiction}>
                  {jurisdiction}
                </option>)}
          </select>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.secondaryJurisdictions.map(jurisdiction => <span key={jurisdiction} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#4A2D80] text-white">
              {jurisdiction}
              <button type="button" onClick={() => handleRemoveSecondary(jurisdiction)} className="ml-2 text-purple-200 hover:text-white">
                <XIcon className="h-4 w-4" />
              </button>
            </span>)}
          {formData.secondaryJurisdictions.length === 0 && <span className="text-sm text-purple-200">
              No secondary markets selected
            </span>}
        </div>
      </div>
      {/* Tax Treaties */}
      {formData.primaryJurisdiction && formData.secondaryJurisdictions.length > 0 && <div className="mb-6">
            <label className="block text-sm font-medium text-purple-100 mb-2">
              Applicable Tax Treaties
            </label>
            <div className="mb-3">
              <select onChange={e => {
          handleAddTreaty(e.target.value);
          e.target.value = '';
        }} className="w-full bg-[#0A0826] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
                <option value="">Add tax treaty...</option>
                {formData.secondaryJurisdictions.filter(j => !formData.taxTreaties.includes(`${formData.primaryJurisdiction}-${j}`)).map(jurisdiction => <option key={jurisdiction} value={`${formData.primaryJurisdiction}-${jurisdiction}`}>
                      {formData.primaryJurisdiction} - {jurisdiction}
                    </option>)}
              </select>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.taxTreaties.map(treaty => <span key={treaty} className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-[#EA3A70]/20 text-[#EA3A70]">
                  {treaty}
                  <button type="button" onClick={() => handleRemoveTreaty(treaty)} className="ml-2 text-[#EA3A70]/80 hover:text-[#EA3A70]">
                    <XIcon className="h-4 w-4" />
                  </button>
                </span>)}
              {formData.taxTreaties.length === 0 && <span className="text-sm text-purple-200">
                  No tax treaties selected
                </span>}
            </div>
          </div>}
      <div className="bg-[#1E1B3F] rounded-lg p-4 border border-[#333333]">
        <h4 className="text-md font-medium text-white mb-2">
          European Market Entry Benefits
        </h4>
        <ul className="space-y-2">
          <li className="flex items-start">
            <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
              <GlobeIcon className="h-4 w-4 text-[#EA3A70]" />
            </div>
            <span className="text-sm text-purple-200">
              Access to the EU Single Market with 450+ million consumers
            </span>
          </li>
          <li className="flex items-start">
            <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
              <GlobeIcon className="h-4 w-4 text-[#EA3A70]" />
            </div>
            <span className="text-sm text-purple-200">
              Favorable tax treaties between EU member states reduce double
              taxation
            </span>
          </li>
          <li className="flex items-start">
            <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
              <GlobeIcon className="h-4 w-4 text-[#EA3A70]" />
            </div>
            <span className="text-sm text-purple-200">
              Strategic location for global expansion with excellent
              infrastructure
            </span>
          </li>
        </ul>
      </div>
    </div>;
}