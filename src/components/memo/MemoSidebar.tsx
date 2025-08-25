import React, { useState, memo } from 'react';
import { ChevronDownIcon, ChevronUpIcon, BookmarkIcon, FileTextIcon, BuildingIcon, GlobeIcon, PercentIcon, ClockIcon, UserIcon, ShieldIcon } from 'lucide-react';
export function MemoSidebar() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    'executive-summary': true,
    'market-entry-options': false,
    'regulatory-compliance': false,
    'implementation-timeline': false,
    'resource-requirements': false,
    'risk-assessment': false,
    'next-steps': false
  });
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };
  const sections = [{
    id: 'executive-summary',
    title: 'Executive Summary',
    icon: FileTextIcon,
    subsections: ['Overview & Recommendation', 'Key Decision Factors', 'Next Steps Summary']
  }, {
    id: 'market-entry-options',
    title: 'Market Entry Options',
    icon: BuildingIcon,
    subsections: ['Virtual Office', 'Branch Office', 'Dutch BV (Private Limited)', 'Comparison & Analysis']
  }, {
    id: 'regulatory-compliance',
    title: 'Regulatory & Compliance',
    icon: ShieldIcon,
    subsections: ['Registration Requirements', 'Tax Obligations', 'Employment Regulations', 'Industry-Specific Requirements']
  }, {
    id: 'implementation-timeline',
    title: 'Implementation Timeline',
    icon: ClockIcon,
    subsections: ['Phase 1: Preparation', 'Phase 2: Registration', 'Phase 3: Operational Setup', 'Critical Path Activities']
  }, {
    id: 'resource-requirements',
    title: 'Resource Requirements',
    icon: PercentIcon,
    subsections: ['Estimated Costs', 'Human Resources', 'Professional Services', 'Technology & Infrastructure']
  }, {
    id: 'risk-assessment',
    title: 'Risk Assessment',
    icon: ShieldIcon,
    subsections: ['Common Pitfalls', 'Risk Mitigation Strategies', 'Compliance Best Practices', 'Contingency Planning']
  }, {
    id: 'next-steps',
    title: 'Next Steps & Action Plan',
    icon: FileTextIcon,
    subsections: ['Immediate Actions', 'Research Recommendations', 'Decision Points', 'Support Options']
  }];
  return <div className="w-72 bg-[#1E1B3F] border-r border-[#333333] h-screen overflow-y-auto">
      <div className="p-4 border-b border-[#333333]">
        <h2 className="text-xl font-bold text-white">Market Entry Roadmap</h2>
        <p className="text-sm text-purple-200">
          Personalized for your business
        </p>
      </div>
      <div className="p-4">
        <div className="relative">
          <input type="text" placeholder="Search memo..." className="w-full bg-[#0A0826] border border-[#333333] rounded-lg pl-3 pr-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" />
        </div>
      </div>
      <div className="p-4">
        <div className="space-y-2">
          {sections.map(section => {
          const Icon = section.icon;
          const isExpanded = expandedSections[section.id];
          return <div key={section.id} className="border border-[#333333] rounded-lg overflow-hidden">
                <button onClick={() => toggleSection(section.id)} className={`w-full flex items-center justify-between p-3 text-left ${isExpanded ? 'bg-[#EA3A70]/20 border-b border-[#333333]' : 'hover:bg-[#0A0826]/50'}`}>
                  <div className="flex items-center">
                    <Icon className={`h-5 w-5 mr-2 ${isExpanded ? 'text-[#EA3A70]' : 'text-white'}`} />
                    <span className={`font-medium ${isExpanded ? 'text-[#EA3A70]' : 'text-white'}`}>
                      {section.title}
                    </span>
                  </div>
                  {isExpanded ? <ChevronUpIcon className="h-5 w-5 text-[#EA3A70]" /> : <ChevronDownIcon className="h-5 w-5 text-white" />}
                </button>
                {isExpanded && <div className="bg-[#0A0826] p-2">
                    <ul className="space-y-1">
                      {section.subsections.map(subsection => <li key={subsection}>
                          <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-purple-100 hover:bg-[#1E1B3F] transition-colors">
                            {subsection}
                          </button>
                        </li>)}
                    </ul>
                  </div>}
              </div>;
        })}
        </div>
      </div>
      <div className="p-4 border-t border-[#333333]">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-medium text-white">
            Bookmarked Sections
          </h3>
          <BookmarkIcon className="h-4 w-4 text-[#EA3A70]" />
        </div>
        <div className="space-y-1">
          <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-purple-100 hover:bg-[#1E1B3F] transition-colors flex items-center">
            <BuildingIcon className="h-4 w-4 mr-2 text-[#EA3A70]" />
            Dutch BV Comparison
          </button>
          <button className="w-full text-left px-3 py-2 rounded-lg text-sm text-purple-100 hover:bg-[#1E1B3F] transition-colors flex items-center">
            <ClockIcon className="h-4 w-4 mr-2 text-[#EA3A70]" />
            Implementation Timeline
          </button>
        </div>
      </div>
    </div>;
}