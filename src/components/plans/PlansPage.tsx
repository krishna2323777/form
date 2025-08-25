import React, { useState } from 'react';
import { ZapIcon, BuildingIcon, RocketIcon, CheckIcon, StarIcon, UserIcon, GlobeIcon, ShieldIcon, BookIcon, HeadphonesIcon, ArrowRightIcon, EuroIcon, BriefcaseIcon, InfoIcon } from 'lucide-react';
import { PlanCard } from './PlanCard';
import { FAQ } from './FAQ';
import { ServiceComparison } from '../services/ServiceComparison';
import { CartWidget } from './CartWidget';
import { Link } from 'react-router-dom';
import { LocalPresenceCTA } from '../flows/LocalPresenceCTA';
const benefits = [{
  title: 'Global Expertise',
  description: 'Expert guidance on international expansion with local knowledge',
  icon: <GlobeIcon className="h-10 w-10 text-blue-600" />
}, {
  title: 'Compliance Assured',
  description: 'Stay compliant with all local regulations and requirements',
  icon: <ShieldIcon className="h-10 w-10 text-green-600" />
}, {
  title: 'AI-Powered Solutions',
  description: 'Cutting-edge technology for efficient business operations',
  icon: <ZapIcon className="h-10 w-10 text-purple-600" />
}, {
  title: 'Dedicated Support',
  description: '24/7 access to our expert support team',
  icon: <HeadphonesIcon className="h-10 w-10 text-orange-600" />
}, {
  title: 'Resource Library',
  description: 'Access comprehensive guides and business resources',
  icon: <BookIcon className="h-10 w-10 text-red-600" />
}, {
  title: 'Personalized Service',
  description: 'Tailored solutions for your specific business needs',
  icon: <UserIcon className="h-10 w-10 text-indigo-600" />
}];
export function PlansPage() {
  const [selectedCountry, setSelectedCountry] = useState('netherlands');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const handlePlanSelect = (planName: string) => {
    setSelectedPlan(planName.toLowerCase());
  };
  const currentPlan = 'Free Plan';
  const plans = [{
    name: 'Free Plan',
    subtitle: 'Exploration',
    description: 'Perfect for testing the waters',
    duration: '3 months',
    price: '€0',
    interval: 'month',
    features: ['Virtual office address in the EU', 'Dedicated phone number', '25 credits for additional services', 'Market Entry Roadmap/Strategy', 'Access to basic AI-powered tools'],
    highlightText: 'Virtual Office + First Year Roadmap + 25 Credits',
    cta: 'Current Plan',
    icon: <ZapIcon className="h-6 w-6" />,
    current: true
  }, {
    name: 'eBranch',
    subtitle: 'Most Popular',
    description: 'Your AI-powered command center for global operations',
    price: '€1,495',
    interval: 'year',
    features: ['All Free plan features', 'Core Bookkeeping Portal', 'Branch Office Registration', 'VAT and EORI Number Application', 'Employer Registration', 'Quarterly VAT Analysis', 'Annual Corporate Analysis', 'AI-powered Corporate Agent for legal drafting'],
    highlightText: 'Limited Time Offer: Lifetime Deal Available',
    cta: 'Launch Your eBranch',
    icon: <RocketIcon className="h-6 w-6" />,
    popular: true
  }, {
    name: 'Enterprise',
    subtitle: 'Bespoke Solutions',
    description: 'Tailored support for established global players',
    price: 'Custom',
    interval: '',
    features: ['All eBranch features', 'Customized AI solutions', 'Dedicated account manager', 'Priority support', 'Flexible add-ons based on your needs'],
    highlightText: 'For Complex Needs',
    cta: 'Contact Sales',
    icon: <BuildingIcon className="h-6 w-6" />
  }];
  const countries = {
    netherlands: 'Netherlands',
    belgium: 'Belgium',
    germany: 'Germany',
    other: 'Other EU Countries'
  };
  const services = {
    branch: {
      title: 'Branch Registration',
      icon: <BuildingIcon className="h-6 w-6" />,
      description: 'Register your company branch in the EU',
      pricing: {
        netherlands: {
          price: 295,
          included: true
        },
        belgium: {
          price: 395,
          included: false
        },
        germany: {
          price: 995,
          included: false
        },
        other: {
          price: 995,
          included: false
        }
      }
    },
    vat: {
      title: 'VAT ID Registration',
      icon: <EuroIcon className="h-6 w-6" />,
      description: 'Obtain VAT number for your business',
      pricing: {
        netherlands: {
          price: 75,
          included: true
        },
        belgium: {
          price: 195,
          included: false
        },
        germany: {
          price: 350,
          included: false
        },
        other: {
          price: 550,
          included: false
        }
      }
    },
    employer: {
      title: 'Employer Registration',
      icon: <BriefcaseIcon className="h-6 w-6" />,
      description: 'Register as an employer in the EU',
      pricing: {
        netherlands: {
          price: 75,
          included: true
        },
        belgium: {
          price: 195,
          included: false
        },
        germany: {
          price: 350,
          included: false
        },
        other: {
          price: 550,
          included: false
        }
      }
    }
  };
  const employeeServices = [{
    title: 'Payroll Management',
    price: '€25',
    interval: 'per month per employee',
    features: ['Employment agreement drafting', 'Monthly salary slips', 'Tax calculations', 'Social security handling', 'Leave management']
  }, {
    title: 'Employer of Record (EOR)',
    price: '€175',
    interval: 'per month per employee',
    features: ['Full employment compliance', 'Risk mitigation', 'Benefits administration', 'Employee onboarding', 'Local labor law compliance'],
    highlight: true
  }];
  return <main className="w-full min-h-screen bg-[#0A0826]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-white mb-2">
          Plans & Subscriptions
        </h1>
        <p className="text-purple-200/70 mb-8">
          Choose the right plan for your business needs
        </p>
        <div className="mb-12">
          <LocalPresenceCTA onContinue={() => {
          console.log('Continue from LocalPresenceCTA');
        }} />
        </div>
        <div className="bg-gradient-to-r from-[#1E1B3F] to-[#2A2456] rounded-xl p-8 mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold text-white mb-4">
              Choose Your Path to Global Success
            </h1>
            <p className="text-xl text-purple-200/70 max-w-2xl mx-auto">
              From virtual offices to full-scale operations, we have the right
              solution for your international expansion
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-16">
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {plans.map((plan, index) => {
              const bgColors = ['from-[#2F3165] to-[#1E1B3F]', 'from-[#EA3A70] to-[#B22A54]', 'from-[#6E36C9] to-[#4A2D80]' // Purple for Enterprise
              ];
              return <div key={plan.name} className={`rounded-xl overflow-hidden border border-gray-700 bg-gradient-to-b ${bgColors[index]}`}>
                    <div className="p-6">
                      <div className="flex justify-between items-center mb-4">
                        <div className={`p-2 rounded-full ${index === 0 ? 'bg-blue-900/30' : index === 1 ? 'bg-pink-900/30' : 'bg-purple-900/30'}`}>
                          {plan.icon}
                        </div>
                        {plan.popular && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-500 text-black">
                            Popular
                          </span>}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-purple-200/70 mb-4">
                        {plan.subtitle}
                      </p>
                      <div className="mb-4">
                        <div className="flex items-baseline">
                          <span className="text-3xl font-bold text-white">
                            {plan.price}
                          </span>
                          {plan.interval && <span className="ml-1 text-purple-200/70">
                              /{plan.interval}
                            </span>}
                        </div>
                        {plan.duration && <p className="text-sm text-purple-300/70">
                            {plan.duration}
                          </p>}
                      </div>
                      <p className="text-sm text-purple-200/70 mb-6">
                        {plan.description}
                      </p>
                      <ul className="space-y-3 mb-6">
                        {plan.features.map(feature => <li key={feature} className="flex items-start">
                            <CheckIcon className="h-5 w-5 text-green-400 mr-2 flex-shrink-0" />
                            <span className="text-sm text-purple-100">
                              {feature}
                            </span>
                          </li>)}
                      </ul>
                      <button onClick={() => handlePlanSelect(plan.name)} disabled={plan.current} className={`w-full py-3 px-4 rounded-lg text-sm font-medium transition-colors ${plan.current ? 'bg-green-800/50 text-green-300 cursor-default' : index === 1 ? 'bg-white text-[#EA3A70] hover:bg-gray-100' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                        {plan.cta}
                      </button>
                    </div>
                  </div>;
            })}
            </div>
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-6">
              <CartWidget selectedPlan={selectedPlan?.toLowerCase()} onClose={() => setSelectedPlan(null)} />
            </div>
          </div>
        </div>
        <div className="bg-[#1E1B3F] rounded-xl p-8 mb-16">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              EU Business Services
            </h2>
            <p className="text-purple-200/70 max-w-2xl mx-auto mb-6">
              Select your target market to see detailed pricing and services
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {Object.entries(countries).map(([key, name]) => <button key={key} onClick={() => setSelectedCountry(key)} className={`px-6 py-3 rounded-full text-sm font-medium transition-colors
                    ${selectedCountry === key ? 'bg-[#EA3A70] text-white' : 'bg-[#2A2456] text-purple-200/70 hover:bg-[#3A3466]'}`}>
                  {name}
                </button>)}
            </div>
          </div>
          <ServiceComparison country={selectedCountry} services={services} countryName={countries[selectedCountry]} />
        </div>
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Employee Management Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {employeeServices.map((service, index) => <div key={service.title} className={`rounded-xl p-6 ${service.highlight ? 'border border-[#EA3A70]/30 bg-[#EA3A70]/10' : 'border border-gray-700/50 bg-[#1E1B3F]'}`}>
                <h3 className="text-lg font-medium text-white mb-2">
                  {service.title}
                </h3>
                <div className="flex items-baseline mb-4">
                  <span className="text-3xl font-bold text-white">
                    {service.price}
                  </span>
                  <span className="ml-2 text-purple-200/70">
                    {service.interval}
                  </span>
                </div>
                <ul className="space-y-3">
                  {service.features.map(feature => <li key={feature} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-green-400 mr-2 flex-shrink-0" />
                      <span className="text-purple-200/70">{feature}</span>
                    </li>)}
                </ul>
                <button className="mt-6 w-full px-4 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 text-sm font-medium">
                  Get Started
                </button>
              </div>)}
          </div>
        </div>
        <div className="bg-[#1E1B3F] border border-[#EA3A70]/30 rounded-xl p-6 max-w-3xl mx-auto mb-16">
          <div className="flex items-start">
            <InfoIcon className="h-6 w-6 text-[#EA3A70] mr-3 flex-shrink-0" />
            <div>
              <h3 className="text-lg font-medium text-white">
                Core Bookkeeping Membership Benefit
              </h3>
              <p className="mt-2 text-purple-200/70">
                Subscribe to our Core Bookkeeping Membership for 1 year and get
                Branch Registration, VAT ID Registration, and Employer
                Registration in the Netherlands included for free!
              </p>
              <button className="mt-4 px-4 py-2 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 text-sm font-medium">
                Learn More About Membership
              </button>
            </div>
          </div>
        </div>
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Why Choose House of Companies?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map(benefit => <div key={benefit.title} className="bg-[#1E1B3F] rounded-xl p-6 border border-gray-700/50">
                <div className="flex justify-center mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-medium text-white mb-2 text-center">
                  {benefit.title}
                </h3>
                <p className="text-purple-200/70 text-center">
                  {benefit.description}
                </p>
              </div>)}
          </div>
        </div>
        <div className="bg-[#1E1B3F] rounded-xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto">
            <FAQ />
          </div>
        </div>
        <div className="bg-gradient-to-r from-[#4A2D80] to-[#EA3A70] rounded-xl p-8 text-center mb-16">
          <h2 className="text-2xl font-bold text-white mb-4">
            Ready to conquer new markets?
          </h2>
          <p className="text-white/80 mb-8">
            Choose your plan and let House of Companies be your passport to
            global success!
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-6 py-3 bg-white text-[#EA3A70] rounded-lg hover:bg-gray-100 font-medium">
              Compare Plans
            </button>
            <button className="px-6 py-3 bg-white/10 text-white border border-white/20 rounded-lg hover:bg-white/20 font-medium">
              Contact Sales
            </button>
          </div>
        </div>
        <div className="bg-[#1E1B3F] border border-[#4A2D80] rounded-xl p-6 text-center">
          <h2 className="text-xl font-bold text-white mb-2">
            Looking for specific EU services?
          </h2>
          <p className="text-purple-200/70 mb-4">
            Check our detailed pricing for Branch Registration, VAT ID, and
            Employee Management across the EU
          </p>
          <Link to="/services/eu" className="inline-flex items-center px-6 py-3 bg-[#EA3A70] text-white rounded-lg hover:bg-[#EA3A70]/90 font-medium">
            View EU Services
            <ArrowRightIcon className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </main>;
}