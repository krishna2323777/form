import React, { useState } from 'react';
import { FileTextIcon, DownloadIcon, BarChart2Icon, TrendingUpIcon, BookIcon, FolderIcon, EyeIcon } from 'lucide-react';
import { ReportApproval } from './ReportApproval';
type DocumentType = 'all' | 'balance-sheet' | 'trial-balance' | 'profit-loss' | 'financial-statement';
export function Reports() {
  const [selectedYear, setSelectedYear] = useState('all');
  const [selectedType, setSelectedType] = useState<DocumentType>('all');
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const years = ['all', '2023', '2024', '2025'];
  const documentTypes = [{
    id: 'all',
    name: 'All Documents',
    icon: FolderIcon
  }, {
    id: 'balance-sheet',
    name: 'Balance Sheet',
    icon: BarChart2Icon
  }, {
    id: 'trial-balance',
    name: 'Trial Balance',
    icon: BookIcon
  }, {
    id: 'profit-loss',
    name: 'Profit & Loss Statement',
    icon: TrendingUpIcon
  }, {
    id: 'financial-statement',
    name: 'Financial Statement',
    icon: FileTextIcon
  }];
  const reports = [{
    id: '1',
    name: 'Annual Balance Sheet 2023',
    type: 'balance-sheet',
    year: '2023',
    date: '2024-01-15',
    size: '2.5 MB'
  }, {
    id: '2',
    name: 'Q4 Profit & Loss Statement 2023',
    type: 'profit-loss',
    year: '2023',
    date: '2024-01-15',
    size: '1.8 MB'
  }];
  const filteredReports = reports.filter(report => (selectedYear === 'all' || report.year === selectedYear) && (selectedType === 'all' || report.type === selectedType));
  return <div className="space-y-6">
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Year
          </label>
          <select value={selectedYear} onChange={e => setSelectedYear(e.target.value)} className="border border-gray-300 rounded-md px-4 py-2">
            {years.map(year => <option key={year} value={year}>
                {year === 'all' ? 'All Years' : year}
              </option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Document Type
          </label>
          <div className="flex flex-wrap gap-2">
            {documentTypes.map(type => {
            const Icon = type.icon;
            return <button key={type.id} onClick={() => setSelectedType(type.id as DocumentType)} className={`flex items-center px-3 py-2 rounded-md text-sm ${selectedType === type.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  <Icon className="h-4 w-4 mr-2" />
                  {type.name}
                </button>;
          })}
          </div>
        </div>
      </div>
      {/* Reports List */}
      {filteredReports.length > 0 ? <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredReports.map(report => <div key={report.id} className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3">
                  <div className="bg-blue-100 p-2 rounded">
                    <FileTextIcon className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {report.name}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      Generated: {new Date(report.date).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-500">Size: {report.size}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedReport(report.id)} className="text-blue-600 hover:text-blue-800">
                  <EyeIcon className="h-5 w-5" />
                </button>
              </div>
            </div>)}
        </div> : <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <FileTextIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">
            No reports found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            No financial reports found matching your criteria.
          </p>
        </div>}
      {/* Report Approval Modal */}
      {selectedReport && <ReportApproval reportName="Annual Balance Sheet 2023" reportDate="December 31, 2023" onClose={() => setSelectedReport(null)} />}
    </div>;
}