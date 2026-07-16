import React, { useState } from 'react';
import { supabase } from './supabaseClient';
import { Lock, Mail, Eye, EyeOff } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [chargement, setChargement] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const gererConnexion = async (e) => {
    e.preventDefault();
    setChargement(true);
    setMessage({ type: '', text: '' });

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) {
      setMessage({ type: 'erreur', text: "Identifiants incorrects. Vérifie ton e-mail ou mot de passe." });
    } else {
      setMessage({ type: 'succes', text: "Connexion réussie ! Redirection..." });
      setTimeout(() => {
        onLoginSuccess(data.user);
      }, 1000);
    }
    setChargement(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 antialiased">
      {/* Conteneur Format Smartphone */}
      <div className="w-full max-w-md bg-gradient-to-b from-blue-900 to-blue-800 rounded-[32px] shadow-2xl overflow-hidden border border-gray-200 flex flex-col justify-between p-8 min-h-[700px] text-white">
        
        {/* En-tête / Logo */}
        <div className="text-center mt-6">
          <div className="bg-white/10 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-md shadow-inner border border-white/20 animate-pulse">
            <span className="text-4xl">☁️</span>
          </div>
          <h1 className="text-3xl font-black tracking-tight">BoutiquiNa</h1>
          <p className="text-blue-200 text-xs mt-1 uppercase tracking-widest font-semibold opacity-80">Pièces détachées</p>
        </div>

        {/* Formulaire Blanc type Carte */}
        <div className="bg-white rounded-3xl p-6 shadow-xl text-gray-800 my-auto border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-5 text-center">Connexion Vendeur</h2>

          {message.text && (
            <div className={`p-3 rounded-xl text-xs font-semibold mb-4 text-center ${
              message.type === 'erreur' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'
            }`}>
              {message.text}
            </div>
          )}

          <form onSubmit={gererConnexion} className="space-y-4">
            {/* E-mail */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Adresse E-mail</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                <input 
                  type="email" 
                  required
                  placeholder="vendeur@boutiquina.com" 
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white text-sm transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Mot de passe */}
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Mot de passe</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  required
                  placeholder="••••••••" 
                  className="w-full pl-10 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white text-sm transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Bouton */}
            <button 
              type="submit"
              disabled={chargement}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 text-center mt-4 active:scale-[0.98] transition-all disabled:opacity-50 text-sm"
            >
              {chargement ? "Vérification..." : "Se connecter"}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-[11px] text-blue-200/50 mb-2">
          © 2026 BoutiquiNa. Tous droits réservés.
        </p>
      </div>
    </div>
  );
}