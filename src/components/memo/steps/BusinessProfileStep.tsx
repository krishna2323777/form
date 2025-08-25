import React from 'react';
import { BuildingIcon, UsersIcon, GlobeIcon } from 'lucide-react';
interface BusinessProfileStepProps {
  formData: {
    businessName: string;
    industry: string;
    companySize: string;
    currentMarkets: string[];
    entryGoals: string[];
    timeline: string;
  };
  updateFormData: (data: Partial<typeof formData>) => void;
  onNext: () => void;
}
export function BusinessProfileStep({
  formData,
  updateFormData,
  onNext
}: BusinessProfileStepProps) {
  const industries = ['Software & Technology', 'E-commerce & Retail', 'Manufacturing', 'Professional Services', 'Financial Services', 'Healthcare', 'Education', 'Media & Entertainment', 'Other'];
  const companySizes = ['Startup (1-10 employees)', 'Small (11-50 employees)', 'Medium (51-250 employees)', 'Large (251+ employees)'];
  const entryGoalOptions = ['Sell products/services', 'Hire employees', 'Establish physical presence', 'Access new customer segments', 'Tax optimization', 'Regulatory compliance', 'EU funding opportunities'];
  const timelineOptions = ['ASAP (within 1 month)', 'Short-term (1-3 months)', 'Medium-term (3-6 months)', 'Long-term (6+ months)', 'Just researching for now'];
  const handleEntryGoalToggle = (goal: string) => {
    if (formData.entryGoals.includes(goal)) {
      updateFormData({
        entryGoals: formData.entryGoals.filter(g => g !== goal)
      });
    } else {
      updateFormData({
        entryGoals: [...formData.entryGoals, goal]
      });
    }
  };
  return <div className="text-white">
      <h3 className="text-xl font-bold mb-2">Tell us about your business</h3>
      <p className="text-purple-200 mb-6">
        This information helps us create a personalized market entry roadmap for
        your business
      </p>
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-purple-100 mb-2">
            Business Name
          </label>
          <div className="flex items-center">
            <BuildingIcon className="h-5 w-5 text-[#EA3A70] absolute ml-3" />
            <input type="text" value={formData.businessName} onChange={e => updateFormData({
            businessName: e.target.value
          })} placeholder="Your company name" className="bg-[#0A0826] border border-[#333333] text-white rounded-lg pl-10 pr-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-purple-100 mb-2">
            Industry
          </label>
          <select value={formData.industry} onChange={e => updateFormData({
          industry: e.target.value
        })} className="bg-[#0A0826] border border-[#333333] text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
            <option value="">Select your industry</option>
            {industries.map(industry => <option key={industry} value={industry}>
                {industry}
              </option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-purple-100 mb-2">
            Company Size
          </label>
          <div className="grid grid-cols-2 gap-3">
            {companySizes.map(size => <button key={size} type="button" onClick={() => updateFormData({
            companySize: size
          })} className={`flex items-center justify-center px-4 py-2 rounded-lg border ${formData.companySize === size ? 'border-[#EA3A70] bg-[#EA3A70]/20' : 'border-[#333333] hover:border-[#EA3A70]/50'}`}>
                <UsersIcon className={`h-4 w-4 mr-2 ${formData.companySize === size ? 'text-[#EA3A70]' : 'text-purple-200'}`} />
                <span>{size}</span>
              </button>)}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-purple-100 mb-2">
            Where are you currently based?
          </label>
          <div className="flex items-center">
            <GlobeIcon className="h-5 w-5 text-[#EA3A70] absolute ml-3" />
            <input type="text" value={formData.currentMarkets.join(', ')} onChange={e => updateFormData({
            currentMarkets: e.target.value.split(',').map(m => m.trim())
          })} placeholder="Country or countries where you operate" className="bg-[#0A0826] border border-[#333333] text-white rounded-lg pl-10 pr-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-purple-100 mb-2">
            Market Entry Goals (select all that apply)
          </label>
          <div className="grid grid-cols-2 gap-3">
            {entryGoalOptions.map(goal => <button key={goal} type="button" onClick={() => handleEntryGoalToggle(goal)} className={`flex items-center justify-start px-4 py-2 rounded-lg border ${formData.entryGoals.includes(goal) ? 'border-[#EA3A70] bg-[#EA3A70]/20' : 'border-[#333333] hover:border-[#EA3A70]/50'}`}>
                <div className={`w-5 h-5 rounded-md border flex items-center justify-center mr-2 ${formData.entryGoals.includes(goal) ? 'border-[#EA3A70] bg-[#EA3A70]' : 'border-[#666666]'}`}>
                  {formData.entryGoals.includes(goal) && <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>}
                </div>
                <span className="text-sm">{goal}</span>
              </button>)}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-purple-100 mb-2">
            Timeline for Market Entry
          </label>
          <select value={formData.timeline} onChange={e => updateFormData({
          timeline: e.target.value
        })} className="bg-[#0A0826] border border-[#333333] text-white rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
            <option value="">Select your timeline</option>
            {timelineOptions.map(option => <option key={option} value={option}>
                {option}
              </option>)}
          </select>
        </div>
      </div>
    </div>;
}