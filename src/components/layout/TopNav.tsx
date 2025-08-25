import React from 'react';
import { Bell, User } from 'lucide-react';
import { SearchBar } from '../common/SearchBar';
import { HeaderSearchBar } from '../common/HeaderSearchBar';

export function TopNav() {
  return <>
      <div className="bg-[#4A2D80] text-white">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-center gap-4">
            <p className="text-sm font-medium">FREE Trial ends in 10 days</p>
            <button className="px-4 py-1 bg-[#EA3A70] text-white text-sm font-medium rounded-full hover:bg-[#EA3A70]/90 transition-colors">
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
      <div className="bg-[#0A0826] border-b border-[#4A2D80]/20">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="w-64 flex items-center">
            <img src="/logo.png" alt="HOUSE of COMPANIES" className="h-6 w-auto" />
          </div>
          <div className="flex-1 flex justify-center max-w-3xl">
            <div className="w-full max-w-xl">
              <HeaderSearchBar />
            </div>
          </div>
          <div className="flex items-center space-x-4 w-64 justify-end">
            <button className="text-gray-400 hover:text-white transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <div className="h-8 w-8 rounded-full bg-[#EA3A70] flex items-center justify-center">
              <User className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
      </div>
    </>;
}