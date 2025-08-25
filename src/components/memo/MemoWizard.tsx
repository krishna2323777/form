import React, { useState, memo } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, XIcon, CheckIcon, BuildingIcon, GlobeIcon, FileTextIcon, BookOpenIcon, ShieldIcon } from 'lucide-react';
import { MemoSidebar } from './MemoSidebar';
import { MemoContent } from './MemoContent';
import { MemoAssistant } from './MemoAssistant';
import { BusinessProfileStep } from './steps/BusinessProfileStep';
import { JurisdictionStep } from './steps/JurisdictionStep';
import { BusinessStructureStep } from './steps/BusinessStructureStep';
import { TaxConsiderationsStep } from './steps/TaxConsiderationsStep';
import { MemoPreviewStep } from './steps/MemoPreviewStep';
import { memoService } from '../../lib/supabase';
import type { MemoFormData } from '../../types/memo';

interface MemoWizardProps {
  onClose: () => void;
}

type WizardStep =
  | 'business-profile'
  | 'jurisdictions'
  | 'business-structure'
  | 'tax-considerations'
  | 'entry-options'
  | 'memo-preview'
  | 'memo-view';

export function MemoWizard({ onClose }: MemoWizardProps) {
  const [currentStep, setCurrentStep] = useState<WizardStep>('business-profile');
  const [showAssistant, setShowAssistant] = useState(false);
  const [memoId, setMemoId] = useState<string | null>(null);
  const [formData, setFormData] = useState<MemoFormData>({
    businessName: '',
    industry: '',
    companySize: '',
    currentMarkets: [],
    entryGoals: [],
    timeline: '',
    primaryJurisdiction: '',
    secondaryJurisdictions: [],
    taxTreaties: [],
    businessStructure: '',
    companies: [],
    relationships: [],
    taxQueries: [],
    specificConcerns: '',
    transactionTypes: [],
    targetMarkets: [],
    activities: [],
    expectedRevenue: '',
    entryOption: '',
    compliancePriorities: [],
    memoName: ''
  });

  const saveDraft = async (data: Partial<MemoFormData> = {}) => {
    const merged = { ...formData, ...data } as MemoFormData;
    if (!memoId) {
      const created = await memoService.create(merged);
      if (created) setMemoId(created.id);
    } else {
      await memoService.update(memoId, data);
    }
  };

  const handleNextStep = async () => {
    await saveDraft();
    const steps: WizardStep[] = [
      'business-profile',
      'jurisdictions',
      'business-structure',
      'tax-considerations',
      'entry-options',
      'memo-preview',
      'memo-view'
    ];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex < steps.length - 1) {
      setCurrentStep(steps[currentIndex + 1]);
    }
  };

  const handlePrevStep = async () => {
    await saveDraft();
    const steps: WizardStep[] = [
      'business-profile',
      'jurisdictions',
      'business-structure',
      'tax-considerations',
      'entry-options',
      'memo-preview',
      'memo-view'
    ];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const updateFormData = (data: Partial<MemoFormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  if (currentStep === 'memo-view') {
    return (
      <div className="min-h-screen bg-[#0A0826] flex">
        <MemoSidebar />
        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="bg-[#1E1B3F] p-4 flex items-center justify-between">
            <div className="flex items-center">
              <img src="/logo.png" alt="HOUSE of COMPANIES" className="h-6 w-auto mr-4" />
              <button onClick={onClose} className="p-2 text-white hover:bg-[#333333] rounded-full">
                <XIcon className="h-5 w-5" />
              </button>
              <h2 className="ml-4 text-xl font-bold text-white">
                {formData.memoName || 'Your Market Entry Roadmap'}
              </h2>
            </div>
            <div>
              <button
                onClick={() => setShowAssistant(!showAssistant)}
                className="px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90"
              >
                Ask Assistant
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-auto">
            <MemoContent formData={formData} />
          </div>
        </div>
        {showAssistant && <MemoAssistant onClose={() => setShowAssistant(false)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0826] flex justify-center items-center p-4">
      <div className="bg-[#1E1B3F] rounded-xl shadow-xl w-full max-w-4xl overflow-hidden">
        <div className="p-4 border-b border-[#333333] flex items-center justify-between">
          <div className="flex items-center">
            <img src="/logo.png" alt="HOUSE of COMPANIES" className="h-6 w-auto mr-4" />
            <button onClick={onClose} className="p-2 text-white hover:bg-[#333333] rounded-full">
              <XIcon className="h-5 w-5" />
            </button>
            <h2 className="ml-4 text-xl font-bold text-white">Prepare Your Market Entry</h2>
          </div>
          <div className="text-sm text-purple-200">
            {currentStep !== 'business-profile' && (
              <button
                onClick={() => setShowAssistant(!showAssistant)}
                className="text-[#EA3A70] hover:underline"
              >
                Need help?
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-6 pt-6">
          <div className="flex items-center justify-between mb-2">
            {/* Step 1: Business Profile */}
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'business-profile' ? 'bg-[#EA3A70] text-white' : 'bg-[#EA3A70] text-white'
              }`}>
                {currentStep === 'business-profile' ? '1' : <CheckIcon className="h-5 w-5" />}
              </div>
              <div className={`h-1 w-12 ${currentStep === 'business-profile' ? 'bg-gray-600' : 'bg-[#EA3A70]'}`}></div>
            </div>
            {/* Step 2: Jurisdictions */}
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'jurisdictions'
                  ? 'bg-[#EA3A70] text-white'
                  : ['business-profile'].includes(currentStep)
                  ? 'bg-gray-600 text-white'
                  : 'bg-[#EA3A70] text-white'
              }`}>
                {['business-profile'].includes(currentStep) ? '2' : currentStep === 'jurisdictions' ? '2' : <CheckIcon className="h-5 w-5" />}
              </div>
              <div className={`h-1 w-12 ${['business-profile', 'jurisdictions'].includes(currentStep) ? 'bg-gray-600' : 'bg-[#EA3A70]'}`}></div>
            </div>
            {/* Step 3: Business Structure */}
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'business-structure'
                  ? 'bg-[#EA3A70] text-white'
                  : ['business-profile', 'jurisdictions'].includes(currentStep)
                  ? 'bg-gray-600 text-white'
                  : 'bg-[#EA3A70] text-white'
              }`}>
                {['business-profile', 'jurisdictions'].includes(currentStep) ? '3' : currentStep === 'business-structure' ? '3' : <CheckIcon className="h-5 w-5" />}
              </div>
              <div className={`h-1 w-12 ${['business-profile', 'jurisdictions', 'business-structure'].includes(currentStep) ? 'bg-gray-600' : 'bg-[#EA3A70]'}`}></div>
            </div>
            {/* Step 4: Tax Considerations */}
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'tax-considerations'
                  ? 'bg-[#EA3A70] text-white'
                  : ['business-profile', 'jurisdictions', 'business-structure'].includes(currentStep)
                  ? 'bg-gray-600 text-white'
                  : 'bg-[#EA3A70] text-white'
              }`}>
                {['business-profile', 'jurisdictions', 'business-structure'].includes(currentStep) ? '4' : currentStep === 'tax-considerations' ? '4' : <CheckIcon className="h-5 w-5" />}
              </div>
              <div className={`h-1 w-12 ${['business-profile', 'jurisdictions', 'business-structure', 'tax-considerations'].includes(currentStep) ? 'bg-gray-600' : 'bg-[#EA3A70]'}`}></div>
            </div>
            {/* Step 5: Entry Options */}
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'entry-options'
                  ? 'bg-[#EA3A70] text-white'
                  : ['business-profile', 'jurisdictions', 'business-structure', 'tax-considerations'].includes(currentStep)
                  ? 'bg-gray-600 text-white'
                  : 'bg-[#EA3A70] text-white'
              }`}>
                {['business-profile', 'jurisdictions', 'business-structure', 'tax-considerations'].includes(currentStep) ? '5' : currentStep === 'entry-options' ? '5' : <CheckIcon className="h-5 w-5" />}
              </div>
              <div className={`h-1 w-12 ${['business-profile', 'jurisdictions', 'business-structure', 'tax-considerations', 'entry-options'].includes(currentStep) ? 'bg-gray-600' : 'bg-[#EA3A70]'}`}></div>
            </div>
            {/* Step 6: Memo Preview */}
            <div className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentStep === 'memo-preview'
                  ? 'bg-[#EA3A70] text-white'
                  : ['business-profile', 'jurisdictions', 'business-structure', 'tax-considerations', 'entry-options'].includes(currentStep)
                  ? 'bg-gray-600 text-white'
                  : 'bg-[#EA3A70] text-white'
              }`}>
                {['business-profile', 'jurisdictions', 'business-structure', 'tax-considerations', 'entry-options'].includes(currentStep) ? '6' : currentStep === 'memo-preview' ? '6' : <CheckIcon className="h-5 w-5" />}
              </div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-purple-200 mb-6">
            <span>Business Profile</span>
            <span>Jurisdictions</span>
            <span>Structure</span>
            <span>Tax</span>
            <span>Entry Options</span>
            <span>Preview</span>
          </div>
        </div>

        <div className="p-6">
          {currentStep === 'business-profile' && (
            <BusinessProfileStep
              formData={formData}
              updateFormData={(d) => updateFormData(d)}
              onNext={handleNextStep}
            />
          )}
          {currentStep === 'jurisdictions' && (
            <JurisdictionStep
              formData={formData}
              updateFormData={(d) => updateFormData(d)}
              onNext={handleNextStep}
              onBack={handlePrevStep}
            />
          )}
          {currentStep === 'business-structure' && (
            <BusinessStructureStep
              formData={formData}
              updateFormData={(d) => updateFormData(d)}
              onNext={handleNextStep}
              onBack={handlePrevStep}
            />
          )}
          {currentStep === 'tax-considerations' && (
            <TaxConsiderationsStep
              formData={formData}
              updateFormData={(d) => updateFormData(d)}
              onNext={handleNextStep}
              onBack={handlePrevStep}
            />
          )}
          {currentStep === 'entry-options' && (
            <div className="text-white">
              <h3 className="text-xl font-bold mb-4">Entry Requirements & Considerations</h3>
              <p className="text-purple-200 mb-6">
                Select your preferred market entry options and requirements
              </p>
              <div className="bg-[#0A0826] rounded-lg p-6 mb-6 border border-[#333333]">
                <p className="text-purple-200 text-center">
                  Entry options form fields would appear here
                </p>
              </div>
            </div>
          )}
          {currentStep === 'memo-preview' && (
            <MemoPreviewStep
              formData={formData}
              updateFormData={(d) => updateFormData(d)}
              onNext={async () => {
                await saveDraft(formData);
                setCurrentStep('memo-view');
              }}
              onBack={handlePrevStep}
            />
          )}
        </div>

        {currentStep !== 'memo-preview' || true ? (
          <div className="p-6 border-t border-[#333333] flex justify-between">
            {currentStep !== 'business-profile' ? (
              <button onClick={handlePrevStep} className="px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#444444] flex items-center">
                <ArrowLeftIcon className="h-4 w-4 mr-2" />
                Back
              </button>
            ) : (
              <button onClick={onClose} className="px-4 py-2 bg-[#333333] text-white rounded-lg hover:bg-[#444444]">
                Cancel
              </button>
            )}
            <button
              onClick={currentStep === 'memo-preview' ? async () => { await saveDraft(formData); setCurrentStep('memo-view'); } : handleNextStep}
              className="px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 flex items-center"
            >
              {currentStep === 'memo-preview' ? 'View Full Memo' : 'Continue'}
              {currentStep !== 'memo-preview' && <ArrowRightIcon className="h-4 w-4 ml-2" />}
            </button>
          </div>
        ) : null}
      </div>
      {showAssistant && <MemoAssistant onClose={() => setShowAssistant(false)} />}
    </div>
  );
}