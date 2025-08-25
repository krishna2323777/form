import React, { useState } from 'react';
import { CompanyProfile } from './CompanyProfile';
import { Agreements } from './company/Agreements';
import { CorporateChanges } from './company/CorporateChanges';
import { Applications } from './company/Applications';
export function Company() {
  const [activeTab, setActiveTab] = useState('profile');
  return <main className="w-full min-h-screen bg-white">
      {/* Legal Actions Navigation */}
      <div className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-8">
            <button onClick={() => setActiveTab('profile')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'profile' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Company Profile
            </button>
            <button onClick={() => setActiveTab('applications')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'applications' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Applications
            </button>
            <button onClick={() => setActiveTab('agreements')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'agreements' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
             Legal Agreements
            </button>
            <button onClick={() => setActiveTab('changes')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'changes' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Corporate Changes
            </button>
          </nav>
        </div>
      </div>
      {/* Content Area */}
      <div className="container mx-auto px-4 py-6">
        {activeTab === 'profile' && <CompanyProfile />}
        {activeTab === 'applications' && <Applications />}
        {activeTab === 'agreements' && <Agreements />}
        {activeTab === 'changes' && <CorporateChanges />}
      </div>
    </main>;
}