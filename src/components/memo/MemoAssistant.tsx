import React, { useState, memo } from 'react';
import { XIcon, ArrowRightIcon, BrainCircuitIcon, UserIcon } from 'lucide-react';
interface MemoAssistantProps {
  onClose: () => void;
}
export function MemoAssistant({
  onClose
}: MemoAssistantProps) {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([{
    role: 'assistant',
    content: "Hello! I'm your Market Entry Assistant. How can I help you with your expansion plans today?"
  }]);
  const handleSendMessage = () => {
    if (!message.trim()) return;
    // Add user message to chat
    setChatHistory([...chatHistory, {
      role: 'user',
      content: message
    }]);
    // Clear input
    setMessage('');
    // Simulate AI response
    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        role: 'assistant',
        content: getResponseForMessage(message)
      }]);
    }, 1000);
  };
  const getResponseForMessage = (msg: string) => {
    const msgLower = msg.toLowerCase();
    if (msgLower.includes('dutch bv') || msgLower.includes('private limited')) {
      return 'A Dutch BV (Besloten Vennootschap) is a private limited company that offers liability protection for shareholders. It requires a minimum of €0.01 capital, registration with the Chamber of Commerce (KVK), and a notarial deed of incorporation. The BV structure is ideal for businesses planning substantial operations in the Netherlands and provides tax benefits including access to the extensive Dutch tax treaty network.';
    }
    if (msgLower.includes('timeline') || msgLower.includes('how long')) {
      return 'Based on your situation, establishing a Dutch BV typically takes 3-4 weeks from start to finish. This includes approximately 1 week for preparation, 1-2 weeks for the registration process, and 1 week for operational setup. If you need to expedite this process, we offer rush services that can complete the process in as little as 2 weeks for an additional fee.';
    }
    if (msgLower.includes('cost') || msgLower.includes('price') || msgLower.includes('fee')) {
      return 'The standard cost for establishing a Dutch BV is €3,999, which includes company registration, notary fees, and basic legal support. Additional services like bank account opening assistance (€299), VAT registration (€75), and employer registration (€75) are available. Our comprehensive eBranch membership at €1,495/year includes these services plus ongoing compliance support, potentially saving you money if you need multiple services.';
    }
    if (msgLower.includes('tax') || msgLower.includes('taxes')) {
      return 'The Netherlands offers a competitive tax environment with a corporate income tax rate of 15% on the first €395,000 of profit and 25.8% on excess. The country has an extensive tax treaty network to prevent double taxation and offers incentives like the Innovation Box (9% tax rate for qualifying intellectual property income). For specific tax planning for your business, I recommend upgrading to our premium memo or scheduling a consultation with our tax experts.';
    }
    return "Thank you for your question. Based on your market entry plans, I'd recommend considering the Dutch BV structure as it provides the optimal balance of liability protection, operational flexibility, and tax efficiency. Would you like more specific information about registration requirements, costs, or timeline?";
  };
  return <div className="fixed bottom-6 right-6 z-50 w-96 bg-[#1E1B3F]/90 backdrop-blur-md rounded-2xl shadow-2xl border border-[#4A2D80]/50 overflow-hidden animate-fadeInUp">
      <div className="flex items-center justify-between p-4 border-b border-[#333333]">
        <div className="flex items-center">
          <BrainCircuitIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
          <h3 className="font-bold text-white">Market Entry Assistant</h3>
        </div>
        <button onClick={onClose} className="text-purple-300 hover:text-white transition-colors">
          <XIcon className="h-5 w-5" />
        </button>
      </div>
      <div className="h-80 p-4 overflow-y-auto scrollbar-thin scrollbar-thumb-indigo-700 scrollbar-track-indigo-900">
        {chatHistory.map((msg, index) => <div key={index} className={`mb-3 max-w-[85%] ${msg.role === 'assistant' ? '' : 'ml-auto'}`}>
            <div className={`rounded-2xl p-3 ${msg.role === 'assistant' ? 'bg-[#4A2D80]/60 text-white' : 'bg-[#EA3A70]/40 text-white ml-auto'}`}>
              <p className="text-sm">{msg.content}</p>
            </div>
          </div>)}
      </div>
      <div className="p-4 border-t border-[#333333]">
        <div className="flex items-center">
          <input type="text" value={message} onChange={e => setMessage(e.target.value)} placeholder="Ask about market entry options..." className="flex-1 bg-[#0A0826] border border-[#4A2D80]/50 rounded-full px-4 py-2 text-white placeholder-purple-300 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" onKeyPress={e => {
          if (e.key === 'Enter') handleSendMessage();
        }} />
          <button onClick={handleSendMessage} className="ml-2 p-2 bg-[#EA3A70] text-white rounded-full hover:bg-[#EA3A70]/90 transition-colors">
            <ArrowRightIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>;
}