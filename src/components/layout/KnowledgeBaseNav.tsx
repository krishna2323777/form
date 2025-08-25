import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquareIcon, LifeBuoyIcon } from 'lucide-react';
export function KnowledgeBaseNav() {
  const knowledgeBase = [{
    name: 'Library',
    href: '/chat',
    icon: MessageSquareIcon
  }, {
    name: 'AI Assistant',
    href: '/support',
    icon: LifeBuoyIcon
  }];
  return <>
      <div className="px-3 mb-2">
        <span className="text-sm font-medium text-white uppercase">
          KNOWLEDGE BASE
        </span>
      </div>
      <nav className="space-y-1">
        {knowledgeBase.map(item => {
        const Icon = item.icon;
        return <Link key={item.name} to={item.href} className="flex items-center px-3 py-2 rounded-xl text-base font-medium transition-colors text-white hover:bg-[#1E1B3F]/50">
              <Icon className="h-5 w-5 mr-3" />
              {item.name}
            </Link>;
      })}
      </nav>
    </>;
}