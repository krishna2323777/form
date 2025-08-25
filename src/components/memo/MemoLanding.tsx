import React, { useState } from 'react';
import { ArrowRightIcon, CheckIcon, GlobeIcon, BookOpenIcon, BuildingIcon, ShieldIcon } from 'lucide-react';
import { MemoWizard } from './MemoWizard';

export function MemoLanding() {
  const [showWizard, setShowWizard] = useState(false);
  if (showWizard) {
    return <MemoWizard onClose={() => setShowWizard(false)} />;
  }
  return <div className="min-h-screen bg-[#0A0826] text-white">
      {/* Header with Logo */}
      <div className="absolute top-0 left-0 p-6 z-20">
        <img src="/logo.png" alt="HOUSE of COMPANIES" className="h-12 w-auto" />
      </div>
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#4A2D80] to-[#EA3A70] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-purple-200">
              Your Personalized Market Entry Roadmap
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-purple-100">
              Get expert insights on the most efficient way to enter European
              markets
            </p>
            <button onClick={() => setShowWizard(true)} className="px-8 py-4 bg-gradient-to-r from-[#EA3A70] to-[#4A2D80] rounded-xl text-white font-medium text-lg hover:opacity-90 transition-all transform hover:scale-105 shadow-lg">
              Create Your Free Market Entry Memo
            </button>
            <div className="mt-6 text-purple-200 flex justify-center space-x-8">
              <div className="flex items-center">
                <CheckIcon className="h-5 w-5 mr-2 text-[#EA3A70]" />
                <span>No accountant needed</span>
              </div>
              <div className="flex items-center">
                <CheckIcon className="h-5 w-5 mr-2 text-[#EA3A70]" />
                <span>2-minute setup</span>
              </div>
              <div className="flex items-center">
                <CheckIcon className="h-5 w-5 mr-2 text-[#EA3A70]" />
                <span>Expert support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Value Proposition Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">
            Why Use Our Market Entry Tool?
          </h2>
          <p className="text-xl text-purple-200 max-w-3xl mx-auto">
            Make informed decisions with customized insights tailored to your
            business needs
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333] hover:border-[#EA3A70] transition-colors">
            <div className="bg-[#EA3A70]/20 p-3 rounded-xl inline-block mb-4">
              <GlobeIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Comprehensive Analysis</h3>
            <p className="text-purple-200">
              Get detailed insights on tax implications, legal structures, and
              compliance requirements specific to your business activities.
            </p>
          </div>
          <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333] hover:border-[#EA3A70] transition-colors">
            <div className="bg-[#EA3A70]/20 p-3 rounded-xl inline-block mb-4">
              <BuildingIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Actionable Roadmap</h3>
            <p className="text-purple-200">
              Receive a step-by-step implementation plan with timelines,
              required resources, and critical decision points.
            </p>
          </div>
          <div className="bg-[#1E1B3F] rounded-xl p-6 border border-[#333333] hover:border-[#EA3A70] transition-colors">
            <div className="bg-[#EA3A70]/20 p-3 rounded-xl inline-block mb-4">
              <ShieldIcon className="h-8 w-8 text-[#EA3A70]" />
            </div>
            <h3 className="text-xl font-bold mb-2">Risk Mitigation</h3>
            <p className="text-purple-200">
              Identify potential pitfalls and compliance risks before they
              become costly problems for your international expansion.
            </p>
          </div>
        </div>
      </div>
      {/* How It Works Section */}
      <div className="bg-[#1E1B3F] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-purple-200 max-w-3xl mx-auto">
              Get your customized roadmap in under 10 minutes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-[#EA3A70]/20 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#EA3A70]">1</span>
              </div>
              <h3 className="text-lg font-bold mb-2">
                Share Your Business Profile
              </h3>
              <p className="text-purple-200">
                Tell us about your business and expansion goals
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#EA3A70]/20 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#EA3A70]">2</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Select Target Markets</h3>
              <p className="text-purple-200">
                Choose where you want to expand your business
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#EA3A70]/20 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#EA3A70]">3</span>
              </div>
              <h3 className="text-lg font-bold mb-2">
                Define Your Requirements
              </h3>
              <p className="text-purple-200">
                Specify your business activities and priorities
              </p>
            </div>
            <div className="text-center">
              <div className="bg-[#EA3A70]/20 h-16 w-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-[#EA3A70]">4</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Get Your Roadmap</h3>
              <p className="text-purple-200">
                Receive your personalized market entry plan
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Trust Indicators */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-[#0A0826] rounded-xl p-8 border border-[#333333]">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">
              Trusted by 1000+ Businesses
            </h2>
            <p className="text-purple-200">
              Join companies from around the world who have successfully
              expanded into European markets
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-[#EA3A70]">94%</div>
              <p className="text-sm text-purple-200 mt-2">
                Client satisfaction rate
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#EA3A70]">27+</div>
              <p className="text-sm text-purple-200 mt-2">
                European countries covered
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#EA3A70]">10k+</div>
              <p className="text-sm text-purple-200 mt-2">Memos generated</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-[#EA3A70]">48h</div>
              <p className="text-sm text-purple-200 mt-2">
                Average implementation time
              </p>
            </div>
          </div>
          <div className="flex justify-center">
            <button onClick={() => setShowWizard(true)} className="px-8 py-4 bg-gradient-to-r from-[#EA3A70] to-[#4A2D80] rounded-xl text-white font-medium text-lg hover:opacity-90 transition-all flex items-center">
              Start Your Market Entry Plan
              <ArrowRightIcon className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>;
}