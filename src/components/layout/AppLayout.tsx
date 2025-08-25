import React from 'react';
import { SideNav } from './SideNav';
import { TopNav } from './TopNav';
export function AppLayout({
  children
}) {
  return <div className="flex h-screen bg-[#0A0826]">
      <SideNav />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>;
}