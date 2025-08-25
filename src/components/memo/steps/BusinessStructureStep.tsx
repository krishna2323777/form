import React, { useState } from 'react';
import { BuildingIcon, PlusIcon, XIcon, ArrowRightIcon, LinkIcon } from 'lucide-react';
interface BusinessStructureStepProps {
  formData: {
    businessStructure: string;
    companies: any[];
    relationships: any[];
  };
  updateFormData: (data: Partial<typeof formData>) => void;
  onNext: () => void;
  onBack: () => void;
}
export function BusinessStructureStep({
  formData,
  updateFormData,
  onNext,
  onBack
}: BusinessStructureStepProps) {
  const [newCompany, setNewCompany] = useState({
    id: '',
    name: '',
    country: '',
    type: ''
  });
  const [newRelationship, setNewRelationship] = useState({
    sourceId: '',
    targetId: '',
    type: '',
    percentage: ''
  });
  const companyTypes = ['Holding', 'Operating', 'Service', 'IP', 'Financing'];
  const relationshipTypes = ['Ownership', 'Service Agreement', 'Licensing', 'Financing'];
  const structureTemplates = [{
    id: 'simple',
    name: 'Simple Structure',
    description: 'Direct operation in target market'
  }, {
    id: 'holding',
    name: 'Holding Structure',
    description: 'Parent company with operating subsidiary'
  }, {
    id: 'ip-holding',
    name: 'IP Holding Structure',
    description: 'Separate entity for intellectual property'
  }, {
    id: 'regional-hub',
    name: 'Regional Hub Structure',
    description: 'Central European entity with multiple branches'
  }];
  const handleAddCompany = () => {
    if (newCompany.name && newCompany.country) {
      const companyId = `company-${Date.now()}`;
      updateFormData({
        companies: [...formData.companies, {
          ...newCompany,
          id: companyId
        }]
      });
      setNewCompany({
        id: '',
        name: '',
        country: '',
        type: ''
      });
    }
  };
  const handleRemoveCompany = (id: string) => {
    updateFormData({
      companies: formData.companies.filter(c => c.id !== id),
      relationships: formData.relationships.filter(r => r.sourceId !== id && r.targetId !== id)
    });
  };
  const handleAddRelationship = () => {
    if (newRelationship.sourceId && newRelationship.targetId && newRelationship.type) {
      const relationshipId = `rel-${Date.now()}`;
      updateFormData({
        relationships: [...formData.relationships, {
          ...newRelationship,
          id: relationshipId
        }]
      });
      setNewRelationship({
        sourceId: '',
        targetId: '',
        type: '',
        percentage: ''
      });
    }
  };
  const handleRemoveRelationship = (id: string) => {
    updateFormData({
      relationships: formData.relationships.filter(r => r.id !== id)
    });
  };
  const handleSelectTemplate = (templateId: string) => {
    // This would normally create a predefined structure based on the template
    updateFormData({
      businessStructure: templateId
    });
    // For demonstration, we'll add some example companies and relationships
    if (templateId === 'holding') {
      const parentId = `company-${Date.now()}`;
      const childId = `company-${Date.now() + 1}`;
      updateFormData({
        companies: [{
          id: parentId,
          name: 'Parent Holding',
          country: formData.companies[0]?.country || 'United States',
          type: 'Holding'
        }, {
          id: childId,
          name: 'Operating Subsidiary',
          country: formData.primaryJurisdiction || 'Netherlands',
          type: 'Operating'
        }],
        relationships: [{
          id: `rel-${Date.now()}`,
          sourceId: parentId,
          targetId: childId,
          type: 'Ownership',
          percentage: '100'
        }]
      });
    }
  };
  return <div className="text-white">
      <h3 className="text-xl font-bold mb-4">Corporate Structure</h3>
      <p className="text-purple-200 mb-6">
        Define your corporate structure to analyze tax implications and market
        entry requirements
      </p>
      {/* Structure Templates */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-purple-100 mb-2">
          Select a Structure Template (Optional)
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {structureTemplates.map(template => <button key={template.id} type="button" onClick={() => handleSelectTemplate(template.id)} className={`flex items-center justify-between p-4 rounded-lg border ${formData.businessStructure === template.id ? 'border-[#EA3A70] bg-[#EA3A70]/10' : 'border-[#333333] hover:border-[#EA3A70]/50 bg-[#0A0826]'}`}>
              <div className="text-left">
                <div className="font-medium">{template.name}</div>
                <div className="text-sm text-purple-200">
                  {template.description}
                </div>
              </div>
              <BuildingIcon className={`h-5 w-5 ${formData.businessStructure === template.id ? 'text-[#EA3A70]' : 'text-purple-200'}`} />
            </button>)}
        </div>
      </div>
      {/* Add Company Form */}
      <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mb-6">
        <h4 className="text-md font-medium text-white mb-3">
          Add Company Entity
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div>
            <label className="block text-sm font-medium text-purple-100 mb-1">
              Company Name
            </label>
            <input type="text" value={newCompany.name} onChange={e => setNewCompany({
            ...newCompany,
            name: e.target.value
          })} className="w-full bg-[#1E1B3F] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" placeholder="e.g., Tech Solutions B.V." />
          </div>
          <div>
            <label className="block text-sm font-medium text-purple-100 mb-1">
              Country
            </label>
            <input type="text" value={newCompany.country} onChange={e => setNewCompany({
            ...newCompany,
            country: e.target.value
          })} className="w-full bg-[#1E1B3F] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" placeholder="e.g., Netherlands" />
          </div>
          <div>
            <label className="block text-sm font-medium text-purple-100 mb-1">
              Company Type
            </label>
            <select value={newCompany.type} onChange={e => setNewCompany({
            ...newCompany,
            type: e.target.value
          })} className="w-full bg-[#1E1B3F] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
              <option value="">Select type...</option>
              {companyTypes.map(type => <option key={type} value={type}>
                  {type}
                </option>)}
            </select>
          </div>
          <div className="flex items-end">
            <button onClick={handleAddCompany} className="w-full px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 flex items-center justify-center">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Company
            </button>
          </div>
        </div>
      </div>
      {/* Companies List */}
      {formData.companies.length > 0 && <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mb-6">
          <h4 className="text-md font-medium text-white mb-3">
            Company Entities
          </h4>
          <div className="space-y-2">
            {formData.companies.map(company => <div key={company.id} className="flex items-center justify-between p-3 bg-[#1E1B3F] rounded-lg">
                <div className="flex items-center">
                  <BuildingIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                  <div>
                    <div className="font-medium">{company.name}</div>
                    <div className="text-sm text-purple-200">
                      {company.country} • {company.type || 'Unspecified'}
                    </div>
                  </div>
                </div>
                <button onClick={() => handleRemoveCompany(company.id)} className="p-1 text-purple-200 hover:text-[#EA3A70]">
                  <XIcon className="h-4 w-4" />
                </button>
              </div>)}
          </div>
        </div>}
      {/* Add Relationship Form */}
      {formData.companies.length >= 2 && <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mb-6">
          <h4 className="text-md font-medium text-white mb-3">
            Add Relationship
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-sm font-medium text-purple-100 mb-1">
                From Company
              </label>
              <select value={newRelationship.sourceId} onChange={e => setNewRelationship({
            ...newRelationship,
            sourceId: e.target.value
          })} className="w-full bg-[#1E1B3F] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
                <option value="">Select source company...</option>
                {formData.companies.map(company => <option key={company.id} value={company.id}>
                    {company.name}
                  </option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-purple-100 mb-1">
                To Company
              </label>
              <select value={newRelationship.targetId} onChange={e => setNewRelationship({
            ...newRelationship,
            targetId: e.target.value
          })} className="w-full bg-[#1E1B3F] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
                <option value="">Select target company...</option>
                {formData.companies.filter(c => c.id !== newRelationship.sourceId).map(company => <option key={company.id} value={company.id}>
                      {company.name}
                    </option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-purple-100 mb-1">
                Relationship Type
              </label>
              <select value={newRelationship.type} onChange={e => setNewRelationship({
            ...newRelationship,
            type: e.target.value
          })} className="w-full bg-[#1E1B3F] border border-[#333333] text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]">
                <option value="">Select type...</option>
                {relationshipTypes.map(type => <option key={type} value={type}>
                    {type}
                  </option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-purple-100 mb-1">
                Percentage (if applicable)
              </label>
              <div className="flex">
                <input type="text" value={newRelationship.percentage} onChange={e => setNewRelationship({
              ...newRelationship,
              percentage: e.target.value
            })} className="flex-1 bg-[#1E1B3F] border border-[#333333] text-white rounded-l-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA3A70]" placeholder="e.g., 100" />
                <div className="bg-[#333333] text-purple-200 px-3 py-2 rounded-r-lg flex items-center">
                  %
                </div>
              </div>
            </div>
          </div>
          <button onClick={handleAddRelationship} className="w-full px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 flex items-center justify-center">
            <LinkIcon className="h-4 w-4 mr-2" />
            Add Relationship
          </button>
        </div>}
      {/* Relationships List */}
      {formData.relationships.length > 0 && <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mb-6">
          <h4 className="text-md font-medium text-white mb-3">
            Defined Relationships
          </h4>
          <div className="space-y-2">
            {formData.relationships.map(relationship => {
          const sourceCompany = formData.companies.find(c => c.id === relationship.sourceId);
          const targetCompany = formData.companies.find(c => c.id === relationship.targetId);
          return <div key={relationship.id} className="flex items-center justify-between p-3 bg-[#1E1B3F] rounded-lg">
                  <div className="flex items-center">
                    <LinkIcon className="h-5 w-5 text-[#EA3A70] mr-2" />
                    <div>
                      <div className="font-medium flex items-center">
                        {sourceCompany?.name}
                        <ArrowRightIcon className="h-3 w-3 mx-2" />
                        {targetCompany?.name}
                      </div>
                      <div className="text-sm text-purple-200">
                        {relationship.type}{' '}
                        {relationship.percentage && `(${relationship.percentage}%)`}
                      </div>
                    </div>
                  </div>
                  <button onClick={() => handleRemoveRelationship(relationship.id)} className="p-1 text-purple-200 hover:text-[#EA3A70]">
                    <XIcon className="h-4 w-4" />
                  </button>
                </div>;
        })}
          </div>
        </div>}
      {/* Structure Visualization Placeholder */}
      {formData.companies.length > 0 && <div className="bg-[#0A0826] rounded-lg p-4 border border-[#333333] mb-6 text-center">
          <h4 className="text-md font-medium text-white mb-3">
            Structure Visualization
          </h4>
          <div className="h-40 flex items-center justify-center bg-[#1E1B3F] rounded-lg">
            <p className="text-purple-200">
              Corporate structure visualization would appear here
            </p>
          </div>
        </div>}
    </div>;
}