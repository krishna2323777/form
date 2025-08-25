import React, { memo } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { MarketEntry } from './pages/MarketEntry';
import { Settings } from './pages/settings/Settings';
import { Company } from './components/Company';
import { Documents } from './components/company/Documents';
import { Directors } from './components/company/Directors';
import { Mailbox } from './components/Mailbox';
import { Finance } from './components/financial/Finance';
import { PlansPage } from './components/plans/PlansPage';
import { DutchBV } from './pages/products/DutchBV';
import { EUServicesPage } from './components/services/EUServicesPage';
import { Calendar } from './components/Calendar';
import { AppLayout } from './components/layout/AppLayout';
import { Marketing } from './pages/Marketing';
import { TaxOverview } from './components/tax/TaxOverview';
import { ShipmentPreparation } from './components/shipments/ShipmentPreparation';
import { CorporateTax } from './pages/tax/CorporateTax';
import { BranchRegistrationOverview } from './pages/registration/BranchRegistrationOverview';
import { NDAPage } from './pages/agreements/NDAPage';
import { InternationalTaxPlanner } from './pages/tax/InternationalTaxPlanner';
import { KYCOverview } from './pages/kyc/KYCOverview';
import { Discover } from './pages/Discover';
import { FullMemoView } from './pages/tax/FullMemoView';
import './styles/globals.css';
export function App() {
  return <Router>
      <Routes>
        <Route path="/" element={<MarketEntry />} />
        <Route path="/dashboard" element={<AppLayout>
              <Home />
            </AppLayout>} />
        <Route path="/discover" element={<AppLayout>
              <Discover />
            </AppLayout>} />
        <Route path="/settings/*" element={<AppLayout>
              <Settings />
            </AppLayout>} />
        <Route path="/corporate" element={<AppLayout>
              <Company />
            </AppLayout>} />
        <Route path="/corporate/documents" element={<AppLayout>
              <Documents />
            </AppLayout>} />
        <Route path="/corporate/directors" element={<AppLayout>
              <Directors />
            </AppLayout>} />
        <Route path="/corporate/mailbox" element={<AppLayout>
              <Mailbox />
            </AppLayout>} />
        <Route path="/financial" element={<AppLayout>
              <Finance />
            </AppLayout>} />
        <Route path="/marketing" element={<AppLayout>
              <Marketing />
            </AppLayout>} />
        <Route path="/mailbox" element={<AppLayout>
              <Mailbox />
            </AppLayout>} />
        <Route path="/calendar" element={<AppLayout>
              <Calendar />
            </AppLayout>} />
        <Route path="/plans" element={<AppLayout>
              <PlansPage />
            </AppLayout>} />
        <Route path="/products/dutch-bv" element={<AppLayout>
              <DutchBV />
            </AppLayout>} />
        <Route path="/services/eu" element={<AppLayout>
              <EUServicesPage />
            </AppLayout>} />
        <Route path="/taxes" element={<AppLayout>
              <TaxOverview />
            </AppLayout>} />
        <Route path="/taxes/corporate-tax" element={<AppLayout>
              <CorporateTax />
            </AppLayout>} />
        <Route path="/taxes/international-planner" element={<AppLayout>
              <InternationalTaxPlanner />
            </AppLayout>} />
        <Route path="/shipments" element={<AppLayout>
              <ShipmentPreparation />
            </AppLayout>} />
        <Route path="/registration/branch" element={<AppLayout>
              <BranchRegistrationOverview />
            </AppLayout>} />
        <Route path="/agreements/nda" element={<AppLayout>
              <NDAPage />
            </AppLayout>} />
        <Route path="/kyc" element={<AppLayout>
              <KYCOverview />
            </AppLayout>} />
        <Route path="/taxes/memo/full-view" element={<AppLayout>
              <FullMemoView />
            </AppLayout>} />
      </Routes>
    </Router>;
}