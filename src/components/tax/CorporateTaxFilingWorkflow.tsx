import React, { useState } from 'react';
import { FileTextIcon, ArrowRightIcon, CheckCircleIcon, AlertCircleIcon, ClipboardIcon, CalendarIcon, EuroIcon, UploadIcon, LockIcon, BuildingIcon, ClockIcon, XIcon } from 'lucide-react';
interface Step {
  id: number;
  title: string;
  description: string;
  image: string;
  helpText?: string;
}
export function CorporateTaxFilingDemo({
  onClose
}: {
  onClose: () => void;
}) {
  const [currentStep, setCurrentStep] = useState(0);
  const [showHelp, setShowHelp] = useState(false);
  const steps: Step[] = [{
    id: 1,
    title: 'Login to Tax Portal',
    description: 'Go to My online Tax Portal. Login with your eHerkenning account',
    image: "/Introduction_tax_payer.jpg",
    helpText: 'You can access the Dutch Tax Authority portal at belastingdienst.nl. You will need your eHerkenning credentials to proceed.'
  }, {
    id: 2,
    title: 'Select Tax Return',
    description: 'Find an overview of all outstanding tax returns and select the Corporate Income Tax return',
    image: "/select_tax_return.jpg",
    helpText: 'In this example, the Corporate Income Tax 2019 is open. Click on the return to start the filing process.'
  }, {
    id: 3,
    title: 'Introduction Section',
    description: 'Read the introduction information and click on "Next One" to proceed',
    image: "/step_5.jpg",
    helpText: 'This page provides important information about changes to corporate tax law and how to save your progress.'
  }, {
    id: 4,
    title: 'Taxpayer Information',
    description: 'Complete your company details and answer the required questions',
    image: "/step_6.jpg",
    helpText: 'For dormant companies, most questions can be answered with "No". Be accurate with your company name and tax number.'
  }, {
    id: 5,
    title: 'Additional Questions',
    description: "Continue answering questions about your company's tax situation",
    image: "/step_7.jpg",
    helpText: 'These questions determine which sections of the form you need to complete. For dormant companies, most can be answered with "No".'
  }];
  return <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full m-4">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Corporate Tax Return Form Demo
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-900">
                Progress
              </span>
              <span className="text-sm font-medium text-gray-900">
                Step {currentStep + 1} of {steps.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{
              width: `${(currentStep + 1) / steps.length * 100}%`
            }}></div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-gray-900">
                {steps[currentStep].title}
              </h3>
              <button onClick={() => setShowHelp(!showHelp)} className="text-blue-600 hover:text-blue-800">
                <AlertCircleIcon className="h-5 w-5" />
              </button>
            </div>
            <p className="text-gray-600">{steps[currentStep].description}</p>
            {showHelp && <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-700">
                  {steps[currentStep].helpText}
                </p>
              </div>}
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <img src={steps[currentStep].image} alt={`Corporate tax return step ${currentStep + 1}`} className="w-full" />
            </div>
          </div>
          <div className="flex justify-between mt-8">
            <button onClick={() => setCurrentStep(Math.max(0, currentStep - 1))} disabled={currentStep === 0} className={`px-4 py-2 text-sm font-medium rounded-md ${currentStep === 0 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
              Previous
            </button>
            <button onClick={() => currentStep === steps.length - 1 ? onClose() : setCurrentStep(Math.min(steps.length - 1, currentStep + 1))} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
              {currentStep === steps.length - 1 ? 'Complete Demo' : 'Next Step'}
            </button>
          </div>
        </div>
      </div>
    </div>;
}
export function CorporateTaxFilingWorkflow({
  onClose
}: {
  onClose: () => void;
}) {
  const [step, setStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [showDemo, setShowDemo] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setSelectedFile(event.target.files[0]);
    }
  };
  const steps = [{
    id: 1,
    title: 'Verify Financial Statements',
    description: 'Ensure your financial statements are accurate and complete',
    icon: <CheckCircleIcon className="h-6 w-6" />
  }, {
    id: 2,
    title: 'Prepare Supporting Documents',
    description: 'Gather all required financial records and documentation',
    icon: <FileTextIcon className="h-6 w-6" />,
    action: () => {
      const fileInput = document.getElementById('corporate-document-upload');
      if (fileInput) {
        fileInput.click();
      }
    },
    actionText: 'Upload Documents',
    highlight: true
  }, {
    id: 3,
    title: 'eHerkenning Setup',
    description: 'Ensure your eHerkenning digital identity is ready',
    icon: <LockIcon className="h-6 w-6" />
  }, {
    id: 4,
    title: 'Access Tax Authority Portal',
    description: 'Login to belastingdienst.nl with your credentials',
    icon: <BuildingIcon className="h-6 w-6" />
  }, {
    id: 5,
    title: 'Complete CIT Form',
    description: 'Fill in the official Corporate Income Tax return form',
    icon: <FileTextIcon className="h-6 w-6" />,
    action: () => setShowDemo(true),
    actionText: 'View Form Demo',
    highlight: true
  }, {
    id: 6,
    title: 'Internal Review',
    description: 'Final check of all entered information',
    icon: <CheckCircleIcon className="h-6 w-6" />,
    action: () => handleNext()
  }, {
    id: 7,
    title: 'Submit Return',
    description: 'Official submission to tax authorities',
    icon: <ArrowRightIcon className="h-6 w-6" />
  }, {
    id: 8,
    title: 'Payment Processing',
    description: 'Handle tax payment or record tax refund',
    icon: <EuroIcon className="h-6 w-6" />
  }, {
    id: 9,
    title: 'Confirmation & Record Keeping',
    description: 'Save confirmation and store all documents',
    icon: <FileTextIcon className="h-6 w-6" />
  }];
  const handleNext = () => {
    if (step < steps.length) {
      setStep(step + 1);
    } else {
      setIsComplete(true);
    }
  };
  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };
  return <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full m-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Corporate Income Tax Filing Process
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
            <XIcon className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-900">
                Progress
              </span>
              <span className="text-sm font-medium text-gray-900">
                {Math.round(step / steps.length * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-blue-600 h-2 rounded-full transition-all duration-300" style={{
              width: `${step / steps.length * 100}%`
            }}></div>
            </div>
          </div>
          <div className="space-y-4 mb-6">
            {steps.map(s => <div key={s.id} className={`flex items-center p-4 rounded-lg ${s.id === step ? 'bg-blue-50 border border-blue-200' : s.id < step ? 'bg-gray-50 opacity-50' : 'bg-white border border-gray-200'}`}>
                <div className={`flex-shrink-0 ${s.id === step ? 'text-blue-600' : 'text-gray-400'}`}>
                  {s.icon}
                </div>
                <div className="ml-4 flex-1">
                  <p className={`text-sm font-medium ${s.id === step ? 'text-blue-900' : 'text-gray-900'}`}>
                    {s.title}
                  </p>
                  <p className={`text-sm ${s.id === step ? 'text-blue-600' : 'text-gray-500'}`}>
                    {s.description}
                  </p>
                  {s.id === 2 && selectedFile && <p className="text-xs text-green-600 mt-1">
                      Uploaded: {selectedFile.name}
                    </p>}
                </div>
                {s.id === step && s.action && <button onClick={s.action} className={`ml-4 px-3 py-1 flex items-center ${s.highlight ? 'bg-blue-600 text-white hover:bg-blue-700' : 'border border-blue-600 text-blue-600 hover:bg-blue-50'} rounded-md text-sm font-medium transition-colors duration-150`}>
                    {s.id === 2 && <UploadIcon className="h-4 w-4 mr-1" />}
                    {s.actionText}
                  </button>}
                {s.id < step && <CheckCircleIcon className="h-5 w-5 text-green-500 ml-auto" />}
              </div>)}
          </div>
          <input id="corporate-document-upload" type="file" className="hidden" onChange={handleFileUpload} accept=".pdf,.jpg,.png,.xlsx,.doc,.docx" />
          <div className="flex justify-between">
            <button onClick={handlePrevious} disabled={step === 1} className={`px-4 py-2 text-sm font-medium rounded-md ${step === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'}`}>
              Previous
            </button>
            <button onClick={handleNext} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
              {step === steps.length ? 'Complete Filing' : 'Next Step'}
            </button>
          </div>
        </div>
      </div>
      {showDemo && <CorporateTaxFilingDemo onClose={() => setShowDemo(false)} />}
    </div>;
}