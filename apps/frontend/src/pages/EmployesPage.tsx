import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Search,
  Filter,
  DollarSign,
  Building2,
  Phone,
  Mail,
  Calendar,
  Briefcase,
  BadgeCheck,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  FileText,
  X,
  CheckCircle2,
  Clock,
  AlertCircle,
  Download,
  CreditCard,
} from 'lucide-react';
import { Employee, EmployeeStatus, ContractType, SalaryPayment } from '../types/employee';
import { mockEmployees, mockSalaryPayments } from '../data/mockEmployees';

export const EmployesPage: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [payments, setPayments] = useState<SalaryPayment[]>(mockSalaryPayments);
  const [activeTab, setActiveTab] = useState<'employees' | 'payments'>('employees');

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  // Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);

  // New Employee Form State
  const [newEmp, setNewEmp] = useState<Partial<Employee>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: 'Ventes & Caisse',
    position: '',
    hireDate: new Date().toISOString().split('T')[0],
    baseSalary: 250000,
    status: 'actif',
    contractType: 'CDI',
    address: '',
    emergencyContact: '',
    nationalId: '',
    cnssNumber: '',
  });

  // Calculate Metrics
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === 'actif').length;
  const totalPayroll = employees
    .filter((e) => e.status === 'actif')
    .reduce((acc, curr) => acc + curr.baseSalary, 0);

  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      `${emp.firstName} ${emp.lastName} ${emp.code} ${emp.position}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesDept = selectedDept === 'all' || emp.department === selectedDept;
    const matchesStatus = selectedStatus === 'all' || emp.status === selectedStatus;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmp.firstName || !newEmp.lastName || !newEmp.position) {
      alert('Veuillez remplir au moins le nom, prénom et le poste.');
      return;
    }

    const created: Employee = {
      id: `emp-${Date.now()}`,
      code: `EMP-2026-00${employees.length + 1}`,
      firstName: newEmp.firstName,
      lastName: newEmp.lastName,
      email: newEmp.email || `${newEmp.firstName.toLowerCase()}.${newEmp.lastName.toLowerCase()}@boutiquina.com`,
      phone: newEmp.phone || '+221 77 000 00 00',
      department: newEmp.department || 'Ventes & Caisse',
      position: newEmp.position,
      hireDate: newEmp.hireDate || new Date().toISOString().split('T')[0],
      baseSalary: Number(newEmp.baseSalary) || 200000,
      status: (newEmp.status as EmployeeStatus) || 'actif',
      contractType: (newEmp.contractType as ContractType) || 'CDI',
      address: newEmp.address || 'Dakar',
      emergencyContact: newEmp.emergencyContact || 'Non renseigné',
      nationalId: newEmp.nationalId || 'N/A',
      cnssNumber: newEmp.cnssNumber || 'N/A',
    };

    setEmployees([created, ...employees]);
    setIsAddModalOpen(false);
    setNewEmp({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      department: 'Ventes & Caisse',
      position: '',
      hireDate: new Date().toISOString().split('T')[0],
      baseSalary: 250000,
      status: 'actif',
      contractType: 'CDI',
      address: '',
      emergencyContact: '',
    });
  };

  const handlePaySalary = (employee: Employee) => {
    const newPayment: SalaryPayment = {
      id: `PAY-2026-00${payments.length + 1}`,
      employeeId: employee.id,
      employeeName: `${employee.firstName} ${employee.lastName}`,
      monthYear: 'Août 2026',
      baseSalary: employee.baseSalary,
      bonus: 10000,
      deductions: 0,
      netPaid: employee.baseSalary + 10000,
      paymentDate: new Date().toISOString().split('T')[0],
      paymentMethod: 'Virement',
      status: 'Payé',
    };
    setPayments([newPayment, ...payments]);
    alert(`Bulletin de paie généré pour ${employee.firstName} ${employee.lastName} (Août 2026)`);
    setIsPayModalOpen(false);
  };

  return (
    <div className="space-y-6 w-full">
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-7 h-7 text-blue-600" />
            Gestion des Employés & RH
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Gérez votre personnel, vos contrats, les affectations et le suivi de la masse salariale.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            Nouveau Salarié
          </button>
        </div>
      </div>

      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Effectif Total</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{totalEmployees} salariés</p>
            <p className="text-xs text-emerald-600 mt-1 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% enregistrés
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Employés Actifs</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">{activeEmployees} en poste</p>
            <p className="text-xs text-slate-500 mt-1">
              {employees.length - activeEmployees} en congé ou inactif
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <BadgeCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Masse Salariale / mois</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{totalPayroll.toLocaleString('fr-FR')} FCFA</p>
            <p className="text-xs text-blue-600 mt-1 font-medium">Charges fixes de personnel</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pôle le plus représenté</p>
            <p className="text-2xl font-bold text-indigo-600 mt-1">Ventes & Caisse</p>
            <p className="text-xs text-slate-500 mt-1">33% des effectifs</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Building2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Main Tabs Navigation */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="border-b border-slate-200 bg-slate-50/50 p-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('employees')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'employees'
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Répertoire des Salariés ({employees.length})
            </button>
            <button
              onClick={() => setActiveTab('payments')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'payments'
                  ? 'bg-white text-blue-600 shadow-xs border border-slate-200/80'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Historique des Paies ({payments.length})
            </button>
          </div>
        </div>

        {activeTab === 'employees' && (
          <div className="p-4 sm:p-6 space-y-4">
            {/* Search & Filter Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, matricule, poste..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-slate-400" />
                  <select
                    value={selectedDept}
                    onChange={(e) => setSelectedDept(e.target.value)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">Tous les départements</option>
                    <option value="Ventes & Caisse">Ventes & Caisse</option>
                    <option value="Logistique & Stock">Logistique & Stock</option>
                    <option value="Comptabilité">Comptabilité</option>
                    <option value="Service Technique">Service Technique</option>
                  </select>
                </div>

                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">Tous les statuts</option>
                  <option value="actif">Actif</option>
                  <option value="en_conge">En congé</option>
                  <option value="inactif">Inactif</option>
                </select>
              </div>
            </div>

            {/* Employees Table */}
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-50 text-slate-600 font-semibold text-xs uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4">Salarié / Code</th>
                    <th className="py-3.5 px-4">Poste & Département</th>
                    <th className="py-3.5 px-4">Contact</th>
                    <th className="py-3.5 px-4">Contrat</th>
                    <th className="py-3.5 px-4">Salaire de Base</th>
                    <th className="py-3.5 px-4">Statut</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredEmployees.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-slate-500 font-medium">
                        Aucun employé trouvé.
                      </td>
                    </tr>
                  ) : (
                    filteredEmployees.map((emp) => (
                      <tr key={emp.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">
                              {emp.firstName.charAt(0)}
                              {emp.lastName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-900">
                                {emp.firstName} {emp.lastName}
                              </p>
                              <span className="text-xs text-slate-500 font-mono">{emp.code}</span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <p className="font-medium text-slate-800">{emp.position}</p>
                          <p className="text-xs text-slate-500">{emp.department}</p>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="text-xs space-y-0.5">
                            <p className="flex items-center gap-1.5 text-slate-800">
                              <Phone className="w-3.5 h-3.5 text-slate-400" />
                              {emp.phone}
                            </p>
                            <p className="flex items-center gap-1.5 text-slate-500">
                              <Mail className="w-3.5 h-3.5 text-slate-400" />
                              {emp.email}
                            </p>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="text-xs">
                            <span className="inline-block px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md font-semibold">
                              {emp.contractType}
                            </span>
                            <p className="text-slate-500 mt-1 text-[11px]">
                              Embauché: {new Date(emp.hireDate).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                        </td>

                        <td className="py-3.5 px-4">
                          <p className="font-bold text-slate-900">
                            {emp.baseSalary.toLocaleString('fr-FR')} FCFA
                          </p>
                        </td>

                        <td className="py-3.5 px-4">
                          {emp.status === 'actif' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                              Actif
                            </span>
                          )}
                          {emp.status === 'en_conge' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                              En congé
                            </span>
                          )}
                          {emp.status === 'inactif' && (
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                              Inactif
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => {
                                setSelectedEmployee(emp);
                                setIsDetailModalOpen(true);
                              }}
                              title="Voir détails"
                              className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedEmployee(emp);
                                setIsPayModalOpen(true);
                              }}
                              title="Générer bulletin de paie"
                              className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors cursor-pointer"
                            >
                              <CreditCard className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="p-4 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">Historique des Bulletins de Paie</h3>
              <button
                onClick={() => alert('Exportation du journal de paie en cours...')}
                className="inline-flex items-center gap-2 px-3 py-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Exporter PDF
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left text-sm text-slate-700">
                <thead className="bg-slate-50 text-slate-600 font-semibold text-xs uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4">Réf Paiement</th>
                    <th className="py-3.5 px-4">Employé</th>
                    <th className="py-3.5 px-4">Mois / Année</th>
                    <th className="py-3.5 px-4">Salaire de Base</th>
                    <th className="py-3.5 px-4">Primes / Déductions</th>
                    <th className="py-3.5 px-4">Montant Net Versé</th>
                    <th className="py-3.5 px-4">Moyen de Paiement</th>
                    <th className="py-3.5 px-4">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {payments.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80">
                      <td className="py-3.5 px-4 font-mono text-xs font-bold text-blue-600">{p.id}</td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">{p.employeeName}</td>
                      <td className="py-3.5 px-4 text-slate-700">{p.monthYear}</td>
                      <td className="py-3.5 px-4">{p.baseSalary.toLocaleString('fr-FR')} FCFA</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        +{p.bonus.toLocaleString('fr-FR')} / -{p.deductions.toLocaleString('fr-FR')}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-emerald-600">
                        {p.netPaid.toLocaleString('fr-FR')} FCFA
                      </td>
                      <td className="py-3.5 px-4 text-xs font-medium text-slate-700">{p.paymentMethod}</td>
                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-100 text-emerald-800 rounded-full text-xs font-semibold">
                          <CheckCircle2 className="w-3 h-3" /> {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Add Employee Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl space-y-5 border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <UserPlus className="w-5 h-5 text-blue-600" />
                Nouveau Salarié
              </h2>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Prénom *</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Mamadou"
                    value={newEmp.firstName}
                    onChange={(e) => setNewEmp({ ...newEmp, firstName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Nom *</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Diallo"
                    value={newEmp.lastName}
                    onChange={(e) => setNewEmp({ ...newEmp, lastName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email professionnel</label>
                  <input
                    type="email"
                    placeholder="m.diallo@boutiquina.com"
                    value={newEmp.email}
                    onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Téléphone</label>
                  <input
                    type="text"
                    placeholder="+221 77 000 00 00"
                    value={newEmp.phone}
                    onChange={(e) => setNewEmp({ ...newEmp, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Département</label>
                  <select
                    value={newEmp.department}
                    onChange={(e) => setNewEmp({ ...newEmp, department: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Ventes & Caisse">Ventes & Caisse</option>
                    <option value="Logistique & Stock">Logistique & Stock</option>
                    <option value="Comptabilité">Comptabilité</option>
                    <option value="Service Technique">Service Technique</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Intitulé du Poste *</label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Caissier principal"
                    value={newEmp.position}
                    onChange={(e) => setNewEmp({ ...newEmp, position: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Salaire de Base (FCFA) *</label>
                  <input
                    type="number"
                    required
                    step="5000"
                    value={newEmp.baseSalary}
                    onChange={(e) => setNewEmp({ ...newEmp, baseSalary: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Type de Contrat</label>
                  <select
                    value={newEmp.contractType}
                    onChange={(e) => setNewEmp({ ...newEmp, contractType: e.target.value as ContractType })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="CDI">CDI</option>
                    <option value="CDD">CDD</option>
                    <option value="Stage">Stage</option>
                    <option value="Prestation">Prestation</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-semibold shadow-xs cursor-pointer"
                >
                  Enregistrer Salarié
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Employee Details Modal */}
      {isDetailModalOpen && selectedEmployee && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl space-y-5 border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-lg">
                  {selectedEmployee.firstName.charAt(0)}
                  {selectedEmployee.lastName.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    {selectedEmployee.firstName} {selectedEmployee.lastName}
                  </h2>
                  <p className="text-xs text-slate-500 font-mono">{selectedEmployee.code}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-slate-700">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-xs text-slate-500 font-medium block">Poste</span>
                  <span className="font-semibold text-slate-900">{selectedEmployee.position}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">Département</span>
                  <span className="font-semibold text-slate-900">{selectedEmployee.department}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">Type de Contrat</span>
                  <span className="font-semibold text-blue-600">{selectedEmployee.contractType}</span>
                </div>
                <div>
                  <span className="text-xs text-slate-500 font-medium block">Salaire Mensuel</span>
                  <span className="font-bold text-emerald-600">
                    {selectedEmployee.baseSalary.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <p className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Coordonnées & Informations
                </p>
                <div className="space-y-1.5 text-xs">
                  <p className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Téléphone:</span>
                    <span className="font-medium text-slate-900">{selectedEmployee.phone}</span>
                  </p>
                  <p className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Email:</span>
                    <span className="font-medium text-slate-900">{selectedEmployee.email}</span>
                  </p>
                  <p className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">Adresse:</span>
                    <span className="font-medium text-slate-900">{selectedEmployee.address}</span>
                  </p>
                  <p className="flex items-center justify-between py-1 border-b border-slate-100">
                    <span className="text-slate-500">N° CNSS:</span>
                    <span className="font-mono text-slate-900">{selectedEmployee.cnssNumber}</span>
                  </p>
                  <p className="flex items-center justify-between py-1">
                    <span className="text-slate-500">Contact d'Urgence:</span>
                    <span className="font-medium text-slate-900">{selectedEmployee.emergencyContact}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-semibold cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Pay Salary Modal */}
      {isPayModalOpen && selectedEmployee && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4 border border-slate-200">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-600" />
              Paiement de Salaire
            </h2>
            <p className="text-xs text-slate-600">
              Générer le bulletin de paie pour <strong>{selectedEmployee.firstName} {selectedEmployee.lastName}</strong> pour le mois en cours.
            </p>

            <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2 text-xs text-emerald-900 font-medium">
              <div className="flex justify-between">
                <span>Salaire de base:</span>
                <span>{selectedEmployee.baseSalary.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between">
                <span>Prime transport/assiduité (est.):</span>
                <span>+10,000 FCFA</span>
              </div>
              <div className="flex justify-between font-bold border-t border-emerald-200 pt-2 text-sm text-emerald-950">
                <span>Total Net à Payer:</span>
                <span>{(selectedEmployee.baseSalary + 10000).toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3">
              <button
                onClick={() => setIsPayModalOpen(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-xs font-semibold hover:bg-slate-50 cursor-pointer"
              >
                Annuler
              </button>
              <button
                onClick={() => handlePaySalary(selectedEmployee)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
              >
                Valider & Émettre Bulletin
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
