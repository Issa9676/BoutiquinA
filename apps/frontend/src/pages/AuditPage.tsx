import React, { useState } from 'react';
import {
  ClipboardList,
  Search,
  Filter,
  Shield,
  ShieldAlert,
  AlertTriangle,
  Info,
  Key,
  User,
  Calendar,
  Eye,
  Download,
  X,
  FileCode,
  Terminal,
  Clock,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { AuditLog, AuditSeverity, AuditModule } from '../types/audit';
import { mockAuditLogs } from '../data/mockAuditLogs';

export const AuditPage: React.FC = () => {
  const [logs, setLogs] = useState<AuditLog[]>(mockAuditLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [selectedModule, setSelectedModule] = useState<string>('all');
  const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  // Filter logs
  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      `${log.userName} ${log.action} ${log.targetEntity} ${log.ipAddress} ${log.details}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
    const matchesSeverity = selectedSeverity === 'all' || log.severity === selectedSeverity;
    const matchesModule = selectedModule === 'all' || log.module === selectedModule;
    return matchesSearch && matchesSeverity && matchesModule;
  });

  const getSeverityBadge = (severity: AuditSeverity) => {
    switch (severity) {
      case 'security':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-semibold border border-purple-200">
            <Shield className="w-3.5 h-3.5 text-purple-600" />
            Sécurité
          </span>
        );
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-rose-100 text-rose-800 rounded-full text-xs font-semibold border border-rose-200">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
            Critique
          </span>
        );
      case 'warning':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-semibold border border-amber-200">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            Avertissement
          </span>
        );
      case 'info':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-semibold border border-blue-200">
            <Info className="w-3.5 h-3.5 text-blue-500" />
            Information
          </span>
        );
    }
  };

  const exportAuditTrail = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(filteredLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `journal_audit_boutiquina_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ClipboardList className="w-7 h-7 text-indigo-600" />
            Système d'Audit & Journal de Sécurité
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Traçabilité intégrale de toutes les opérations, modifications de droits, ajustements et connexions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={exportAuditTrail}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-sm font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Exporter les Logs (.JSON)
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Événements</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{logs.length} logs</p>
            <p className="text-xs text-slate-500 mt-1">Conservation 365 jours</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Terminal className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Alertes Sécurité</p>
            <p className="text-2xl font-bold text-purple-700 mt-1">
              {logs.filter((l) => l.severity === 'security' || l.severity === 'critical').length} alertes
            </p>
            <p className="text-xs text-purple-600 mt-1 font-medium">1 tentative suspecte bloquée</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Shield className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Ajustements Stock</p>
            <p className="text-2xl font-bold text-amber-600 mt-1">
              {logs.filter((l) => l.module === 'Stock').length} opérations
            </p>
            <p className="text-xs text-slate-500 mt-1">Inventaire & Manuel</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <AlertTriangle className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Dernier Événement</p>
            <p className="text-sm font-bold text-slate-900 mt-1">Il y a quelques min</p>
            <p className="text-xs text-emerald-600 mt-1 font-medium">Journalisation active</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-6 space-y-4">
        {/* Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Rechercher par utilisateur, action, IP, élément..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-slate-400" />
              <select
                value={selectedSeverity}
                onChange={(e) => setSelectedSeverity(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">Toutes les gravités</option>
                <option value="info">Information</option>
                <option value="warning">Avertissement</option>
                <option value="critical">Critique</option>
                <option value="security">Sécurité</option>
              </select>
            </div>

            <select
              value={selectedModule}
              onChange={(e) => setSelectedModule(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">Tous les modules</option>
              <option value="Produits">Produits</option>
              <option value="Stock">Stock</option>
              <option value="Ventes">Ventes</option>
              <option value="Employés">Employés</option>
              <option value="Permissions">Permissions</option>
              <option value="Authentification">Authentification</option>
              <option value="Système">Système</option>
            </select>
          </div>
        </div>

        {/* Audit Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-sm text-slate-700">
            <thead className="bg-slate-50 text-slate-600 font-semibold text-xs uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="py-3.5 px-4">Date & Heure</th>
                <th className="py-3.5 px-4">Utilisateur</th>
                <th className="py-3.5 px-4">Action & Module</th>
                <th className="py-3.5 px-4">Entité Ciblée</th>
                <th className="py-3.5 px-4">Niveau / Gravité</th>
                <th className="py-3.5 px-4">Adresse IP</th>
                <th className="py-3.5 px-4 text-right">Détails</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-500 font-medium">
                    Aucun événement trouvé.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                      <p className="font-semibold text-slate-900">
                        {new Date(log.timestamp).toLocaleDateString('fr-FR')}
                      </p>
                      <span className="text-slate-500">
                        {new Date(log.timestamp).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900">{log.userName}</p>
                      <p className="text-xs text-slate-500 font-medium">{log.userRole}</p>
                    </td>

                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-slate-900">{log.action}</p>
                      <span className="text-xs text-indigo-600 font-medium">[{log.module}]</span>
                    </td>

                    <td className="py-3.5 px-4 text-slate-700 font-medium text-xs">
                      {log.targetEntity || '-'}
                    </td>

                    <td className="py-3.5 px-4">{getSeverityBadge(log.severity)}</td>

                    <td className="py-3.5 px-4 font-mono text-xs text-slate-600">{log.ipAddress}</td>

                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => {
                          setSelectedLog(log);
                          setIsDetailOpen(true);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-600" />
                        Inspecter
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Audit Log Inspector Modal */}
      {isDetailOpen && selectedLog && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-xl space-y-5 border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-emerald-400 font-mono text-xs flex items-center justify-center">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    Log {selectedLog.id}
                  </h2>
                  <p className="text-xs text-slate-500 font-mono">{selectedLog.timestamp}</p>
                </div>
              </div>
              <button
                onClick={() => setIsDetailOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl">
                <div>
                  <span className="text-slate-500 font-medium block">Auteur de l'action:</span>
                  <span className="font-bold text-slate-900">{selectedLog.userName}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-medium block">Rôle / Privilège:</span>
                  <span className="font-bold text-slate-900">{selectedLog.userRole}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-medium block">Adresse IP:</span>
                  <span className="font-mono text-slate-900">{selectedLog.ipAddress}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-medium block">Niveau de Sécurité:</span>
                  <div className="mt-0.5">{getSeverityBadge(selectedLog.severity)}</div>
                </div>
              </div>

              <div>
                <span className="font-semibold text-slate-900 block mb-1">Description détaillée:</span>
                <p className="p-3 bg-slate-100 rounded-xl text-slate-800 leading-relaxed">
                  {selectedLog.details}
                </p>
              </div>

              {(selectedLog.oldValues || selectedLog.newValues) && (
                <div className="space-y-2">
                  <span className="font-semibold text-slate-900 flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-indigo-600" />
                    Différences & Payload Modifiée (JSON)
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedLog.oldValues && (
                      <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl">
                        <span className="text-xs font-bold text-rose-800 block mb-1">Anciennes Valeurs</span>
                        <pre className="text-[11px] font-mono text-rose-900 overflow-x-auto">
                          {JSON.stringify(selectedLog.oldValues, null, 2)}
                        </pre>
                      </div>
                    )}

                    {selectedLog.newValues && (
                      <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl">
                        <span className="text-xs font-bold text-emerald-800 block mb-1">Nouvelles Valeurs</span>
                        <pre className="text-[11px] font-mono text-emerald-900 overflow-x-auto">
                          {JSON.stringify(selectedLog.newValues, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end pt-3 border-t border-slate-100">
              <button
                onClick={() => setIsDetailOpen(false)}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Fermer l'inspecteur
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
