import React, { useState, memo } from 'react';
import { LockIcon, CheckIcon, ArrowRightIcon, DownloadIcon, CalendarIcon, CreditCardIcon, InfoIcon } from 'lucide-react';
interface MemoContentProps {
  formData: {
    businessName: string;
    industry: string;
    companySize: string;
    currentMarkets: string[];
    entryGoals: string[];
    timeline: string;
    primaryJurisdiction: string;
    secondaryJurisdictions: string[];
    taxTreaties: string[];
    businessStructure: string;
    companies: any[];
    relationships: any[];
    taxQueries: string[];
    specificConcerns: string;
    transactionTypes: string[];
    targetMarkets: string[];
    activities: string[];
    entryOption: string;
    memoName: string;
  };
}
export function MemoContent({
  formData
}: MemoContentProps) {
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  // Generate appropriate content based on the user's inputs
  const getRecommendedEntryOption = () => {
    // Simple logic to determine recommended entry option based on company size and timeline
    if (formData.companySize.includes('Small') || formData.companySize.includes('Startup')) {
      return 'Virtual Office';
    } else if (formData.timeline.includes('ASAP') || formData.timeline.includes('Short-term')) {
      return 'Branch Office';
    } else {
      return 'Dutch BV (Private Limited Company)';
    }
  };
  const recommendedOption = getRecommendedEntryOption();
  const targetMarket = formData.primaryJurisdiction || 'the Netherlands';
  return <div className="p-6 bg-[#0A0826] min-h-screen">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Executive Summary Section */}
        <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333]">
          <h2 className="text-2xl font-bold text-white mb-4">
            Executive Summary
          </h2>
          <div className="space-y-4">
            <p className="text-purple-100">
              Based on your business profile and expansion goals, we recommend
              establishing a{' '}
              <span className="text-[#EA3A70] font-medium">
                {recommendedOption}
              </span>{' '}
              as your primary market entry strategy for {targetMarket}.
            </p>
            <p className="text-purple-100">
              This approach provides the optimal balance of credibility,
              liability protection, and tax efficiency for your{' '}
              {formData.industry || 'company'}'s European expansion plans.
            </p>
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mt-6">
              <h3 className="text-lg font-medium text-white mb-2">
                Key Recommendation Highlights
              </h3>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                    <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                  </div>
                  <span className="text-purple-100">
                    {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Dutch BV structure provides optimal liability protection and tax benefits' : recommendedOption === 'Branch Office' ? 'Branch office provides a balance of flexibility and local presence' : 'Virtual office allows for testing the market with minimal commitment'}
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                    <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                  </div>
                  <span className="text-purple-100">
                    Estimated timeline:{' '}
                    {recommendedOption === 'Dutch BV (Private Limited Company)' ? '3-4 weeks for full incorporation and operational setup' : recommendedOption === 'Branch Office' ? '2-3 weeks for registration and setup' : '1-2 days for setup and immediate operations'}
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                    <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                  </div>
                  <span className="text-purple-100">
                    Estimated initial investment:{' '}
                    {recommendedOption === 'Dutch BV (Private Limited Company)' ? '€4,000-6,000 (including registration fees)' : recommendedOption === 'Branch Office' ? '€2,000-3,000 (including registration fees)' : '€99-299/month (ongoing service fees)'}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {/* Market Entry Options Analysis */}
        <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333]">
          <h2 className="text-2xl font-bold text-white mb-4">
            Market Entry Options Analysis
          </h2>
          <p className="text-purple-100 mb-6">
            We've analyzed three potential market entry strategies for your
            business based on your specific needs and goals.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className={`bg-[#0A0826] rounded-lg p-4 border ${recommendedOption === 'Virtual Office' ? 'border-[#EA3A70]/30' : 'border-[#333333]'}`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-white">
                  Virtual Office
                </h3>
                {recommendedOption === 'Virtual Office' && <span className="px-2 py-1 bg-[#EA3A70]/20 text-[#EA3A70] text-xs font-medium rounded-full">
                    Recommended
                  </span>}
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-purple-200">Setup Time</span>
                  <span className="text-white">1-2 days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-200">Initial Cost</span>
                  <span className="text-white">€99/month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-200">Complexity</span>
                  <span className="text-white">Low</span>
                </div>
              </div>
              <div className="border-t border-[#333333] pt-3 mt-3">
                <p className="text-sm text-purple-200">
                  Best for testing the market with minimal commitment
                </p>
              </div>
            </div>
            <div className={`bg-[#0A0826] rounded-lg p-4 border ${recommendedOption === 'Branch Office' ? 'border-[#EA3A70]/30' : 'border-[#333333]'}`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-white">
                  Branch Office
                </h3>
                {recommendedOption === 'Branch Office' && <span className="px-2 py-1 bg-[#EA3A70]/20 text-[#EA3A70] text-xs font-medium rounded-full">
                    Recommended
                  </span>}
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-purple-200">Setup Time</span>
                  <span className="text-white">2-3 weeks</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-200">Initial Cost</span>
                  <span className="text-white">€2,499</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-200">Complexity</span>
                  <span className="text-white">Medium</span>
                </div>
              </div>
              <div className="border-t border-[#333333] pt-3 mt-3">
                <p className="text-sm text-purple-200">
                  Good for companies wanting legal presence without full
                  subsidiary
                </p>
              </div>
            </div>
            <div className={`bg-[#0A0826] rounded-lg p-4 border ${recommendedOption === 'Dutch BV (Private Limited Company)' ? 'border-[#EA3A70]/30' : 'border-[#333333]'}`}>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-medium text-white">Dutch BV</h3>
                {recommendedOption === 'Dutch BV (Private Limited Company)' && <span className="px-2 py-1 bg-[#EA3A70]/20 text-[#EA3A70] text-xs font-medium rounded-full">
                    Recommended
                  </span>}
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-purple-200">Setup Time</span>
                  <span className="text-white">3-4 weeks</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-200">Initial Cost</span>
                  <span className="text-white">€3,999</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-purple-200">Complexity</span>
                  <span className="text-white">High</span>
                </div>
              </div>
              <div className="border-t border-[#333333] pt-3 mt-3">
                <p className="text-sm text-purple-200">
                  Optimal for long-term operations with full legal entity
                  benefits
                </p>
              </div>
            </div>
          </div>
          {/* Premium Content Teaser */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#1E1B3F] z-10 flex items-end justify-center pb-8">
              <button onClick={() => setShowPremiumModal(true)} className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 flex items-center">
                <LockIcon className="h-4 w-4 mr-2" />
                Unlock Detailed Comparison
              </button>
            </div>
            <div className="blur-sm">
              <h3 className="text-lg font-medium text-white mb-3">
                Detailed Comparison
              </h3>
              <div className="bg-[#0A0826] rounded-lg border border-[#333333] overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-[#0A0826]">
                    <tr>
                      <th className="px-4 py-3 text-sm font-medium text-purple-100">
                        Criteria
                      </th>
                      <th className="px-4 py-3 text-sm font-medium text-purple-100">
                        Virtual Office
                      </th>
                      <th className="px-4 py-3 text-sm font-medium text-purple-100">
                        Branch Office
                      </th>
                      <th className="px-4 py-3 text-sm font-medium text-purple-100">
                        Dutch BV
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#333333]">
                    <tr>
                      <td className="px-4 py-3 text-sm text-white">
                        Legal Status
                      </td>
                      <td className="px-4 py-3 text-sm text-purple-200">
                        No legal entity
                      </td>
                      <td className="px-4 py-3 text-sm text-purple-200">
                        Extension of parent
                      </td>
                      <td className="px-4 py-3 text-sm text-purple-200">
                        Separate legal entity
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-white">
                        Liability
                      </td>
                      <td className="px-4 py-3 text-sm text-purple-200">
                        Full liability
                      </td>
                      <td className="px-4 py-3 text-sm text-purple-200">
                        Parent liable
                      </td>
                      <td className="px-4 py-3 text-sm text-purple-200">
                        Limited liability
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        {/* Tax Implications Section */}
        <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333]">
          <h2 className="text-2xl font-bold text-white mb-4">
            Tax Implications Overview
          </h2>
          <p className="text-purple-100 mb-6">
            Based on your business activities and structure, here are the key
            tax considerations for your market entry strategy.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333]">
              <h3 className="text-lg font-medium text-white mb-3">
                Corporate Income Tax
              </h3>
              <p className="text-purple-200 mb-3">
                {formData.primaryJurisdiction === 'Netherlands' ? 'The Netherlands offers a competitive corporate tax rate of 15% on the first €395,000 of profit and 25.8% above that threshold.' : formData.primaryJurisdiction === 'Germany' ? 'Germany has a combined corporate tax rate of approximately 30%, including corporate income tax, solidarity surcharge, and trade tax.' : formData.primaryJurisdiction === 'France' ? 'France has a standard corporate tax rate of 25% with potential reduced rates for small companies.' : `${formData.primaryJurisdiction || 'Your target market'} has specific corporate tax rates that apply to your business activities.`}
              </p>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0826] z-10 flex items-end justify-center pb-2">
                  <button onClick={() => setShowPremiumModal(true)} className="px-3 py-1 bg-[#EA3A70]/80 text-white rounded-lg text-xs hover:bg-[#EA3A70] flex items-center">
                    <LockIcon className="h-3 w-3 mr-1" />
                    Unlock Full Analysis
                  </button>
                </div>
                <div className="blur-sm text-sm text-purple-200">
                  <p>
                    Based on your specific business activities, we recommend
                    exploring the following tax optimization strategies:
                  </p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                      Participation exemption for qualifying shareholdings
                    </li>
                    <li>
                      R&D incentives for technology development activities
                    </li>
                    <li>
                      Strategic IP placement to optimize overall tax burden
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333]">
              <h3 className="text-lg font-medium text-white mb-3">
                VAT Considerations
              </h3>
              <p className="text-purple-200 mb-3">
                {formData.primaryJurisdiction === 'Netherlands' ? 'The Netherlands has a standard VAT rate of 21% with reduced rates of 9% and 0% for specific goods and services.' : formData.primaryJurisdiction === 'Germany' ? 'Germany has a standard VAT rate of 19% with a reduced rate of 7% for food, books, and other essentials.' : formData.primaryJurisdiction === 'France' ? 'France has a standard VAT rate of 20% with reduced rates of 10%, 5.5%, and 2.1% for specific categories.' : `${formData.primaryJurisdiction || 'Your target market'} has specific VAT rates and regulations that apply to your business activities.`}
              </p>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0826] z-10 flex items-end justify-center pb-2">
                  <button onClick={() => setShowPremiumModal(true)} className="px-3 py-1 bg-[#EA3A70]/80 text-white rounded-lg text-xs hover:bg-[#EA3A70] flex items-center">
                    <LockIcon className="h-3 w-3 mr-1" />
                    Unlock Full Analysis
                  </button>
                </div>
                <div className="blur-sm text-sm text-purple-200">
                  <p>
                    Your VAT obligations will depend on your specific business
                    model. Key considerations include:
                  </p>
                  <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>VAT registration thresholds for cross-border sales</li>
                    <li>
                      One-Stop Shop (OSS) for simplified EU-wide VAT compliance
                    </li>
                    <li>Reverse charge mechanism for B2B transactions</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mb-6">
            <h3 className="text-lg font-medium text-white mb-3">
              Tax Queries Addressed
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formData.taxQueries.length > 0 ? formData.taxQueries.slice(0, 4).map((query, index) => <div key={index} className="flex items-start">
                    <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                      <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{query}</p>
                      <p className="text-purple-200 text-sm">
                        {index === 0 ? 'Basic analysis included in free version' : 'Full analysis in premium version'}
                      </p>
                    </div>
                  </div>) : <div className="col-span-2 text-purple-200">
                  No specific tax queries were selected. The premium version
                  includes a comprehensive tax analysis based on your business
                  profile.
                </div>}
            </div>
            {formData.taxQueries.length > 4 && <div className="mt-3 text-sm text-purple-200">
                +{formData.taxQueries.length - 4} more tax topics addressed in
                the premium version
              </div>}
            <div className="mt-4 pt-4 border-t border-[#333333] flex justify-center">
              <button onClick={() => setShowPremiumModal(true)} className="px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 flex items-center text-sm">
                <LockIcon className="h-4 w-4 mr-2" />
                Unlock Complete Tax Analysis
              </button>
            </div>
          </div>
        </div>
        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-[#4A2D80] to-[#EA3A70] rounded-xl p-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Ready to launch your {recommendedOption}?
              </h3>
              <p className="text-white/80 mb-4 md:mb-0">
                Get started today and have your company operational in{' '}
                {recommendedOption === 'Dutch BV (Private Limited Company)' ? '3-4 weeks' : recommendedOption === 'Branch Office' ? '2-3 weeks' : '1-2 days'}
              </p>
            </div>
            <div className="flex space-x-4">
              <button className="px-4 py-2 bg-white text-[#EA3A70] rounded-lg hover:bg-gray-100 font-medium flex items-center">
                <CalendarIcon className="h-4 w-4 mr-2" />
                Schedule Consultation
              </button>
              <button className="px-4 py-2 bg-white/10 text-white border border-white/20 rounded-lg hover:bg-white/20 font-medium flex items-center">
                <ArrowRightIcon className="h-4 w-4 mr-2" />
                Start Registration
              </button>
            </div>
          </div>
        </div>
        {/* Implementation Timeline */}
        <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333]">
          <h2 className="text-2xl font-bold text-white mb-4">
            Implementation Timeline
          </h2>
          <p className="text-purple-100 mb-6">
            Based on your target timeline of {formData.timeline || '1-3 months'}
            , we've prepared a phased approach to your market entry.
          </p>
          <div className="space-y-6">
            <div className="flex">
              <div className="mr-4 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#EA3A70] text-white flex items-center justify-center font-bold">
                  1
                </div>
                <div className="w-1 h-full bg-[#333333] mx-auto my-2"></div>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  Preparation Phase{' '}
                  {recommendedOption === 'Virtual Office' ? '(1-2 Days)' : '(Week 1)'}
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                      <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                    </div>
                    <span className="text-purple-100">
                      {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Finalize company name and business activities' : recommendedOption === 'Branch Office' ? 'Prepare branch registration documentation' : 'Select virtual office service package'}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                      <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                    </div>
                    <span className="text-purple-100">
                      {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Prepare required documentation for shareholders and directors' : recommendedOption === 'Branch Office' ? 'Gather parent company documentation and translations' : 'Set up mail forwarding and business address services'}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                      <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                    </div>
                    <span className="text-purple-100">
                      {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Draft articles of association with legal counsel' : recommendedOption === 'Branch Office' ? 'Appoint local representative if required' : 'Configure phone answering and call forwarding services'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            {recommendedOption !== 'Virtual Office' && <div className="flex">
                <div className="mr-4 flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-[#EA3A70] text-white flex items-center justify-center font-bold">
                    2
                  </div>
                  <div className="w-1 h-full bg-[#333333] mx-auto my-2"></div>
                </div>
                <div>
                  <h3 className="text-lg font-medium text-white mb-2">
                    Registration Phase{' '}
                    {recommendedOption === 'Branch Office' ? '(Weeks 1-2)' : '(Weeks 2-3)'}
                  </h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                        <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                      </div>
                      <span className="text-purple-100">
                        {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Notarize deed of incorporation' : 'File branch registration with Chamber of Commerce'}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                        <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                      </div>
                      <span className="text-purple-100">
                        {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Register with Dutch Chamber of Commerce (KVK)' : 'Obtain tax identification numbers'}
                      </span>
                    </li>
                    <li className="flex items-start">
                      <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                        <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                      </div>
                      <span className="text-purple-100">
                        {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Obtain VAT number and EORI registration' : 'Register for VAT if applicable'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>}
            <div className="flex">
              <div className="mr-4 flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-[#EA3A70] text-white flex items-center justify-center font-bold">
                  {recommendedOption === 'Virtual Office' ? '2' : '3'}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-medium text-white mb-2">
                  Operational Setup{' '}
                  {recommendedOption === 'Virtual Office' ? '(Day 2)' : '(Week ' + (recommendedOption === 'Branch Office' ? '3' : '4') + ')'}
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                      <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                    </div>
                    <span className="text-purple-100">
                      {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Open Dutch business bank account' : recommendedOption === 'Branch Office' ? 'Set up local bank account if needed' : 'Configure virtual business presence'}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                      <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                    </div>
                    <span className="text-purple-100">
                      {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Set up accounting and bookkeeping systems' : recommendedOption === 'Branch Office' ? 'Implement accounting procedures for branch' : 'Set up online presence with local address'}
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                      <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                    </div>
                    <span className="text-purple-100">
                      {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Begin operations and compliance monitoring' : recommendedOption === 'Branch Office' ? 'Start branch operations' : 'Begin market testing and business development'}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-center">
            <button onClick={() => setShowPremiumModal(true)} className="px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 flex items-center">
              <LockIcon className="h-4 w-4 mr-2" />
              Unlock Detailed Timeline
            </button>
          </div>
        </div>
        {/* Next Steps & Action Plan */}
        <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333]">
          <h2 className="text-2xl font-bold text-white mb-4">
            Next Steps & Action Plan
          </h2>
          <p className="text-purple-100 mb-6">
            Here are the recommended next steps to move forward with your market
            entry strategy.
          </p>
          <div className="space-y-4 mb-6">
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333]">
              <h3 className="text-lg font-medium text-white mb-2">
                Immediate Actions
              </h3>
              <ol className="space-y-2 list-decimal list-inside">
                <li className="text-purple-100">
                  Schedule a consultation with our legal experts to discuss your
                  specific needs
                </li>
                <li className="text-purple-100">
                  Prepare required KYC documentation for{' '}
                  {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'company registration' : recommendedOption === 'Branch Office' ? 'branch registration' : 'virtual office setup'}
                </li>
                <li className="text-purple-100">
                  Review and finalize your business plan for {targetMarket}
                </li>
              </ol>
            </div>
            <div className="bg-[#EA3A70]/10 rounded-lg p-4 border border-[#EA3A70]/30">
              <div className="flex items-center">
                <InfoIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                <h3 className="text-lg font-medium text-white">
                  Ready to Begin?
                </h3>
              </div>
              <p className="text-purple-100 mt-2 mb-4">
                Start your {recommendedOption}{' '}
                {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'registration process' : recommendedOption === 'Branch Office' ? 'setup process' : 'setup'}{' '}
                today and get your business operational within{' '}
                {recommendedOption === 'Dutch BV (Private Limited Company)' ? '3-4 weeks' : recommendedOption === 'Branch Office' ? '2-3 weeks' : '1-2 days'}
                .
              </p>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                <button className="px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 font-medium flex items-center justify-center">
                  <ArrowRightIcon className="h-4 w-4 mr-2" />
                  Start{' '}
                  {recommendedOption === 'Dutch BV (Private Limited Company)' ? 'Registration Process' : recommendedOption === 'Branch Office' ? 'Branch Setup' : 'Virtual Office Setup'}
                </button>
                <button className="px-4 py-2 bg-white/10 text-white border border-white/20 rounded-lg hover:bg-white/20 font-medium flex items-center justify-center">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
          <div className="bg-[#0A0826] rounded-lg p-6 border border-[#333333]">
            <h3 className="text-lg font-medium text-white mb-4">
              Upgrade to Premium Membership
            </h3>
            <p className="text-purple-100 mb-4">
              Get full access to our comprehensive market entry support
              services, including:
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start">
                <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                  <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                </div>
                <span className="text-purple-100">
                  Complete {recommendedOption.toLowerCase()} formation service
                  with dedicated support
                </span>
              </li>
              <li className="flex items-start">
                <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                  <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                </div>
                <span className="text-purple-100">
                  Ongoing compliance monitoring and advisory services
                </span>
              </li>
              <li className="flex items-start">
                <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                  <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                </div>
                <span className="text-purple-100">
                  Access to our full suite of business management tools
                </span>
              </li>
              <li className="flex items-start">
                <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                  <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                </div>
                <span className="text-purple-100">
                  Priority support from our team of experts
                </span>
              </li>
            </ul>
            <div className="flex flex-col sm:flex-row items-center justify-between bg-[#1E1B3F] p-4 rounded-lg">
              <div>
                <span className="text-sm text-purple-200">
                  Annual Membership
                </span>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-white">€1,495</span>
                  <span className="text-sm text-purple-200 ml-1">/year</span>
                </div>
                <span className="text-sm text-[#EA3A70]">
                  Includes Premium Memo (Save €199)
                </span>
              </div>
              <button onClick={() => setShowPremiumModal(true)} className="mt-4 sm:mt-0 px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 font-medium flex items-center">
                <CreditCardIcon className="h-4 w-4 mr-2" />
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </div>
      {showPremiumModal && <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-[#1E1B3F] rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-white mb-2">
              Unlock Premium Content
            </h3>
            <p className="text-purple-100 mb-6">
              Get access to detailed comparisons, in-depth analysis, and expert
              recommendations tailored to your business.
            </p>
            <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mb-6">
              <h4 className="text-lg font-medium text-white mb-2">
                Premium Memo Includes:
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                    <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                  </div>
                  <span className="text-purple-100">
                    Detailed comparison of all market entry options
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                    <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                  </div>
                  <span className="text-purple-100">
                    Complete tax implications analysis
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                    <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                  </div>
                  <span className="text-purple-100">
                    Customized implementation roadmap
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="bg-[#EA3A70]/20 p-1 rounded-full mt-1 mr-2">
                    <CheckIcon className="h-4 w-4 text-[#EA3A70]" />
                  </div>
                  <span className="text-purple-100">
                    30-minute consultation with our experts
                  </span>
                </li>
              </ul>
            </div>
            <div className="flex items-center justify-between bg-[#0A0826] p-4 rounded-lg mb-6">
              <div>
                <span className="text-2xl font-bold text-white">€199</span>
                <span className="text-sm text-purple-200 ml-1">one-time</span>
              </div>
              <span className="text-sm text-[#EA3A70]">
                Or included with membership
              </span>
            </div>
            <div className="flex space-x-3">
              <button className="flex-1 px-4 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 font-medium">
                Unlock Premium
              </button>
              <button onClick={() => setShowPremiumModal(false)} className="px-4 py-3 bg-transparent text-white border border-white/20 rounded-lg hover:bg-white/10">
                Cancel
              </button>
            </div>
          </div>
        </div>}
    </div>;
}