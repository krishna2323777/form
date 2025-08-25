import React, { useState } from 'react';
import { MegaphoneIcon, GlobeIcon, Share2Icon, FileTextIcon, PlusIcon, ArrowRightIcon } from 'lucide-react';
import { GoogleMyBusiness } from '../components/marketing/GoogleMyBusiness';
import { CitationBuilder } from '../components/marketing/CitationBuilder';
import { ContentGenerator } from '../components/marketing/ContentGenerator';
import { SocialConnections } from '../components/marketing/SocialConnections';
export function Marketing() {
  const [activeTab, setActiveTab] = useState('overview');
  return <main className="w-full min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MegaphoneIcon className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-800">
              Local Marketing Hub
            </h1>
          </div>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium flex items-center">
            <PlusIcon className="h-4 w-4 mr-2" />
            Create Campaign
          </button>
        </div>
      </header>
      {/* Navigation */}
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4">
          <nav className="-mb-px flex space-x-8">
            <button onClick={() => setActiveTab('overview')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Overview
            </button>
            <button onClick={() => setActiveTab('gmb')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'gmb' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Google My Business
            </button>
            <button onClick={() => setActiveTab('citations')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'citations' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Citations
            </button>
            <button onClick={() => setActiveTab('content')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'content' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Content Generator
            </button>
            <button onClick={() => setActiveTab('social')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'social' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Social Networks
            </button>
          </nav>
        </div>
      </div>
      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        {activeTab === 'overview' ? <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <GlobeIcon className="h-8 w-8 text-blue-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Google My Business
              </h3>
              <p className="text-gray-600 mb-4">
                Manage your Google Business Profile, respond to reviews, and
                track performance.
              </p>
              <button onClick={() => setActiveTab('gmb')} className="text-blue-600 hover:text-blue-800 flex items-center text-sm font-medium">
                Manage Profile
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </button>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <Share2Icon className="h-8 w-8 text-green-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Citation Building
              </h3>
              <p className="text-gray-600 mb-4">
                Build and manage your business listings across the web.
              </p>
              <button onClick={() => setActiveTab('citations')} className="text-green-600 hover:text-green-800 flex items-center text-sm font-medium">
                Build Citations
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </button>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <FileTextIcon className="h-8 w-8 text-purple-600 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Content Generator
              </h3>
              <p className="text-gray-600 mb-4">
                Create and schedule engaging content for your social networks.
              </p>
              <button onClick={() => setActiveTab('content')} className="text-purple-600 hover:text-purple-800 flex items-center text-sm font-medium">
                Generate Content
                <ArrowRightIcon className="h-4 w-4 ml-2" />
              </button>
            </div>
          </div> : activeTab === 'gmb' ? <GoogleMyBusiness /> : activeTab === 'citations' ? <CitationBuilder /> : activeTab === 'content' ? <ContentGenerator /> : <SocialConnections />}
      </div>
    </main>;
}