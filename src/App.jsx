import React, { useState, useEffect } from 'react';
import { 
  Plus, Minus, ShoppingCart, Search, Scan, RefreshCw, LogOut, 
  User, Users, UserPlus, Home, Package, Menu, BarChart2, 
  FolderPlus, ChevronDown, ChevronUp, Edit2, Trash2, Check, XCircle,
  TrendingUp, AlertTriangle, ArrowRight, HelpCircle
} from 'lucide-react';
import { supabase } from './supabaseClient'; // On importe notre connexion !
import Login from './Login'; // On importe notre nouvelle page de connexion !

export default function App() {
  const [session, setSession] = useState(null);
  const [ecranActif, setEcranActif] = useState("ACCUEIL"); // ACCUEIL, VENTES, PRODUITS, CLIENTS, RAPPORTS
  const [catalogue, setCatalogue] = useState([]);
  const [panier, setPanier] = useState([]);
  const [recherche, setRecherche] = useState("");
  const [rechercheProduitStock, setRechercheProduitStock] = useState(""); // Recherche spécifique au stock
  const [chargement, setChargement] = useState(true);
  const [categories, setCategories] = useState([]);
  const [categorieActive, setCategorieActive] = useState("TOUS");
  const [catActiveStock, setCatActiveStock] = useState("TOUS"); // Filtre de catégorie spécifique au stock
  
  // États anti-double clic et chargement
  const [enCoursEnregistrement, setEnCoursEnregistrement] = useState(false);
  const [ouvrirAjoutCategorie, setOuvrirAjoutCategorie] = useState(false);
  const [ouvrirAjoutProduit, setOuvrirAjoutProduit] = useState(false);
  const [nouvelleCategorieNom, setNouvelleCategorieNom] = useState("");

  // États pour les clients
  const [clients, setClients] = useState([]);
  const [clientSelectionne, setClientSelectionne] = useState("");
  const [modePaiement, setModePaiement] = useState("ESPECES");
  const [remise, setRemise] = useState(0);
  
  // États pour les options B, C et Option 2 (Rapports améliorés)
  const [statsJour, setStatsJour] = useState({ chiffreAffaires: 0, nbVentes: 0, articlesVendus: 0, benefice: 0 });
  const [ventesDuJour, setVentesDuJour] = useState([]);
  const [repartitionPaiements, setRepartitionPaiements] = useState({ ESPECES: 0, MOBILE_MONEY: 0, CREDIT: 0 });
  const [produitEnEdition, setProduitEnEdition] = useState(null);
  const [editPrixVente, setEditPrixVente] = useState("");
  
  // États pour créer un nouveau client
  const [nouveauNom, setNouveauNom] = useState("");
  const [nouveauTelephone, setNouveauTelephone] = useState("");

  // États pour le remboursement de dette (Option 1)
  const [clientEnRemboursement, setClientEnRemboursement] = useState(null);
  const [montantRemboursement, setMontantRemboursement] = useState("");

  // 1. Vérifier si un utilisateur est déjà connecté au démarrage
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // 2. Charger toutes les données initiales si connecté
  useEffect(() => {
    if (session) {
      recupererProduits();
      recupererCategories();
      recupererClients();
      chargerRapportsDuJour();
    }
  }, [session, ecranActif]);

  const recupererProduits = async () => {
    setChargement(true);
    const { data, error } = await supabase
      .from('produits')
      .select('*')
      .order('nom');
    
    if (error) {
      console.error("Erreur lors de la récupération :", error.message);
    } else {
      setCatalogue(data || []);
    }
    setChargement(false);
  };

  const recupererCategories = async () => {
    const { data } = await supabase.from('categories').select('*').order('nom');
    setCategories(data || []);
  };

  const recupererClients = async () => {
    const { data } = await supabase.from('clients').select('*').order('nom');
    setClients(data || []);
  };

  // ✅ CHARGEMENT DYNAMIQUE DES RAPPORTS, GRAPHIQUE ET HISTORIQUE DU JOUR (OPTION 2)
  const chargerRapportsDuJour = async () => {
    try {
      const aujourdhui = new Date().toISOString().split('T')[0];
      
      // Récupérer les ventes du jour triées par date (récente en premier)
      const { data: ventesToday, error: vError } = await supabase
        .from('ventes')
        .select('*, clients(nom)')
        .gte('cree_le', `${aujourdhui}T00:00:00Z`)
        .order('cree_le', { ascending: false });

      if (vError) throw vError;

      const totalCA = (ventesToday || []).reduce((sum, v) => sum + Number(v.montant_total), 0);
      const nombreVentes = (ventesToday || []).length;

      // Calcul de la répartition pour le mini-graphique
      const répartition = { ESPECES: 0, MOBILE_MONEY: 0, CREDIT: 0 };
      (ventesToday || []).forEach(v => {
        if (répartition[v.mode_paiement] !== undefined) {
          répartition[v.mode_paiement] += Number(v.montant_total);
        }
      });

      let totalArticles = 0;
      let beneficeEstime = 0;

      if (ventesToday && ventesToday.length > 0) {
        const listeIdsVentes = ventesToday.map(v => v.id);
        const { data: lignesToday } = await supabase
          .from('lignes_vente')
          .select('quantite, prix_unitaire, produit_id, produits(prix_achat)')
          .in('vente_id', listeIdsVentes);
        
        if (lignesToday) {
          totalArticles = lignesToday.reduce((sum, l) => sum + Number(l.quantite), 0);
          
          // Calcul du bénéfice théorique : (Prix Vente - Prix Achat) * Quantité
          beneficeEstime = lignesToday.reduce((sum, l) => {
            const pAchat = l.produits ? Number(l.produits.prix_achat) : 0;
            const gain = Number(l.prix_unitaire) - pAchat;
            return sum + (gain * Number(l.quantite));
          }, 0);
        }
      }

      setStatsJour({ 
        chiffreAffaires: totalCA, 
        nbVentes: nombreVentes, 
        articlesVendus: totalArticles, 
        benefice: beneficeEstime 
      });
      setVentesDuJour(ventesToday || []);
      setRepartitionPaiements(répartition);
    } catch (err) {
      console.error("Erreur rapports :", err.message);
    }
  };

  // ✅ ANNULATION D'UNE VENTE AVEC RESTAURATION DES STOCKS (OPTION 2)
  const annulerVente = async (venteId) => {
    if (!window.confirm("⚠️ Voulez-vous vraiment annuler cette vente ? Cela va restituer les stocks et supprimer la transaction.")) return;

    try {
      // 1. Récupérer les lignes de la vente pour connaître les quantités à restituer
      const { data: lignes, error: lError } = await supabase
        .from('lignes_vente')
        .select('produit_id, quantite')
        .eq('vente_id', venteId);

      if (lError) throw lError;

      // 2. Mettre à jour les stocks de chaque produit en base de données
      for (const ligne of lignes) {
        const produitActuel = catalogue.find(p => String(p.id) === String(ligne.produit_id));
        if (produitActuel) {
          const nouveauStock = produitActuel.quantite_stock + ligne.quantite;
          
          // Mise à jour en BDD
          const { error: stockError } = await supabase
            .from('produits')
            .update({ quantite_stock: nouveauStock })
            .eq('id', ligne.produit_id);

          if (stockError) throw stockError;
        }
      }

      // 3. Supprimer la vente (les lignes de vente associées se suppriment en cascade via la BDD)
      const { error: deleteError } = await supabase
        .from('ventes')
        .delete()
        .eq('id', venteId);

      if (deleteError) throw deleteError;

      alert("🎉 Vente annulée et stocks restitués !");
      
      // Actualiser les données globales
      await recupererProduits();
      await recupererClients();
      await chargerRapportsDuJour();

    } catch (error) {
      alert("Erreur lors de l'annulation : " + error.message);
    }
  };

  const enregistrerModificationPrix = async (id) => {
    if (!editPrixVente || isNaN(editPrixVente)) return;
    setCatalogue(prev => prev.map(p => String(p.id) === String(id) ? { ...p, prix_vente: Number(editPrixVente) } : p));
    setProduitEnEdition(null);

    try {
      const { error } = await supabase.from('produits').update({ prix_vente: Number(editPrixVente) }).eq('id', id);
      if (error) throw error;
    } catch (error) {
      alert("Erreur modification prix : " + error.message);
      await recupererProduits();
    }
  };

  const supprimerProduit = async (id, nom) => {
    if (!window.confirm(`Voulez-vous vraiment supprimer définitivement "${nom}" ?`)) return;
    setCatalogue(prev => prev.filter(p => String(p.id) !== String(id)));

    try {
      const { error } = await supabase.from('produits').delete().eq('id', id);
      if (error) throw error;
      alert("Produit supprimé !");
    } catch (error) {
      alert("Erreur de suppression : " + error.message);
      await recupererProduits();
    }
  };

  const ajusterStockDirect = async (id, quantiteActuelle, changement) => {
    const nouvelleQuantite = Math.max(0, quantiteActuelle + changement);
    
    setCatalogue(prev => prev.map(p => String(p.id) === String(id) ? { ...p, quantite_stock: nouvelleQuantite } : p));

    try {
      const { error } = await supabase
        .from('produits')
        .update({ quantite_stock: nouvelleQuantite })
        .eq('id', id);

      if (error) throw error;
    } catch (error) {
      alert("Erreur lors de la mise à jour du stock : " + error.message);
      await recupererProduits();
    }
  };

  const ajouterCategorie = async (e) => {
    e.preventDefault();
    if (!nouvelleCategorieNom.trim()) return;

    try {
      const { error } = await supabase
        .from('categories')
        .insert([{ nom: nouvelleCategorieNom.trim() }]);

      if (error) throw error;

      alert("Nouvelle catégorie ajoutée avec succès !");
      setNouvelleCategorieNom("");
      setOuvrirAjoutCategorie(false);
      await recupererCategories();
    } catch (error) {
      alert("Erreur lors de l'ajout : " + error.message);
    }
  };

  const ajouterClient = async (e) => {
    e.preventDefault();
    if (!nouveauNom.trim()) return;

    try {
      const { error } = await supabase
        .from('clients')
        .insert([{ nom: nouveauNom, telephone: nouveauTelephone, montant_dette: 0 }]);

      if (error) throw error;

      alert("Client ajouté avec succès !");
      setNouveauNom("");
      setNouveauTelephone("");
      await recupererClients();
    } catch (error) {
      alert("Erreur lors de la création : " + error.message);
    }
  };

  const enregistrerRemboursement = async (clientId, detteActuelle) => {
    const montant = Number(montantRemboursement);
    if (!montant || isNaN(montant) || montant <= 0) {
      alert("Veuillez entrer un montant valide.");
      return;
    }

    if (montant > detteActuelle) {
      alert(`⚠️ Le montant du remboursement (${montant} F) dépasse la dette actuelle (${detteActuelle} F).`);
      return;
    }

    const nouvelleDette = Math.max(0, detteActuelle - montant);

    setClients(prev => prev.map(c => String(c.id) === String(clientId) ? { ...c, montant_dette: nouvelleDette } : c));
    setClientEnRemboursement(null);
    setMontantRemboursement("");

    try {
      const { error } = await supabase
        .from('clients')
        .update({ montant_dette: nouvelleDette })
        .eq('id', clientId);

      if (error) throw error;
      alert("Dette mise à jour avec succès !");
    } catch (error) {
      alert("Erreur de mise à jour de la dette : " + error.message);
      await recupererClients();
    }
  };

  const ajouterAuPanier = (produit) => {
    if (!produit || !produit.id) return;
    setPanier((panierActuel) => {
      const index = panierActuel.findIndex(item => String(item.id) === String(produit.id));
      if (index !== -1) {
        const nouveauPanier = [...panierActuel];
        nouveauPanier[index] = {
          ...nouveauPanier[index],
          quantite: nouveauPanier[index].quantite + 1
        };
        return nouveauPanier;
      }
      return [...panierActuel, { ...produit, quantite: 1 }];
    });
  };

  const modifierQuantite = (id, nouvelleQuantite) => {
    if (nouvelleQuantite <= 0) {
      setPanier(prev => prev.filter(item => String(item.id) !== String(id)));
      return;
    }
    setPanier(prev => prev.map(item => String(item.id) === String(id) ? { ...item, quantite: nouvelleQuantite } : item));
  };

  const sousTotal = panier.reduce((sum, item) => sum + (Number(item.prix_vente) * item.quantite), 0);
  const totalFinal = Math.max(0, sousTotal - Number(remise));

  const validerVente = async () => {
    if (panier.length === 0 || enCoursEnregistrement) return;

    setEnCoursEnregistrement(true);

    // 1. Vérification des stocks disponibles
    for (const item of panier) {
      const produitReel = catalogue.find(p => String(p.id) === String(item.id));
      if (produitReel && item.quantite > produitReel.quantite_stock) {
        alert(`⚠️ Stock insuffisant pour "${item.nom}". Disponible : ${produitReel.quantite_stock}, Demandé : ${item.quantite}`);
        setEnCoursEnregistrement(false);
        return;
      }
    }

    try {
      const refVente = `REF-${Date.now()}`;

      // 2. Insertion de la vente principale
      const { data: venteData, error: venteError } = await supabase
        .from('ventes')
        .insert([
          {
            reference: refVente,
            montant_total: totalFinal,
            mode_paiement: modePaiement,
            client_id: clientSelectionne || null,
            montant_remise: Number(remise)
          }
        ])
        .select();

      if (venteError) throw venteError;
      const venteId = venteData[0].id;

      // 3. Insertion des lignes de vente
      const lignes = panier.map(item => ({
        vente_id: venteId,
        produit_id: item.id,
        quantite: parseInt(item.quantite, 10),
        prix_unitaire: Number(item.prix_vente)
      }));

      const { error: lignesError } = await supabase
        .from('lignes_vente')
        .insert(lignes);

      if (lignesError) throw lignesError;

      // 4. 🔥 MISE À JOUR DU STOCK DANS SUPABASE (Étape manquante)
      for (const item of panier) {
        const produitReel = catalogue.find(p => String(p.id) === String(item.id));
        if (produitReel) {
          const nouveauStock = Math.max(0, produitReel.quantite_stock - item.quantite);
          const { error: stockError } = await supabase
            .from('produits')
            .update({ quantite_stock: nouveauStock })
            .eq('id', item.id);

          if (stockError) throw stockError;
        }
      }

      // 5. Gestion de la dette client si vente à crédit
      if (modePaiement === 'CREDIT' && clientSelectionne) {
        const clientConcerne = clients.find(c => String(c.id) === String(clientSelectionne));
        if (clientConcerne) {
          const nouvelleDette = Number(clientConcerne.montant_dette) + totalFinal;
          await supabase
            .from('clients')
            .update({ montant_dette: nouvelleDette })
            .eq('id', clientSelectionne);
        }
      }

      // 6. Réinitialisation des états locaux
      setPanier([]);
      setClientSelectionne("");
      setModePaiement("ESPECES");
      setRemise(0);

      alert("🎉 Vente enregistrée avec succès !");
      
      // 7. Synchronisation globale avec Supabase
      await recupererProduits();
      await recupererClients();
      await chargerRapportsDuJour();

    } catch (error) {
      console.error("Erreur lors de l'enregistrement :", error);
      alert("Erreur lors de l'enregistrement : " + error.message);
    } finally {
      setEnCoursEnregistrement(false);
    }
  };

  const gererDeconnexion = async () => {
    await supabase.auth.signOut();
    setPanier([]);
  };

  // Calculs pour l'accueil (Maquette 1)
  const articlesHorsStock = catalogue.filter(p => p.quantite_stock === 0).length;
  const articlesStockFaible = catalogue.filter(p => p.quantite_stock > 0 && p.quantite_stock <= 3).length;
  const totalArticlesStock = catalogue.reduce((sum, p) => sum + Number(p.quantite_stock), 0);

  if (!session) {
    return <Login onLoginSuccess={(user) => setSession(true)} />;
  }

  // Calcul du montant max de transaction pour dimensionner le graphique
  const totalGraph = (repartitionPaiements.ESPECES + repartitionPaiements.MOBILE_MONEY + repartitionPaiements.CREDIT) || 1;

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 antialiased">
      <div className="w-full max-w-md h-[850px] bg-gray-50 flex flex-col rounded-[32px] shadow-2xl overflow-hidden border border-gray-200 font-sans relative">
        
        {/* En-tête Premium Global - Dégradé Bleu Roi / Bleu Nuit de la maquette */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white p-5 flex items-center justify-between shadow-md relative z-10">
          <div>
            <h1 className="text-xl font-black tracking-wide">BoutiquiNa ☁️</h1>
            <p className="text-[10px] text-blue-200 uppercase tracking-widest font-semibold">
              {ecranActif === "ACCUEIL" ? "Pièces de rechange" : ecranActif}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {ecranActif === "PRODUITS" && (
              <button 
                onClick={() => setOuvrirAjoutCategorie(!ouvrirAjoutCategorie)} 
                className={`p-2 rounded-xl border transition-all flex items-center gap-1 text-xs font-bold ${ouvrirAjoutCategorie ? 'bg-orange-500 border-orange-400' : 'bg-white/10 border-white/10 hover:bg-white/20'}`}
                title="Ajouter une catégorie"
              >
                <FolderPlus className="w-4 h-4" />
                <span>+ Catégorie</span>
              </button>
            )}
            <button onClick={() => { recupererProduits(); recupererClients(); recupererCategories(); chargerRapportsDuJour(); }} className="hover:rotate-180 transition duration-500 bg-white/10 p-2 rounded-xl">
              <RefreshCw className="w-4 h-4" />
            </button>
            <button onClick={gererDeconnexion} className="text-red-300 hover:text-red-100 bg-red-950/20 p-2 rounded-xl border border-red-500/20 transition-all">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* --- ZONE DÉROULANTE RAPIDE DE CRÉATION DE CATÉGORIE --- */}
        {ecranActif === "PRODUITS" && ouvrirAjoutCategorie && (
          <div className="bg-orange-50 border-b border-orange-200 p-4 shadow-inner relative z-20">
            <form onSubmit={ajouterCategorie} className="flex gap-2">
              <input 
                type="text" 
                placeholder="Nom de la catégorie (ex: Seau, Pièce moto...)" 
                className="flex-1 p-2.5 bg-white border border-orange-300 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-orange-500 font-medium"
                value={nouvelleCategorieNom}
                onChange={(e) => setNouvelleCategorieNom(e.target.value)}
              />
              <button type="submit" className="bg-orange-600 text-white px-4 rounded-xl text-xs font-bold shadow-sm hover:bg-orange-700">
                Créer
              </button>
            </form>
          </div>
        )}

        {/* --- CONTENU DYNAMIQUE SELON L'ÉCRAN --- */}
        <div className="flex-1 flex flex-col overflow-hidden pb-20">
          
          {/* 1. ÉCRAN ACCUEIL */}
          {ecranActif === "ACCUEIL" && (
            <div className="p-4 space-y-4 overflow-y-auto style-scrollbar flex-1">
              <div>
                <h2 className="text-lg font-black text-gray-800">Bonjour, Vendeur 👋</h2>
                <p className="text-[11px] text-gray-400">Voici un aperçu de votre activité aujourd'hui</p>
              </div>

              {/* Ligne stats du jour */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-28 relative overflow-hidden">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Ventes du jour</span>
                    <p className="text-lg font-black text-gray-800 mt-1">{statsJour.chiffreAffaires.toLocaleString('fr-FR')} FCFA</p>
                  </div>
                  <div className="flex items-center text-[10px] font-bold text-green-500 gap-0.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>En direct</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-28 relative overflow-hidden">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Bénéfice du jour</span>
                    <p className="text-lg font-black text-green-600 mt-1">{statsJour.benefice.toLocaleString('fr-FR')} FCFA</p>
                  </div>
                  <div className="text-[10px] font-bold text-green-500 bg-green-50 px-2 py-0.5 rounded-full w-max">
                    estimé
                  </div>
                </div>
              </div>

              {/* Ligne stats du stock */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between h-24">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">Produits en stock</span>
                  <div>
                    <p className="text-2xl font-black text-gray-800">{totalArticlesStock}</p>
                    <p className="text-[10px] text-gray-400">articles au total</p>
                  </div>
                </div>

                <div className="bg-red-50/50 p-4 rounded-2xl border border-red-100 shadow-sm flex flex-col justify-between h-24">
                  <span className="text-[10px] font-bold text-red-700 uppercase tracking-wide flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Ruptures ou Faibles
                  </span>
                  <div>
                    <p className="text-2xl font-black text-red-800">{articlesHorsStock + articlesStockFaible}</p>
                    <p className="text-[10px] text-red-400">à réapprovisionner</p>
                  </div>
                </div>
              </div>

              {/* Mini Guide d'utilisation */}
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl space-y-2">
                <h4 className="text-xs font-black text-blue-900 flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-blue-600" /> Astuce rapide
                </h4>
                <p className="text-[11px] text-blue-850 leading-relaxed font-medium">
                  Rendez-vous dans l'onglet <strong>Caisse</strong> pour scanner ou sélectionner les pièces à vendre. Utilisez le bouton <strong>Stock</strong> pour modifier rapidement vos prix d'achat/vente.
                </p>
              </div>
            </div>
          )}

          {/* 2. ÉCRAN CAISSE / VENTES */}
          {ecranActif === "VENTES" && (
            <div className="flex flex-col h-full overflow-hidden pb-12">
              {/* Barre de Catégories */}
              <div className="flex gap-2 overflow-x-auto p-3 bg-white border-b border-gray-100 no-scrollbar">
                <button 
                  onClick={() => setCategorieActive("TOUS")}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${categorieActive === "TOUS" ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                  Tous les articles
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setCategorieActive(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${categorieActive === cat.id ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                  >
                    {cat.nom}
                  </button>
                ))}
              </div>

              {/* Barre de recherche */}
              <div className="p-4 bg-white border-b border-gray-100 flex gap-2 shadow-sm">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                  <input 
                    type="text" 
                    placeholder="Rechercher un produit..." 
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all"
                    value={recherche}
                    onChange={(e) => setRecherche(e.target.value)}
                  />
                </div>
                <button className="bg-blue-50 text-blue-800 p-2.5 rounded-xl border border-blue-100 active:scale-95 transition-all">
                  <Scan className="w-5 h-5" />
                </button>
              </div>

              {/* Catalogue et Panier */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 style-scrollbar pb-48">
                <div>
                  <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Sélection des articles</h2>
                  <div className="grid grid-cols-1 gap-2">
                    {catalogue
                      .filter(p => categorieActive === "TOUS" || p.categorie_id === categorieActive)
                      .filter(p => p.nom.toLowerCase().includes(recherche.toLowerCase()))
                      .map((prod) => (
                        <button 
                          key={`caisse-prod-${prod.id}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            ajouterAuPanier(prod);
                          }}
                          className="flex justify-between items-center bg-white p-3.5 border border-gray-100 rounded-2xl text-left shadow-sm hover:border-blue-200 transition-all w-full group"
                        >
                          <div>
                            <p className="font-bold text-gray-800 text-sm group-hover:text-blue-700">{prod.nom}</p>
                            <p className="text-[11px] text-gray-400 mt-0.5">Dispo : <span className="font-bold text-gray-600">{prod.quantite_stock}</span></p>
                          </div>
                          <span className="bg-blue-50 text-blue-700 font-extrabold px-3 py-1.5 rounded-xl text-xs border border-blue-100">
                            {Number(prod.prix_vente).toLocaleString('fr-FR')} F
                          </span>
                        </button>
                      ))}
                  </div>
                </div>

                <div className="pt-2">
                  <h2 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Panier Actuel</h2>
                  {panier.length === 0 ? (
                    <p className="text-center text-gray-400 text-xs py-6 bg-white rounded-2xl border border-dashed border-gray-200">Le panier est vide.</p>
                  ) : (
                    <div className="space-y-2">
                      {panier.map((item) => (
                        <div key={`panier-item-${item.id}`} className="flex justify-between items-center bg-white p-3 border border-gray-100 rounded-2xl shadow-sm">
                          <div className="flex-1">
                            <p className="font-bold text-gray-800 text-xs">{item.nom}</p>
                            <p className="text-[11px] text-blue-600 font-bold mt-0.5">{(Number(item.prix_vente) * item.quantite).toLocaleString('fr-FR')} F</p>
                          </div>
                          <div className="flex items-center gap-3 border border-gray-100 rounded-xl p-1 bg-gray-50">
                            <button onClick={() => modifierQuantite(item.id, item.quantite - 1)} className="p-1 bg-white rounded-lg text-gray-500"><Minus className="w-3 h-3" /></button>
                            <span className="font-black text-xs w-4 text-center text-gray-800">{item.quantite}</span>
                            <button onClick={() => ajouterAuPanier(item)} className="p-1 bg-white rounded-lg text-gray-500"><Plus className="w-3 h-3" /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Facturation en bas */}
              <div className="absolute bottom-[76px] left-0 right-0 bg-white border-t border-gray-100 p-4 space-y-3 rounded-t-[28px] shadow-[0_-4px_24px_rgba(0,0,0,0.06)] z-20">
                <div className="space-y-1 px-1 text-xs border-t border-gray-100 pt-2">
                  <div className="flex justify-between text-gray-500">
                    <span>Sous-total</span>
                    <span>{sousTotal.toLocaleString('fr-FR')} F</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-500">
                    <span>Remise (F CFA)</span>
                    <input type="number" placeholder="0" className="w-24 text-right bg-gray-50 border border-gray-200 rounded-lg px-2 py-0.5 text-xs text-red-600 font-bold" value={remise || ''} onChange={(e) => setRemise(Number(e.target.value))} />
                  </div>
                  <div className="flex justify-between items-center text-sm font-black text-gray-800 pt-1 border-t border-dashed border-gray-100">
                    <span className="text-[10px] text-gray-400 uppercase">Total à payer</span>
                    <span className="text-xl text-blue-700">{totalFinal.toLocaleString('fr-FR')} F</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-xl border border-gray-100">
                  <User className="w-4 h-4 text-gray-400 ml-1" />
                  <select 
                    className="flex-1 bg-transparent border-none text-xs text-gray-700 font-medium focus:outline-none"
                    value={clientSelectionne}
                    onChange={(e) => setClientSelectionne(e.target.value)}
                  >
                    <option value="">👤 Client de passage</option>
                    {clients.map(c => (
                      <option key={c.id} value={c.id}>👤 {c.nom} {Number(c.montant_dette) > 0 ? `(Dette: ${c.montant_dette} F)` : ''}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {['ESPECES', 'MOBILE_MONEY', 'CREDIT'].map(m => (
                    <button 
                      key={m}
                      type="button"
                      onClick={() => setModePaiement(m)}
                      className={`py-2 px-1 text-[10px] font-bold rounded-xl border text-center transition-all ${modePaiement === m ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-gray-50 border-gray-200 text-gray-500'}`}
                    >
                      {m === 'ESPECES' ? '💵 Espèces' : m === 'MOBILE_MONEY' ? '📱 Mobile' : '🤝 Crédit'}
                    </button>
                  ))}
                </div>
                
                <button 
                  onClick={validerVente} 
                  disabled={panier.length === 0 || enCoursEnregistrement} 
                  className="w-full bg-blue-600 text-white font-bold py-3 rounded-2xl text-sm disabled:opacity-40"
                >
                  {enCoursEnregistrement ? "Enregistrement en cours..." : "Enregistrer la vente en ligne"}
                </button>
              </div>
            </div>
          )}

          {/* 3. ÉCRAN PRODUITS */}
          {ecranActif === "PRODUITS" && (
            <div className="flex flex-col overflow-hidden h-full">
              
              <div className="bg-white px-4 py-2.5 border-b border-gray-100 flex items-center justify-between">
                <button 
                  onClick={() => setOuvrirAjoutProduit(!ouvrirAjoutProduit)}
                  className="flex items-center gap-1.5 text-xs font-extrabold text-blue-600 bg-blue-50 px-3 py-2 rounded-xl border border-blue-100 hover:bg-blue-100 transition-all"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Nouveau Produit</span>
                  {ouvrirAjoutProduit ? <ChevronUp className="w-3.5 h-3.5 ml-1" /> : <ChevronDown className="w-3.5 h-3.5 ml-1" />}
                </button>
                <span className="text-[11px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">Total : {catalogue.length}</span>
              </div>

              {ouvrirAjoutProduit && (
                <div className="bg-white p-4 border-b border-gray-100 shadow-inner space-y-3">
                  <form onSubmit={async (e) => {
                    e.preventDefault();
                    const nom = e.target.nom.value;
                    const catId = e.target.categorie_id.value;
                    const pAchat = Number(e.target.prix_achat.value);
                    const pVente = Number(e.target.prix_vente.value);
                    const stock = Number(e.target.quantite_stock.value);

                    if (!nom || !catId) return alert("Veuillez remplir le nom et la catégorie");

                    try {
                      const { error } = await supabase
                        .from('produits')
                        .insert([{ nom, categorie_id: catId, prix_achat: pAchat, prix_vente: pVente, quantite_stock: stock }]);
                      
                      if (error) throw error;
                      alert("Produit enregistré avec succès !");
                      e.target.reset();
                      setOuvrirAjoutProduit(false);
                      recupererProduits();
                    } catch (err) {
                      alert("Erreur : " + err.message);
                    }
                  }} className="space-y-2.5">
                    <input name="nom" type="text" placeholder="Nom de l'article (ex: Coca-Cola 33cl)" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-blue-500 focus:outline-none font-medium" />
                    
                    <select name="categorie_id" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-600 focus:ring-1 focus:ring-blue-500 focus:outline-none font-medium">
                      <option value="">Choisir la catégorie</option>
                      {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.nom}</option>)}
                    </select>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">P. Achat</label>
                        <input name="prix_achat" type="number" placeholder="0" className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-center" />
                      </div>
                      <div>
                        <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">P. Vente</label>
                        <input name="prix_vente" type="number" placeholder="0" className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-center font-bold text-blue-600" />
                      </div>
                      <div>
                        <label className="text-[9px] font-bold text-gray-400 uppercase ml-1">Stock Init.</label>
                        <input name="quantite_stock" type="number" placeholder="0" className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-center font-bold text-gray-700" />
                      </div>
                    </div>

                    <button type="submit" className="w-full bg-blue-600 text-white font-bold py-2.5 rounded-xl text-xs shadow-md">
                      Enregistrer l'article
                    </button>
                  </form>
                </div>
              )}

              <div className="p-4 bg-white border-b border-gray-100 flex gap-2 shadow-sm">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3.5" />
                  <input 
                    type="text" 
                    placeholder="Rechercher dans le stock..." 
                    className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-medium transition-all"
                    value={rechercheProduitStock}
                    onChange={(e) => setRechercheProduitStock(e.target.value)}
                  />
                </div>
                <button className="bg-gray-100 text-gray-600 px-3 py-2 rounded-xl border border-gray-200 active:scale-95 text-xs font-bold transition-all">
                  🎛️ Filtre
                </button>
              </div>

              <div className="flex gap-2 overflow-x-auto p-3 bg-white border-b border-gray-100 no-scrollbar">
                <button 
                  onClick={() => setCatActiveStock("TOUS")}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${catActiveStock === "TOUS" ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                >
                  Tous les articles
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setCatActiveStock(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap ${catActiveStock === cat.id ? 'bg-blue-600 text-white shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                  >
                    {cat.nom}
                  </button>
                ))}
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2 style-scrollbar">
                {catalogue.length === 0 ? (
                  <p className="text-center text-xs text-gray-400 py-6">Aucun article enregistré.</p>
                ) : (
                  catalogue
                    .filter(p => catActiveStock === "TOUS" || p.categorie_id === catActiveStock)
                    .filter(p => p.nom.toLowerCase().includes(rechercheProduitStock.toLowerCase()))
                    .map(p => (
                      <div 
                        key={`stock-prod-${p.id}`} 
                        className="bg-white p-3.5 border border-gray-100 rounded-2xl flex flex-col shadow-sm hover:border-blue-100 transition-all gap-2"
                      >
                        <div className="flex justify-between items-center w-full">
                          <div>
                            <p className="font-bold text-xs text-gray-800">{p.nom}</p>
                            <p className="text-[10px] text-gray-400 mt-0.5">
                              Achat : <span className="font-medium text-gray-500">{Number(p.prix_achat).toLocaleString('fr-FR')} F</span>
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5 bg-gray-50 p-1 rounded-xl border border-gray-100">
                              <button 
                                onClick={() => ajusterStockDirect(p.id, p.quantite_stock, -1)} 
                                className="p-1 bg-white rounded-lg text-gray-500 hover:bg-gray-100 shadow-sm"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className={`text-xs font-black px-1 min-w-[20px] text-center ${p.quantite_stock <= 3 ? 'text-red-600' : 'text-gray-700'}`}>
                                {p.quantite_stock}
                              </span>
                              <button 
                                onClick={() => ajusterStockDirect(p.id, p.quantite_stock, 1)} 
                                className="p-1 bg-white rounded-lg text-gray-500 hover:bg-gray-100 shadow-sm"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="font-black text-xs text-blue-700">{Number(p.prix_vente).toLocaleString('fr-FR')} F</p>
                            </div>
                          </div>
                        </div>

                        {/* Liens Edit et Delete */}
                        <div className="flex items-center justify-between border-t border-gray-100 pt-2 w-full">
                          {produitEnEdition === p.id ? (
                            <div className="flex gap-2 items-center w-full">
                              <input 
                                type="number" 
                                className="p-1 text-xs bg-gray-50 border rounded-lg flex-1 focus:outline-none font-medium"
                                value={editPrixVente}
                                onChange={(e) => setEditPrixVente(e.target.value)}
                              />
                              <button onClick={() => enregistrerModificationPrix(p.id)} className="bg-green-600 text-white text-[10px] font-bold px-2 py-1 rounded-lg">OK</button>
                              <button onClick={() => setProduitEnEdition(null)} className="bg-gray-400 text-white text-[10px] font-bold px-2 py-1 rounded-lg">X</button>
                            </div>
                          ) : (
                            <>
                              <button 
                                onClick={() => { setProduitEnEdition(p.id); setEditPrixVente(p.prix_vente); }} 
                                className="text-gray-400 text-[10px] font-bold flex items-center gap-1 hover:text-blue-600"
                              >
                                <Edit2 className="w-3 h-3" /> Modifier Prix
                              </button>
                              <button 
                                onClick={() => supprimerProduit(p.id, p.nom)} 
                                className="text-red-400 text-[10px] font-bold flex items-center gap-1 hover:text-red-600"
                              >
                                <Trash2 className="w-3 h-3" /> Supprimer
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))
                )}
              </div>
            </div>
          )}

          {/* 4. ÉCRAN CLIENTS */}
          {ecranActif === "CLIENTS" && (
            <div className="flex flex-col overflow-hidden h-full">
              <div className="bg-white p-4 border-b border-gray-100 shadow-sm">
                <h3 className="text-xs font-black text-gray-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4 text-blue-600" /> Ajouter un client
                </h3>
                <form onSubmit={ajouterClient} className="flex gap-2">
                  <input type="text" placeholder="Nom..." className="flex-1 p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs" value={nouveauNom} onChange={(e) => setNouveauNom(e.target.value)} />
                  <input type="text" placeholder="Tél..." className="w-24 p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs" value={nouveauTelephone} onChange={(e) => setNouveauTelephone(e.target.value)} />
                  <button type="submit" className="bg-blue-600 text-white px-3 rounded-xl text-xs font-bold">Créer</button>
                </form>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2 style-scrollbar">
                {clients.map((c) => (
                  <div key={`client-${c.id}`} className="flex flex-col bg-white p-4 border border-gray-100 rounded-2xl shadow-sm gap-2">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-bold text-sm text-gray-800">{c.nom}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{c.telephone || "Pas de numéro"}</p>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-black px-3 py-1 rounded-xl border ${Number(c.montant_dette) > 0 ? 'bg-red-50 text-red-700 border-red-100' : 'bg-green-50 text-green-700 border-green-100'}`}>
                          {Number(c.montant_dette).toLocaleString('fr-FR')} F
                        </span>
                        
                        {Number(c.montant_dette) > 0 && clientEnRemboursement !== c.id && (
                          <button 
                            onClick={() => { setClientEnRemboursement(c.id); setMontantRemboursement(""); }}
                            className="bg-blue-50 border border-blue-200 text-blue-700 text-[10px] font-bold px-2.5 py-1 rounded-xl transition-all"
                          >
                            Régler
                          </button>
                        )}
                      </div>
                    </div>

                    {clientEnRemboursement === c.id && (
                      <div className="flex items-center gap-2 mt-1 bg-gray-50 p-2 rounded-xl border border-gray-150 transition-all">
                        <input 
                          type="number" 
                          placeholder="Montant remboursé (F)..." 
                          className="flex-1 p-1.5 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 font-medium"
                          value={montantRemboursement}
                          onChange={(e) => setMontantRemboursement(e.target.value)}
                        />
                        <button 
                          onClick={() => enregistrerRemboursement(c.id, Number(c.montant_dette))}
                          className="p-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 shadow-sm transition-all"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => setClientEnRemboursement(null)}
                          className="p-1.5 bg-gray-400 text-white text-xs font-bold rounded-lg hover:bg-gray-500 shadow-sm transition-all"
                        >
                          X
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. ÉCRAN RAPPORTS AMÉLIORÉS */}
          {ecranActif === "RAPPORTS" && (
            <div className="p-4 space-y-4 flex-1 overflow-y-auto style-scrollbar pb-16">
              
              {/* Carte Chiffre d'Affaires */}
              <div className="bg-gradient-to-r from-blue-700 to-blue-900 text-white p-5 rounded-2xl shadow-sm text-center">
                <h3 className="text-xs font-bold tracking-wider uppercase opacity-70">Chiffre d'Affaires du Jour</h3>
                <p className="text-3xl font-black mt-1">{statsJour.chiffreAffaires.toLocaleString('fr-FR')} F</p>
              </div>

              {/* Statistiques rapides */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Transactions</p>
                  <p className="text-xl font-black text-gray-800">{statsJour.nbVentes}</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm text-center">
                  <p className="text-[10px] font-bold text-gray-400 uppercase">Articles Vendus</p>
                  <p className="text-xl font-black text-blue-600">{statsJour.articlesVendus}</p>
                </div>
              </div>

              {/* Mini-Graphique Répartition Ventes (Pur CSS/HTML) */}
              <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm">
                <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-wider mb-4">Modes de Paiement</h3>
                <div className="space-y-3">
                  {[
                    { label: '💵 Espèces', value: repartitionPaiements.ESPECES, color: 'bg-green-500' },
                    { label: '📱 Mobile Money', value: repartitionPaiements.MOBILE_MONEY, color: 'bg-blue-500' },
                    { label: '🤝 Crédit', value: repartitionPaiements.CREDIT, color: 'bg-red-400' }
                  ].map(m => {
                    const pourcentage = totalGraph > 1 ? Math.min(100, Math.round((m.value / totalGraph) * 100)) : 0;
                    return (
                      <div key={m.label} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-gray-700">
                          <span>{m.label}</span>
                          <span>{m.value.toLocaleString('fr-FR')} F ({pourcentage}%)</span>
                        </div>
                        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                          <div className={`${m.color} h-full transition-all duration-500`} style={{ width: `${pourcentage}%` }}></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Historique du Jour avec option d'Annulation */}
              <div className="space-y-2">
                <h3 className="text-[11px] font-black text-gray-400 uppercase tracking-wider pl-1">Ventes du jour</h3>
                
                {ventesDuJour.length === 0 ? (
                  <p className="text-center text-xs text-gray-400 py-6 bg-white rounded-2xl border border-dashed border-gray-200">Aucune vente enregistrée aujourd'hui.</p>
                ) : (
                  <div className="space-y-2">
                    {ventesDuJour.map((v) => {
                      const heure = new Date(v.cree_le).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                      return (
                        <div key={`vente-${v.id}`} className="bg-white p-3.5 border border-gray-100 rounded-2xl shadow-sm flex items-center justify-between">
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[10px] font-bold text-gray-400">{heure}</span>
                              <span className="text-xs font-black text-gray-800">{Number(v.montant_total).toLocaleString('fr-FR')} F</span>
                            </div>
                            <p className="text-[10px] text-gray-400 truncate max-w-[180px]">
                              {v.reference} • {v.clients ? v.clients.nom : "Passage"}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-lg border ${v.mode_paiement === 'ESPECES' ? 'bg-green-50 text-green-700 border-green-100' : v.mode_paiement === 'MOBILE_MONEY' ? 'bg-blue-50 text-blue-700 border-blue-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                              {v.mode_paiement === 'ESPECES' ? 'Espèces' : v.mode_paiement === 'MOBILE_MONEY' ? 'Mobile' : 'Crédit'}
                            </span>
                            
                            <button 
                              onClick={() => annulerVente(v.id)}
                              className="text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-50 transition-all"
                              title="Annuler cette vente"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

        {/* --- BARRE DE NAVIGATION INFÉRIEURE DE L'APPLICATION --- */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-[72px] px-2 flex justify-around items-center z-30 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] rounded-b-[32px]">
          <button 
            onClick={() => setEcranActif("ACCUEIL")} 
            className={`flex flex-col items-center gap-1 py-2 w-14 transition-all ${ecranActif === "ACCUEIL" ? 'text-blue-700 scale-105 font-black' : 'text-gray-400 font-medium'}`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[9px]">Accueil</span>
          </button>

          <button 
            onClick={() => setEcranActif("VENTES")} 
            className={`flex flex-col items-center gap-1 py-2 w-14 transition-all ${ecranActif === "VENTES" ? 'text-blue-700 scale-105 font-black' : 'text-gray-400 font-medium'}`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-[9px]">Caisse</span>
          </button>

          <button 
            onClick={() => setEcranActif("PRODUITS")} 
            className={`flex flex-col items-center gap-1 py-2 w-14 transition-all ${ecranActif === "PRODUITS" ? 'text-blue-700 scale-105 font-black' : 'text-gray-400 font-medium'}`}
          >
            <Package className="w-5 h-5" />
            <span className="text-[9px]">Stock</span>
          </button>

          <button 
            onClick={() => setEcranActif("CLIENTS")} 
            className={`flex flex-col items-center gap-1 py-2 w-14 transition-all ${ecranActif === "CLIENTS" ? 'text-blue-700 scale-105 font-black' : 'text-gray-400 font-medium'}`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[9px]">Clients</span>
          </button>

          <button 
            onClick={() => setEcranActif("RAPPORTS")} 
            className={`flex flex-col items-center gap-1 py-2 w-14 transition-all ${ecranActif === "RAPPORTS" ? 'text-blue-700 scale-105 font-black' : 'text-gray-400 font-medium'}`}
          >
            <BarChart2 className="w-5 h-5" />
            <span className="text-[9px]">Rapports</span>
          </button>
        </div>

      </div>
    </div>
  );
}