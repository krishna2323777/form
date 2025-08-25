import React, { useState } from 'react';
import { MailIcon, ScanIcon, PhoneIcon, MicIcon, ArrowRightIcon, LanguagesIcon, ForwardIcon, EyeIcon, FileTextIcon, CheckCircleIcon, ClockIcon, PackageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function Mailbox() {
  const [selectedTab, setSelectedTab] = useState('inbox');
  const incomingMail = [{
    id: 1,
    sender: 'Dutch Tax Authority',
    subject: 'Annual Tax Assessment 2023',
    receivedDate: '2023-10-15',
    type: 'Official',
    priority: 'high',
    status: 'new',
    preview: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80',
    scanned: false
  }, {
    id: 2,
    sender: 'Chamber of Commerce',
    subject: 'Company Registration Update',
    receivedDate: '2023-10-14',
    type: 'Official',
    priority: 'medium',
    status: 'scanned',
    preview: 'https://images.unsplash.com/photo-1617050318658-a9a3175e34cb?auto=format&fit=crop&w=300&q=80',
    scanned: true,
    translated: false
  }, {
    id: 3,
    sender: 'ABN AMRO Bank',
    subject: 'Important: Account Statement',
    receivedDate: '2023-10-13',
    type: 'Financial',
    priority: 'medium',
    status: 'forwarded',
    preview: 'https://images.unsplash.com/photo-1565372195458-9de0b320ef04?auto=format&fit=crop&w=300&q=80',
    scanned: true,
    translated: true
  }];
  const services = [{
    id: 1,
    name: 'Mail Forwarding',
    description: 'Forward your physical mail to any address worldwide',
    icon: <MailIcon className="h-6 w-6 text-blue-600" />,
    status: 'Active',
    action: 'Request Forwarding'
  }, {
    id: 2,
    name: 'Mail Scanning',
    description: 'Get your mail scanned and sent to your email',
    icon: <ScanIcon className="h-6 w-6 text-green-600" />,
    status: 'Available',
    action: 'Request Scanning'
  }, {
    id: 3,
    name: 'Local Phone Number',
    description: 'Get a local phone number with call forwarding',
    icon: <PhoneIcon className="h-6 w-6 text-purple-600" />,
    status: 'Not Active',
    action: 'Add Phone Number'
  }, {
    id: 4,
    name: 'AI Voice Agent',
    description: 'AI-powered virtual receptionist for your calls',
    icon: <MicIcon className="h-6 w-6 text-orange-600" />,
    status: 'Not Active',
    action: 'Activate AI Agent'
  }];
  const getStatusBadge = status => {
    switch (status) {
      case 'new':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            New
          </span>;
      case 'scanned':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            Scanned
          </span>;
      case 'forwarded':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            Forwarded
          </span>;
      default:
        return null;
    }
  };
  const navigate = useNavigate();
  return <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button onClick={() => setSelectedTab('inbox')} className={`py-4 px-1 border-b-2 font-medium text-sm ${selectedTab === 'inbox' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Incoming Mail
            </button>
            <button onClick={() => setSelectedTab('services')} className={`py-4 px-1 border-b-2 font-medium text-sm ${selectedTab === 'services' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
              Mailbox Services
            </button>
          </nav>
        </div>
        <div className="flex space-x-3">
          <button onClick={() => navigate('/shipments')} className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
            <PackageIcon className="h-4 w-4 mr-2" />
            Prepare Shipment
          </button>
        </div>
      </div>
      {selectedTab === 'inbox' && <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-900">Recent Mail</h3>
            <div className="flex space-x-3">
              <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Forward All
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
                Scan All
              </button>
            </div>
          </div>
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900">
                    Mail Details
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Received
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Status
                  </th>
                  <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {incomingMail.map(mail => <tr key={mail.id} className="hover:bg-gray-50">
                    <td className="py-4 pl-4 pr-3">
                      <div className="flex items-center">
                        <div className="h-16 w-16 flex-shrink-0 rounded-md overflow-hidden">
                          <img src={mail.preview} alt="" className="h-full w-full object-cover" />
                        </div>
                        <div className="ml-4">
                          <div className="font-medium text-gray-900">
                            {mail.sender}
                          </div>
                          <div className="text-gray-500">{mail.subject}</div>
                          {mail.type === 'Official' && <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800 mt-1">
                              Official Document
                            </span>}
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {new Date(mail.receivedDate).toLocaleDateString()}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      {getStatusBadge(mail.status)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                      <div className="flex space-x-3">
                        {!mail.scanned && <button className="flex items-center text-blue-600 hover:text-blue-900">
                            <ScanIcon className="h-4 w-4 mr-1" />
                            Scan
                          </button>}
                        {mail.scanned && !mail.translated && <button className="flex items-center text-purple-600 hover:text-purple-900">
                            <LanguagesIcon className="h-4 w-4 mr-1" />
                            Translate
                          </button>}
                        <button className="flex items-center text-green-600 hover:text-green-900">
                          <ForwardIcon className="h-4 w-4 mr-1" />
                          Forward
                        </button>
                        {mail.scanned && <button className="flex items-center text-gray-600 hover:text-gray-900">
                            <EyeIcon className="h-4 w-4 mr-1" />
                            View
                          </button>}
                      </div>
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>
        </div>}
      {selectedTab === 'services' && <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map(service => <div key={service.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-center">
                  <div className="bg-gray-50 rounded-lg p-3">
                    {service.icon}
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-medium text-gray-900">
                      {service.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                  ${service.status === 'Active' ? 'bg-green-100 text-green-800' : service.status === 'Available' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {service.status}
                </span>
                <button className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-500">
                  {service.action}
                  <ArrowRightIcon className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>)}
        </div>}
    </div>;
}