// Login.js
import React, { useState } from 'react';
import { supabase } from './supabaseClient';
import { Lock, User, CloudLightning } from 'lucide-react';

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState(null);

  const gererConnexion = async (e) => {
    e.preventDefault();
    setChargement(true);
    setErreur(null);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: password,
    });

    if (error) {
      setErreur("Identifiants incorrects. Veuillez réessayer.");
      setChargement(false);
    } else if (data.session) {
      onLoginSuccess(data.session.user);
    }
  };

  return (
    // Ce conteneur externe centre la maquette verticalement et horizontalement sur l'écran
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 antialiased">
      
      {/* Ton conteneur Maquette Smartphone */}
      <div className="w-full max-w-md h-[850px] bg-gray-50 flex flex-col justify-between p-6 rounded-[32px] shadow-2xl border border-gray-200 font-sans relative overflow-hidden text-gray-800">
        
        {/* Haut de page / Branding */}
        <div className="flex flex-col items-center text-center mt-16 space-y-4">
          <div className="w-20 h-20 bg-gradient-to-tr from-blue-600 to-blue-800 rounded-3xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <CloudLightning className="w-10 h-10 text-white" />
          </div>
          <div>
            <br></br>
            <h1 class="main-title" > 
                    ETS ELH  <span class="highlight">MAHAMANE MAHAMADOU</span>
                </h1>
                <br></br>
           <h2 ></h2>
            <p className="text-xs text-gray-400 font-medium mt-1">Gestion de stock & caisse en nuage</p>
                    </div>
        </div>

        {/* Formulaire de connexion */}
        <form onSubmit={gererConnexion} className="space-y-4 my-auto w-full max-w-xs mx-auto">
          {erreur && (
            <div className="bg-red-50 border border-red-150 p-3 rounded-xl text-center text-xs font-bold text-red-600 animate-pulse">
              {erreur}
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">Identifiant / Email</label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              <input 
                type="email" 
                required
                placeholder="vendeur@boutiquina.com" 
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium shadow-sm transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider ml-1">Mot de passe</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium shadow-sm transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={chargement}
            className="w-full bg-gradient-to-r from-blue-700 to-blue-900 text-white font-bold py-3.5 rounded-2xl text-sm shadow-md shadow-blue-900/20 active:scale-[0.99] transition-all disabled:opacity-50 mt-2"
          >
            {chargement ? "Connexion sécurisée..." : "Se connecter"}
          </button>
        </form>

        {/* Bas de page / Sécurité */}
        <div className="text-center text-[10px] text-gray-400 font-medium pb-4">
          🔒 Connexion chiffrée de bout en bout
        </div>
      </div>

    </div>
  );
}