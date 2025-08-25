import React, { useState } from 'react';
import { LineChartIcon, UploadIcon, FileTextIcon, BrainCircuitIcon, ArrowRightIcon, BarChart3Icon, PieChartIcon, EyeIcon, DownloadIcon } from 'lucide-react';
import { FinancialDocuments } from './FinancialDocuments';
import { Transactions } from './Transactions';
import { Reports } from './Reports';
import { ReportTemplates } from './ReportTemplates';
import { ReportGenerationWorkflow } from '../workflows/ReportGenerationWorkflow';
export function FinancialProfile() {
  const [activeTab, setActiveTab] = useState('overview');
  const [showTemplates, setShowTemplates] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const handleSelectTemplate = (templateId: string) => {
    const templateNames: Record<string, string> = {
      'balance-sheet': 'Balance Sheet',
      'income-statement': 'Income Statement',
      'cash-flow': 'Cash Flow Statement',
      'tax-report': 'Tax Report',
      'expense-analysis': 'Expense Analysis',
      'annual-report': 'Annual Report'
    };
    setSelectedTemplate({
      id: templateId,
      name: templateNames[templateId] || 'Report'
    });
    setShowTemplates(false);
  };
  return <main className="w-full min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <LineChartIcon className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">
              Financial Overview
            </h1>
          </div>
          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 text-sm bg-green-600 rounded-md text-white hover:bg-green-700 flex items-center">
              <UploadIcon className="h-4 w-4 mr-2" />
              Upload Financial Documents
            </button>
            <button onClick={() => setShowTemplates(true)} className="px-4 py-2 text-sm bg-blue-600 rounded-md text-white hover:bg-blue-700 flex items-center">
              Generate Report
              <ArrowRightIcon className="h-4 w-4 ml-2" />
            </button>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        {/* Add tab navigation */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button onClick={() => setActiveTab('overview')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Overview
            </button>
            <button onClick={() => setActiveTab('transactions')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'transactions' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Transactions
            </button>
            <button onClick={() => setActiveTab('reports')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'reports' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Reports
            </button>
            <button onClick={() => setActiveTab('documents')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'documents' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Documents
            </button>
          </nav>
        </div>
        {activeTab === 'overview' ? <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* AI Accounting Integration */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                <div className="flex items-center space-x-3 mb-4">
                  <BrainCircuitIcon className="h-8 w-8" />
                  <h2 className="text-xl font-semibold">
                    AI Accounting Assistant
                  </h2>
                </div>
                <p className="mb-4 text-blue-100">
                  Let our AI help you categorize transactions, reconcile
                  accounts, and generate insights from your financial data.
                </p>
                <button className="bg-white text-blue-600 px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-50">
                  Start AI Analysis
                </button>
              </div>
              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <UploadIcon className="h-6 w-6 text-blue-600 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Upload Financial Data
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Import transactions, receipts, and statements
                  </p>
                  <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Upload Files →
                  </button>
                </div>
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <FileTextIcon className="h-6 w-6 text-green-600 mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Financial Reports
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Generate custom reports and analysis
                  </p>
                  <button onClick={() => setShowTemplates(true)} className="text-green-600 hover:text-green-800 text-sm font-medium">
                    Create Report →
                  </button>
                </div>
              </div>
              {/* Financial Overview */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Financial Overview
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Revenue (YTD)</span>
                    <span className="text-lg font-semibold text-gray-900">
                      €125,000
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Expenses (YTD)</span>
                    <span className="text-lg font-semibold text-gray-900">
                      €82,000
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Net Profit</span>
                    <span className="text-lg font-semibold text-green-600">
                      €43,000
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* Right Column */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Recent Activity
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="bg-blue-100 p-2 rounded">
                      <UploadIcon className="h-4 w-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Bank Statement Imported
                      </p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="bg-green-100 p-2 rounded">
                      <FileTextIcon className="h-4 w-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Q3 Report Generated
                      </p>
                      <p className="text-xs text-gray-500">1 day ago</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Favorite Reports */}
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Favorite Reports
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-purple-100 p-2 rounded">
                        <BarChart3Icon className="h-4 w-4 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Monthly P&L Statement
                        </p>
                        <p className="text-xs text-gray-500">
                          Last accessed: Yesterday
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <DownloadIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-100 p-2 rounded">
                        <PieChartIcon className="h-4 w-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Expense Breakdown
                        </p>
                        <p className="text-xs text-gray-500">
                          Last accessed: 2 days ago
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <DownloadIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-green-100 p-2 rounded">
                        <LineChartIcon className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          Cash Flow Analysis
                        </p>
                        <p className="text-xs text-gray-500">
                          Last accessed: 3 days ago
                        </p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <DownloadIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> : activeTab === 'transactions' ? <Transactions /> : activeTab === 'reports' ? <Reports /> : <FinancialDocuments />}
      </div>
      {/* Report Templates Modal */}
      {showTemplates && <ReportTemplates onClose={() => setShowTemplates(false)} onSelectTemplate={handleSelectTemplate} />}
      {/* Report Generation Workflow */}
      {selectedTemplate && <ReportGenerationWorkflow templateId={selectedTemplate.id} templateName={selectedTemplate.name} onClose={() => setSelectedTemplate(null)} />}
    </main>;
}