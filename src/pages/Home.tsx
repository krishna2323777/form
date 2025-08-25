import React, { useState } from 'react';
import { QuickStats } from '../components/QuickStats';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { WelcomeMessage } from '../components/WelcomeMessage';
import { BuildingIcon, ArrowRightIcon, CalendarIcon, GlobeIcon, ShieldIcon, BarChart3Icon, BrainCircuitIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PlusIcon, XIcon } from 'lucide-react';
interface CustomLink {
  id: string;
  title: string;
  url: string;
  icon: React.ReactNode;
}
export function Home() {
  const [customLinks, setCustomLinks] = useState<CustomLink[]>([]);
  const [showAddLinkModal, setShowAddLinkModal] = useState(false);
  const AddLinkModal = ({
    onClose,
    onAdd
  }: {
    onClose: () => void;
    onAdd: (link: CustomLink) => void;
  }) => {
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      onAdd({
        id: Date.now().toString(),
        title,
        url,
        icon: <BuildingIcon className="h-5 w-5 text-[#2B9BF5]" />
      });
      onClose();
    };
    return <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-[#0A0826] rounded-lg p-6 w-full max-w-md border border-[#333333]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-medium text-white">Add Quick Link</h3>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <XIcon className="h-5 w-5" />
            </button>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-200 mb-1">
                Title
              </label>
              <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="w-full bg-[#1E1B3F] border border-[#333333] rounded-lg px-3 py-2 text-white" required />
            </div>
            <div>
              <label htmlFor="url" className="block text-sm font-medium text-gray-200 mb-1">
                URL
              </label>
              <input type="text" id="url" value={url} onChange={e => setUrl(e.target.value)} className="w-full bg-[#1E1B3F] border border-[#333333] rounded-lg px-3 py-2 text-white" required />
            </div>
            <button type="submit" className="w-full bg-[#EA3A70] text-white rounded-lg py-2 hover:bg-[#EA3A70]/80 transition-colors">
              Add Link
            </button>
          </form>
        </div>
      </div>;
  };
  return <div className="relative min-h-screen w-full bg-[#0A0826]">
      <AnimatedBackground />
      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="flex flex-col space-y-6">
          <WelcomeMessage userName="Sarah" lastLogin={new Date(2024, 1, 15, 14, 30)} />
          <div className="bg-[#0A0826] rounded-lg p-6 border border-[#333333]">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <div className="bg-[#EA3A70]/20 p-3 rounded-xl">
                  <BrainCircuitIcon className="h-8 w-8 text-[#EA3A70]" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">Meet 'Emma'</h2>
                  <p className="text-base text-white/80">
                    Your AI-powered entity management agent
                  </p>
                </div>
              </div>
              <button className="w-full md:w-auto flex items-center justify-center px-6 py-3 bg-[#EA3A70] hover:bg-[#EA3A70]/90 text-white rounded-xl transition-colors">
                <span className="text-base font-medium">Start Chat</span>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <QuickStats />
              <div className="bg-[#0A0826] rounded-lg p-5 border border-[#333333]">
                <h2 className="text-xl font-medium text-white mb-4">
                  Important Updates
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-[#333333] p-2 rounded-md">
                      <CalendarIcon className="h-6 w-6 text-[#E5D81D]" />
                    </div>
                    <div className="ml-3">
                      <p className="text-base font-medium text-white">
                        Q2 financial report due
                      </p>
                      <Link to="/plans" className="text-sm text-[#EA3A70]/80">
                        Upgrade your plan
                      </Link>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-[#333333] p-2 rounded-md">
                      <BarChart3Icon className="h-6 w-6 text-[#2B9BF5]" />
                    </div>
                    <div className="ml-3">
                      <p className="text-base font-medium text-white">
                        Annual tax filing deadline
                      </p>
                      <Link to="/plans" className="text-sm text-[#EA3A70]/80">
                        Upgrade your plan
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-[#0A0826] rounded-lg p-5 border border-[#333333]">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-medium text-white">
                    Quick Links
                  </h2>
                  <button onClick={() => setShowAddLinkModal(true)} className="p-2 bg-[#333333] rounded-md hover:bg-[#EA3A70]/30 transition-colors">
                    <PlusIcon className="h-5 w-5 text-[#EA3A70]" />
                  </button>
                </div>
                <div className="space-y-3">
                  <Link to="/taxes" className="flex items-center justify-between p-4 bg-[#0A0826]/50 rounded-lg hover:bg-[#EA3A70]/20 transition-colors group">
                    <div className="flex items-center">
                      <div className="bg-[#333333] p-2 rounded-md group-hover:bg-[#EA3A70]/30">
                        <GlobeIcon className="h-5 w-5 text-[#E5D81D]" />
                      </div>
                      <span className="ml-3 text-base font-medium text-white">
                        Tax Filing
                      </span>
                    </div>
                    <ArrowRightIcon className="h-5 w-5 text-[#EA3A70]" />
                  </Link>
                  <Link to="/financial" className="flex items-center justify-between p-4 bg-[#0A0826]/50 rounded-lg hover:bg-[#EA3A70]/20 transition-colors group">
                    <div className="flex items-center">
                      <div className="bg-[#333333] p-2 rounded-md group-hover:bg-[#EA3A70]/30">
                        <BarChart3Icon className="h-5 w-5 text-[#2B9BF5]" />
                      </div>
                      <span className="ml-3 text-base font-medium text-white">
                        Financial Reports
                      </span>
                    </div>
                    <ArrowRightIcon className="h-5 w-5 text-[#EA3A70]" />
                  </Link>
                  {customLinks.map(link => <Link key={link.id} to={link.url} className="flex items-center justify-between p-4 bg-[#0A0826]/50 rounded-lg hover:bg-[#EA3A70]/20 transition-colors group">
                      <div className="flex items-center">
                        <div className="bg-[#333333] p-2 rounded-md group-hover:bg-[#EA3A70]/30">
                          {link.icon}
                        </div>
                        <span className="ml-3 text-base font-medium text-white">
                          {link.title}
                        </span>
                      </div>
                      <ArrowRightIcon className="h-5 w-5 text-[#EA3A70]" />
                    </Link>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {showAddLinkModal && <AddLinkModal onClose={() => setShowAddLinkModal(false)} onAdd={link => {
      setCustomLinks([...customLinks, link]);
    }} />}
    </div>;
}