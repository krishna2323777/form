import React from 'react';
import { FileTextIcon, UploadIcon } from 'lucide-react';
import { DocumentUploadCard } from '../onboarding/DocumentUploadCard';
export function Documents() {
  return <div className="w-full min-h-screen bg-white">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Documents</h1>
            <p className="text-gray-600 mt-1">
              Manage and organize your company documents
            </p>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium flex items-center">
            <UploadIcon className="h-4 w-4 mr-2" />
            Upload Document
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <DocumentUploadCard document={{
          id: 'articles',
          name: 'Articles of Association',
          description: 'Official company registration document',
          status: 'approved',
          required: true,
          fileName: 'Articles_of_Association_2023.pdf',
          uploadDate: 'Jan 15, 2024',
          fileSize: '2.3 MB',
          fileUrl: '#',
          verifiedBy: 'John Smith',
          verificationDate: '2024-01-16'
        }} onUpload={file => console.log('Uploading file:', file)} />
          <DocumentUploadCard document={{
          id: 'kvk',
          name: 'KvK Extract',
          description: 'Chamber of Commerce registration extract',
          status: 'pending_review',
          required: true,
          fileName: 'KvK_Extract_2024.pdf',
          uploadDate: 'Jan 20, 2024',
          fileSize: '1.1 MB',
          fileUrl: '#'
        }} onUpload={file => console.log('Uploading file:', file)} />
          <DocumentUploadCard document={{
          id: 'shareholders',
          name: 'Shareholders Register',
          description: 'Current shareholders information',
          status: 'not_uploaded',
          required: true,
          acceptedTypes: ['PDF', 'DOC', 'DOCX'],
          maxAgeDays: 30
        }} onUpload={file => console.log('Uploading file:', file)} />
        </div>
      </div>
    </div>;
}