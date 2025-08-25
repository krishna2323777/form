import React, { useState } from 'react';
import { PlayCircleIcon, BookOpenIcon, MessageSquareIcon, ArrowRightIcon, ThumbsUpIcon, ShareIcon, UserIcon, StarIcon, BrainCircuitIcon, BuildingIcon, GlobeIcon, FileTextIcon } from 'lucide-react';
export function Discover() {
  const [activeTab, setActiveTab] = useState<'all' | 'blogs' | 'videos'>('all');
  const featuredContent = {
    title: "What's new in Entity Management",
    description: 'Discover how our latest AI-powered features can streamline your international business operations',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80'
  };
  const latestUpdates = [{
    icon: <BrainCircuitIcon className="h-6 w-6" />,
    title: 'AI-Powered Document Analysis',
    description: 'Automatically extract and validate information from your corporate documents',
    date: '2 days ago',
    category: 'New Feature'
  }, {
    icon: <BuildingIcon className="h-6 w-6" />,
    title: 'Enhanced Corporate Structure Visualization',
    description: 'New interactive diagram tools for complex corporate structures',
    date: '1 week ago',
    category: 'Update'
  }, {
    icon: <GlobeIcon className="h-6 w-6" />,
    title: 'Multi-jurisdiction Compliance Tracking',
    description: 'Stay compliant across all your operating countries',
    date: '2 weeks ago',
    category: 'Feature'
  }];
  const blogPosts = [{
    title: 'Understanding Dutch Corporate Requirements',
    description: 'A comprehensive guide to establishing and maintaining a Dutch BV',
    author: 'Maria van der Berg',
    authorRole: 'Legal Expert',
    readTime: '8 min read',
    likes: 234,
    comments: 45,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80'
  }, {
    title: 'Tax Optimization Strategies for 2024',
    description: 'Learn about the latest tax planning opportunities for international businesses',
    author: 'John Smith',
    authorRole: 'Tax Advisor',
    readTime: '12 min read',
    likes: 189,
    comments: 32,
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80'
  }];
  const videoTutorials = [{
    title: 'Getting Started with House of Companies',
    duration: '5:32',
    views: '2.4k',
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80'
  }, {
    title: 'Managing Corporate Changes',
    duration: '8:15',
    views: '1.8k',
    thumbnail: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-1.2.1&auto=format&fit=crop&w=2850&q=80'
  }];
  return <div className="min-h-screen bg-[#0A0826]">
      {/* Hero Section */}
      <div className="relative bg-[#1E1B3F] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="relative z-10">
            <h1 className="text-4xl font-bold text-white mb-4">
              Discover House of Companies
            </h1>
            <p className="text-xl text-purple-200/70 max-w-2xl">
              Explore our features, learn from experts, and connect with other
              international business owners.
            </p>
          </div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10"></div>
      </div>
      {/* Latest Updates */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-2xl font-bold text-white mb-8">Latest Updates</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestUpdates.map((update, index) => <div key={index} className="bg-[#1E1B3F] rounded-xl p-6 border border-purple-900/50">
              <div className="text-purple-400 mb-4">{update.icon}</div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-900/50 text-purple-200 mb-3">
                {update.category}
              </span>
              <h3 className="text-lg font-medium text-white mb-2">
                {update.title}
              </h3>
              <p className="text-purple-200/70 text-sm mb-4">
                {update.description}
              </p>
              <p className="text-sm text-purple-300">{update.date}</p>
            </div>)}
        </div>
      </div>
      {/* Content Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex space-x-4 mb-8">
          <button onClick={() => setActiveTab('all')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'all' ? 'bg-[#EA3A70] text-white' : 'text-purple-200/70 hover:text-white'}`}>
            All Content
          </button>
          <button onClick={() => setActiveTab('blogs')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'blogs' ? 'bg-[#EA3A70] text-white' : 'text-purple-200/70 hover:text-white'}`}>
            Blog Posts
          </button>
          <button onClick={() => setActiveTab('videos')} className={`px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'videos' ? 'bg-[#EA3A70] text-white' : 'text-purple-200/70 hover:text-white'}`}>
            Video Tutorials
          </button>
        </div>
        {/* Blog Posts */}
        {(activeTab === 'all' || activeTab === 'blogs') && <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-8">
              Featured Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogPosts.map((post, index) => <div key={index} className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-purple-900/50">
                  <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className="text-xl font-medium text-white mb-2">
                      {post.title}
                    </h3>
                    <p className="text-purple-200/70 mb-4">
                      {post.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <UserIcon className="h-5 w-5 text-purple-400 mr-2" />
                        <div>
                          <p className="text-sm font-medium text-white">
                            {post.author}
                          </p>
                          <p className="text-xs text-purple-200/70">
                            {post.authorRole}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-purple-200/70">
                        <span className="text-sm">{post.readTime}</span>
                        <div className="flex items-center">
                          <ThumbsUpIcon className="h-4 w-4 mr-1" />
                          <span className="text-sm">{post.likes}</span>
                        </div>
                        <div className="flex items-center">
                          <MessageSquareIcon className="h-4 w-4 mr-1" />
                          <span className="text-sm">{post.comments}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>}
        {/* Video Tutorials */}
        {(activeTab === 'all' || activeTab === 'videos') && <div>
            <h2 className="text-2xl font-bold text-white mb-8">
              Video Tutorials
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {videoTutorials.map((video, index) => <div key={index} className="bg-[#1E1B3F] rounded-xl overflow-hidden border border-purple-900/50">
                  <div className="relative">
                    <img src={video.thumbnail} alt={video.title} className="w-full h-48 object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <PlayCircleIcon className="h-12 w-12 text-white" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-medium text-white mb-2">
                      {video.title}
                    </h3>
                    <div className="flex items-center justify-between text-purple-200/70">
                      <span className="text-sm">{video.duration}</span>
                      <span className="text-sm">{video.views} views</span>
                    </div>
                  </div>
                </div>)}
            </div>
          </div>}
      </div>
    </div>;
}