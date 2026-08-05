import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { ShopProvider } from './context/ShopContext';
import { ShopOnboardingModal } from './components/onboarding/ShopOnboardingModal';

import { DashboardPage } from './pages/DashboardPage';
import { ProduitsPage } from './pages/ProduitsPage';
import { StockPage } from './pages/StockPage';
import { VentesPage } from './pages/VentesPage';
import { ClientsPage } from './pages/ClientsPage';
import { FournisseursPage } from './pages/FournisseursPage';
import { AchatsPage } from './pages/AchatsPage';
import { DettesCreditsPage } from './pages/DettesCreditsPage';
import { PaiementsPage } from './pages/PaiementsPage';
import { DepensesPage } from './pages/DepensesPage';
import { RapportsPage } from './pages/RapportsPage';
import { StatistiquesPage } from './pages/StatistiquesPage';
import { UtilisateursPage } from './pages/UtilisateursPage';
import { ParametresPage } from './pages/ParametresPage';
import { EmployesPage } from './pages/EmployesPage';
import { AuditPage } from './pages/AuditPage';
import { RolesPermissionsPage } from './pages/RolesPermissionsPage';
import { SuperAdminPage } from './pages/SuperAdminPage';

export default function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <Routes>
          {/* Isolated Standalone SuperAdmin SaaS Interface for Creator */}
          <Route path="/superadmin" element={<SuperAdminPage />} />

          {/* All Store Merchant Routes with Standard Store Navigation Layout */}
          <Route
            path="/*"
            element={
              <DashboardLayout>
                <Routes>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/produits" element={<ProduitsPage />} />
                  <Route path="/stock" element={<StockPage />} />
                  <Route path="/ventes" element={<VentesPage />} />
                  <Route path="/clients" element={<ClientsPage />} />
                  <Route path="/fournisseurs" element={<FournisseursPage />} />
                  <Route path="/achats" element={<AchatsPage />} />
                  <Route path="/employes" element={<EmployesPage />} />
                  <Route path="/dettes-credits" element={<DettesCreditsPage />} />
                  <Route path="/paiements" element={<PaiementsPage />} />
                  <Route path="/depenses" element={<DepensesPage />} />
                  <Route path="/rapports" element={<RapportsPage />} />
                  <Route path="/statistiques" element={<StatistiquesPage />} />
                  <Route path="/audit" element={<AuditPage />} />
                  <Route path="/utilisateurs" element={<UtilisateursPage />} />
                  <Route path="/roles-permissions" element={<RolesPermissionsPage />} />
                  <Route path="/parametres" element={<ParametresPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </DashboardLayout>
            }
          />
        </Routes>
        <ShopOnboardingModal />
      </BrowserRouter>
    </ShopProvider>
  );
}

