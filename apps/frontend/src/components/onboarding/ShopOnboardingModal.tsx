import React, { useState } from 'react';
import {
  Store,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Check,
  X,
  Building2,
  Globe,
  DollarSign,
  Shirt,
  Smartphone,
  ShoppingBag,
  Wrench,
  CheckCircle2,
  PackageCheck,
  ShieldCheck,
  Palette,
  LayoutGrid,
  FileText,
  Clock,
  Gift,
  HelpCircle,
  AlertCircle,
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { shopCategoryOptions } from '../../data/shopTemplates';
import { ShopCategory, OnboardingFormState } from '../../types/shop';

export const ShopOnboardingModal: React.FC = () => {
  const { isOnboardingOpen, closeOnboarding, createShop } = useShop();

  const [step, setStep] = useState<number>(1);
  const [showTermsModal, setShowTermsModal] = useState<boolean>(false);
  const [formData, setFormData] = useState<OnboardingFormState>({
    name: '',
    slogan: '',
    category: 'mode',
    currency: 'FCFA',
    country: 'Sénégal',
    city: 'Dakar',
    phone: '',
    email: '',
    address: '',
    taxRate: 18,
    themeColor: 'indigo',
    generateSampleCatalog: true,
    acceptedTerms: false,
  });

  if (!isOnboardingOpen) return null;

  const handleNextStep = () => {
    if (step === 1 && !formData.name.trim()) {
      alert('Veuillez saisir le nom de votre boutique.');
      return;
    }
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    if (!formData.acceptedTerms) {
      alert('Veuillez accepter les règles et conditions d’utilisation pour démarrer votre essai gratuit.');
      return;
    }
    createShop(formData);
    // Reset wizard
    setStep(1);
    setFormData({
      name: '',
      slogan: '',
      category: 'mode',
      currency: 'FCFA',
      country: 'Sénégal',
      city: 'Dakar',
      phone: '',
      email: '',
      address: '',
      taxRate: 18,
      themeColor: 'indigo',
      generateSampleCatalog: true,
      acceptedTerms: false,
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      {/* Terms & Conditions Full Modal Overlay */}
      {showTermsModal && (
        <div className="fixed inset-0 z-60 bg-slate-950/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 text-slate-200 rounded-3xl max-w-xl w-full p-6 space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowTermsModal(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <FileText className="w-6 h-6 text-indigo-400" />
              <h3 className="text-lg font-bold text-white">
                Règles & Conditions Générales d'Utilisation (CGU)
              </h3>
            </div>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-3">
              <p className="font-semibold text-emerald-400">
                1. Offre d'Essai Gratuit de 14 Jours
              </p>
              <p>
                Toute nouvelle création de boutique bénéficie d'un accès intégral et sans restriction pendant une période d'essai de 14 jours consécutifs, sans obligation de saisir une carte bancaire.
              </p>

              <p className="font-semibold text-indigo-400">
                2. Protection des Données & Confidentialité
              </p>
              <p>
                Vos données de ventes, clients et inventaires demeurent votre propriété exclusive. BoutiquiNa applique une étanchéité stricte (isolation multi-tenant) entre chaque boutique.
              </p>

              <p className="font-semibold text-indigo-400">
                3. Responsabilité & Usage Conforme
              </p>
              <p>
                L'utilisateur s'engage à utiliser la plateforme dans le respect des lois commerciales en vigueur. Il est interdit d'enregistrer des transactions frauduleuses ou illégales.
              </p>

              <p className="font-semibold text-indigo-400">
                4. Fin d'Essai & Tarification
              </p>
              <p>
                À l'issue des 14 jours, vous pourrez souscrire au plan Pro SaaS (25 000 FCFA/mois) pour conserver le service actif, ou exporter l'intégralité de vos états financiers et catalogues sans aucun frais.
              </p>
            </div>
            <button
              onClick={() => {
                setFormData((prev) => ({ ...prev, acceptedTerms: true }));
                setShowTermsModal(false);
              }}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              J'ai lu et j'accepte les conditions
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col my-8">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 p-6 text-white relative">
          <button
            onClick={closeOnboarding}
            className="absolute top-4 right-4 p-1.5 text-indigo-200 hover:text-white rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/30 border border-indigo-400/30 flex items-center justify-center text-emerald-400 font-bold shadow-inner shrink-0">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full bg-indigo-500/40 text-indigo-200 border border-indigo-400/20 font-semibold">
                  BoutiquiNa SaaS Multi-Tenant
                </span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 flex items-center gap-1">
                  <Gift className="w-3 h-3 text-emerald-400" />
                  Essai Gratuit 14 Jours
                </span>
              </div>
              <h2 className="text-xl font-extrabold tracking-tight mt-0.5">
                Créer & Générer votre Espace Boutique
              </h2>
            </div>
          </div>

          {/* Wizard Step Indicator */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10 text-xs">
            {[
              { num: 1, label: 'Identité' },
              { num: 2, label: 'Finances' },
              { num: 3, label: 'Catalogue' },
              { num: 4, label: 'Essai & CGU' },
            ].map((s) => (
              <div key={s.num} className="flex items-center gap-2">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                    step >= s.num
                      ? 'bg-emerald-400 text-slate-950 shadow-xs'
                      : 'bg-white/10 text-slate-300'
                  }`}
                >
                  {step > s.num ? <Check className="w-3.5 h-3.5" /> : s.num}
                </div>
                <span className={`font-semibold hidden sm:inline ${step >= s.num ? 'text-white' : 'text-slate-400'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 flex-1">
          {/* STEP 1: Identification & Business Category */}
          {step === 1 && (
            <div className="space-y-5 animate-fadeIn">
              {/* 14 Days Free Banner */}
              <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-600 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="text-xs">
                  <p className="font-black text-emerald-900 flex items-center gap-1.5">
                    14 Jours d'Essai Offerts • Sans Carte Bancaire
                  </p>
                  <p className="text-emerald-700 mt-0.5">
                    Accédez immédiatement à l'ensemble des modules : gestion des stocks, caisse POS, facturation et analytics.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-indigo-600" />
                  Informations Générales
                </h3>
                <p className="text-xs text-slate-500">
                  Saisissez le nom de votre établissement et choisissez votre secteur commercial.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nom de votre boutique *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="ex: Dakar Mode Prestige, Supermarché Al-Baraka, TechHub..."
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Slogan ou courte description
                  </label>
                  <input
                    type="text"
                    placeholder="ex: Vente de vêtements de luxe & prêt-à-porter"
                    value={formData.slogan}
                    onChange={(e) => setFormData({ ...formData, slogan: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Secteur d'activité principal *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {shopCategoryOptions.map((opt) => {
                      const isSelected = formData.category === opt.id;
                      return (
                        <div
                          key={opt.id}
                          onClick={() => setFormData({ ...formData, category: opt.id as ShopCategory })}
                          className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start gap-3 ${
                            isSelected
                              ? 'bg-indigo-50/80 border-indigo-600 text-indigo-950 shadow-2xs ring-1 ring-indigo-500'
                              : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                              isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                            }`}
                          >
                            <LayoutGrid className="w-5 h-5" />
                          </div>
                          <div>
                            <p className="font-bold text-xs text-slate-900">{opt.label}</p>
                            <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                              {opt.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Location, Currency & Taxes */}
          {step === 2 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-indigo-600" />
                  Localisation & Configuration Financière
                </h3>
                <p className="text-xs text-slate-500">
                  Définissez la monnaie de facturation, la ville et le taux de taxe applicable.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Monnaie *</label>
                  <select
                    value={formData.currency}
                    onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  >
                    <option value="FCFA">FCFA (Franc CFA - UEMOA/CEMAC)</option>
                    <option value="EUR">EUR (€ - Euro)</option>
                    <option value="USD">USD ($ - Dollar)</option>
                    <option value="GNF">GNF (Franc Guinéen)</option>
                    <option value="MAD">MAD (Dirham Marocain)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Taux TVA (%)</label>
                  <input
                    type="number"
                    value={formData.taxRate}
                    onChange={(e) => setFormData({ ...formData, taxRate: Number(e.target.value) })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Pays</label>
                  <input
                    type="text"
                    placeholder="Sénégal, Côte d'Ivoire, Mali..."
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Ville</label>
                  <input
                    type="text"
                    placeholder="Dakar, Abidjan, Bamako..."
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Adresse physique (Optionnel)
                  </label>
                  <input
                    type="text"
                    placeholder="ex: Rue 14 x Boulevard du Général de Gaulle"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Catalog Generation & Theme */}
          {step === 3 && (
            <div className="space-y-5 animate-fadeIn">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  Génération du Catalogue & Apparence
                </h3>
                <p className="text-xs text-slate-500">
                  Préparez un environnement pré-configuré adapté à vos besoins.
                </p>
              </div>

              <div className="p-4 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.generateSampleCatalog}
                    onChange={(e) =>
                      setFormData({ ...formData, generateSampleCatalog: e.target.checked })
                    }
                    className="w-5 h-5 accent-indigo-600 rounded mt-0.5 cursor-pointer"
                  />
                  <div>
                    <span className="font-bold text-sm text-indigo-950 block">
                      Générer un catalogue de démonstration initial
                    </span>
                    <span className="text-xs text-indigo-700 block mt-0.5">
                      Pré-remplit instantanément des articles de référence correspondant à votre secteur (
                      <strong className="capitalize">{formData.category}</strong>). Vous pourrez tout modifier ou supprimer à tout moment.
                    </span>
                  </div>
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Couleur d'accentuation de l'Espace
                </label>
                <div className="flex items-center gap-3">
                  {[
                    { id: 'indigo', bg: 'bg-indigo-600', name: 'Violet Indigo' },
                    { id: 'blue', bg: 'bg-blue-600', name: 'Bleu Royal' },
                    { id: 'emerald', bg: 'bg-emerald-600', name: 'Vert Émeraude' },
                    { id: 'purple', bg: 'bg-purple-600', name: 'Pourpre' },
                    { id: 'amber', bg: 'bg-amber-600', name: 'Ambre Gold' },
                  ].map((color) => (
                    <button
                      key={color.id}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, themeColor: color.id as any })
                      }
                      className={`w-10 h-10 rounded-2xl ${color.bg} transition-all flex items-center justify-center text-white cursor-pointer ${
                        formData.themeColor === color.id
                          ? 'ring-4 ring-slate-950/20 scale-110 shadow-md'
                          : 'opacity-70 hover:opacity-100'
                      }`}
                      title={color.name}
                    >
                      {formData.themeColor === color.id && <Check className="w-5 h-5" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Summary, Trial Info & Terms Acceptance */}
          {step === 4 && (
            <div className="space-y-5 animate-fadeIn">
              <div className="text-center py-1">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-inner">
                  <Gift className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-extrabold text-slate-900">
                  Lancement de votre Période d'Essai (14 Jours)
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Votre espace boutique sera prêt instantanément. L'essai gratuit débutera aujourd'hui et se terminera le{' '}
                  <strong>
                    {new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('fr-FR')}
                  </strong>.
                </p>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2 text-xs text-slate-700">
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500 font-medium">Boutique:</span>
                  <span className="font-bold text-slate-900 text-sm">{formData.name}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500 font-medium">Secteur:</span>
                  <span className="font-semibold text-indigo-700 capitalize">{formData.category}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/60">
                  <span className="text-slate-500 font-medium">Monnaie & Emplacement:</span>
                  <span className="font-semibold text-slate-900">
                    {formData.currency} • {formData.city}, {formData.country}
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500 font-medium">Formule après essai:</span>
                  <span className="font-bold text-emerald-700">Plan Pro SaaS (25 000 FCFA/mois)</span>
                </div>
              </div>

              {/* MANDATORY TERMS CHECKBOX & RULES */}
              <div className="p-4 bg-slate-900 text-slate-200 rounded-2xl border border-slate-800 space-y-3">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.acceptedTerms}
                    onChange={(e) => setFormData({ ...formData, acceptedTerms: e.target.checked })}
                    className="w-5 h-5 accent-emerald-500 rounded mt-0.5 cursor-pointer"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-white block">
                      J'accepte les Règles & Conditions Générales d'Utilisation (CGU)
                    </span>
                    <span className="text-slate-400 block mt-0.5">
                      En cochant cette case, vous confirmez accepter les conditions de service SaaS, le traitement sécurisé de vos données et le lancement de votre essai gratuit de 14 jours.{' '}
                      <button
                        type="button"
                        onClick={() => setShowTermsModal(true)}
                        className="text-indigo-400 hover:underline font-bold cursor-pointer"
                      >
                        Consulter les CGU complets
                      </button>
                    </span>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Navigation Controls Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-2xl text-xs font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Précédent
              </button>
            ) : (
              <div></div>
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs font-bold shadow-md cursor-pointer transition-all"
              >
                Continuer
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!formData.acceptedTerms}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-extrabold shadow-lg transition-all ${
                  formData.acceptedTerms
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer animate-pulse'
                    : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                Démarrer mon Essai Gratuit (14j)
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

