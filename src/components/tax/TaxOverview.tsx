import React, { useState } from 'react';
import { AlertCircleIcon, ClockIcon, CheckCircleIcon, CalculatorIcon, ArrowRightIcon, FileTextIcon, SearchIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { VATFilingWorkflow } from '../workflows/VATFilingWorkflow';
import { ObjectionLetters } from './ObjectionLetters';
import { VIESCheck } from './VIESCheck';
import { TaxAssessments } from './TaxAssessments';
import { TaxMemo } from './TaxMemo';
interface CompanyProfile {
  id: string;
  name: string;
  country: string;
}
export function TaxOverview() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showWorkflow, setShowWorkflow] = useState(false);
  const [showCorporateTaxCalculator, setShowCorporateTaxCalculator] = useState(false);
  const [showVATCalculator, setShowVATCalculator] = useState(false);
  const [showPayrollTaxCalculator, setShowPayrollTaxCalculator] = useState(false);
  const companyProfiles: CompanyProfile[] = [{
    id: '1',
    name: 'Tech Innovations Ltd',
    country: 'United Kingdom'
  }, {
    id: '2',
    name: 'Tech Innovations B.V.',
    country: 'Netherlands'
  }];
  return <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Tax Center</h1>
              <p className="text-gray-600 mt-1">
                Manage your tax filings, assessments, and compliance
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
                Start New Filing
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4">
          <nav className="flex space-x-8">
            <button onClick={() => setActiveTab('overview')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Overview
            </button>
            <button onClick={() => setActiveTab('assessments')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'assessments' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Tax Assessments
            </button>
            <button onClick={() => setActiveTab('objections')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'objections' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Objection Letters
            </button>
            <button onClick={() => setActiveTab('taxMemo')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'taxMemo' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Tax Memo
            </button>
            <button onClick={() => setActiveTab('calculations')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'calculations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Tax Calculations
            </button>
            <button onClick={() => setActiveTab('viesCheck')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'viesCheck' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              VIES Check
            </button>
          </nav>
        </div>
      </div>
      <div className="container mx-auto px-4 py-6">
        {activeTab === 'overview' && <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              {showWorkflow ? <VATFilingWorkflow /> : <div className="space-y-6">
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Upcoming Tax Deadlines
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100">
                        <div className="flex items-center">
                          <AlertCircleIcon className="h-5 w-5 text-red-500 mr-3" />
                          <div>
                            <p className="font-medium text-red-900">
                              Q1 VAT Return Due
                            </p>
                            <p className="text-sm text-red-700">
                              Due in 5 days
                            </p>
                          </div>
                        </div>
                        <button onClick={() => setShowWorkflow(true)} className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-medium">
                          File Now
                        </button>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                        <div className="flex items-center">
                          <ClockIcon className="h-5 w-5 text-yellow-500 mr-3" />
                          <div>
                            <p className="font-medium text-yellow-900">
                              Annual Corporate Tax
                            </p>
                            <p className="text-sm text-yellow-700">
                              Due in 2 months
                            </p>
                          </div>
                        </div>
                        <Link to="/taxes/corporate-tax">
                          <button className="px-3 py-1 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 text-sm font-medium">
                            Prepare
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">
                      Recent Filings
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">
                              Q4 VAT Return 2023
                            </p>
                            <p className="text-sm text-gray-500">
                              Filed on Jan 15, 2024
                            </p>
                          </div>
                        </div>
                        <button className="text-blue-600 hover:text-blue-800">
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>}
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Tax Overview
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">
                      Next VAT Return
                    </span>
                    <span className="font-medium text-gray-900">Q1 2024</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Last Filed</span>
                    <span className="font-medium text-gray-900">Q4 2023</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Filing Status</span>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Up to date
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button onClick={() => setActiveTab('assessments')} className="w-full flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors">
                    <div className="flex items-center">
                      <FileTextIcon className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="text-sm font-medium text-blue-700">
                        Upload Tax Assessment
                      </span>
                    </div>
                    <ArrowRightIcon className="h-4 w-4 text-blue-600" />
                  </button>
                  <button onClick={() => setActiveTab('objections')} className="w-full flex items-center justify-between p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors">
                    <div className="flex items-center">
                      <FileTextIcon className="h-5 w-5 text-purple-600 mr-2" />
                      <span className="text-sm font-medium text-purple-700">
                        Create Objection Letter
                      </span>
                    </div>
                    <ArrowRightIcon className="h-4 w-4 text-purple-600" />
                  </button>
                  <button onClick={() => setActiveTab('calculations')} className="w-full flex items-center justify-between p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
                    <div className="flex items-center">
                      <CalculatorIcon className="h-5 w-5 text-green-600 mr-2" />
                      <span className="text-sm font-medium text-green-700">
                        Calculate Taxes
                      </span>
                    </div>
                    <ArrowRightIcon className="h-4 w-4 text-green-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>}
        {activeTab === 'assessments' && <TaxAssessments />}
        {activeTab === 'objections' && <ObjectionLetters companyProfiles={companyProfiles} />}
        {activeTab === 'taxMemo' && <TaxMemo />}
        {activeTab === 'calculations' && <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Tax Calculations
              </h1>
              <p className="text-gray-600 mt-1">
                Calculate and analyze your tax obligations
              </p>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center mb-4">
                <CalculatorIcon className="h-5 w-5 text-blue-600 mr-2" />
                <h3 className="text-lg font-medium text-gray-900">
                  Available Calculators
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-medium text-gray-900 mb-2">
                    Corporate Tax Calculator
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">
                    Calculate your corporate tax obligations based on revenue,
                    expenses, and applicable rates
                  </p>
                  <button onClick={() => setShowCorporateTaxCalculator(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium flex items-center">
                    Start Calculation
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-medium text-gray-900 mb-2">
                    VAT Calculator
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">
                    Determine VAT payments or refunds based on your business
                    transactions
                  </p>
                  <button onClick={() => setShowVATCalculator(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium flex items-center">
                    Start Calculation
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-medium text-gray-900 mb-2">
                    Payroll Tax Calculator
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">
                    Calculate employee and employer tax obligations for payroll
                  </p>
                  <button onClick={() => setShowPayrollTaxCalculator(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium flex items-center">
                    Start Calculation
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </button>
                </div>
                <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <h4 className="font-medium text-gray-900 mb-2">
                    International Tax Planner
                  </h4>
                  <p className="text-sm text-gray-500 mb-4">
                    Plan your tax strategy across multiple jurisdictions
                  </p>
                  <Link to="/taxes/international-planner">
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium flex items-center">
                      Start Planning
                      <ArrowRightIcon className="ml-2 h-4 w-4" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Recent Calculations
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0">
                  <div className="flex items-center">
                    <CalculatorIcon className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Q1 VAT Calculation
                      </p>
                      <p className="text-sm text-gray-500">
                        Calculated on Mar 05, 2024
                      </p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800">
                    View
                  </button>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-200 last:border-0">
                  <div className="flex items-center">
                    <CalculatorIcon className="h-5 w-5 text-gray-400 mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        2023 Corporate Tax Estimate
                      </p>
                      <p className="text-sm text-gray-500">
                        Calculated on Feb 15, 2024
                      </p>
                    </div>
                  </div>
                  <button className="text-blue-600 hover:text-blue-800">
                    View
                  </button>
                </div>
              </div>
            </div>
          </div>}
        {activeTab === 'viesCheck' && <VIESCheck />}
      </div>
    </div>;
}