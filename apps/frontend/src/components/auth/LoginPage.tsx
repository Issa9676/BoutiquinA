import React, { useState } from 'react';
import {
  Store,
  Lock,
  Mail,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Building2,
  Check,
  Eye,
  EyeOff,
  UserCheck,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const LoginPage: React.FC = () => {
  const { login, shops, openOnboarding, currentShop } = useShop();

  const [email, setEmail] = useState('admin@boutiquina.sn');
  const [password, setPassword] = useState('password123');
  const [selectedShopId, setSelectedShopId] = useState<string>(shops[0]?.id || 'shop-demo-1');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Veuillez renseigner votre adresse e-mail et votre mot de passe.');
      return;
    }
    login(email, password, selectedShopId);
  };

  const handleQuickDemoLogin = (shopId: string, demoEmail: string) => {
    login(demoEmail, 'password123', shopId);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-indigo-600 to-emerald-500 text-white shadow-xl shadow-indigo-900/40 border border-white/10 mb-2">
            <Store className="w-8 h-8" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <h1 className="text-2xl font-black tracking-tight text-white">BoutiquiNa</h1>
            <span className="text-[10px] uppercase font-mono font-black px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              SaaS Multi-Tenant
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Plateforme intégrée de gestion commerciale, stocks, ventes & caisses
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-indigo-400" />
              Connexion à votre Espace
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Accédez au tableau de bord de votre commerce
            </p>
          </div>

          {error && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/30 rounded-xl text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Choose Shop */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Boutique à connecter
              </label>
              <select
                value={selectedShopId}
                onChange={(e) => setSelectedShopId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {shops.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.categoryLabel} • {s.city})
                  </option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Adresse E-mail
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@boutiquina.sn"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Mot de Passe
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-950 border border-slate-800 rounded-2xl text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-extrabold rounded-2xl text-xs shadow-lg shadow-indigo-950 flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>Se Connecter à l'Espace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Access Buttons */}
          <div className="pt-2 border-t border-slate-800/80 space-y-2">
            <p className="text-[10px] uppercase tracking-wider font-bold text-slate-500 text-center">
              Accès Rapide Démo (1-Clic)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {shops.slice(0, 2).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() =>
                    handleQuickDemoLogin(
                      s.id,
                      `admin@${s.name.toLowerCase().replace(/\s+/g, '')}.sn`
                    )
                  }
                  className="p-2 bg-slate-950 hover:bg-slate-800/80 border border-slate-800 rounded-xl text-left transition-colors cursor-pointer group"
                >
                  <p className="text-[11px] font-bold text-slate-200 truncate group-hover:text-indigo-300">
                    {s.name}
                  </p>
                  <p className="text-[9px] text-slate-500 capitalize">{s.category}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Create New Shop Prompt */}
          <div className="pt-2 border-t border-slate-800 text-center space-y-2">
            <p className="text-xs text-slate-400">Nouveau sur BoutiquiNa ?</p>
            <button
              type="button"
              onClick={openOnboarding}
              className="w-full py-2.5 px-4 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Créer ma Première Boutique (Onboarding)</span>
            </button>
          </div>
        </div>

        {/* Security Footer */}
        <div className="flex items-center justify-center gap-2 text-slate-500 text-[11px]">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Données isolées & sécurisées • Cryptage 256-bit</span>
        </div>
      </div>
    </div>
  );
};
