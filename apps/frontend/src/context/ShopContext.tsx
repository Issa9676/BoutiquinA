import React, { createContext, useContext, useState, useEffect } from 'react';
import { Shop, OnboardingFormState } from '../types/shop';
import { defaultInitialShops, sampleProductsByCategory } from '../data/shopTemplates';
import { Product } from '../types/product';
import { mockProducts } from '../data/mockProducts';

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  isSuperAdmin?: boolean;
  avatarUrl?: string;
  shopId?: string;
}

interface ShopContextType {
  currentShop: Shop;
  shops: Shop[];
  setCurrentShop: (shop: Shop) => void;
  isOnboardingOpen: boolean;
  openOnboarding: () => void;
  closeOnboarding: () => void;
  createShop: (data: OnboardingFormState) => Shop;
  formatPrice: (amount: number) => string;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  deleteShop: (shopId: string) => void;

  // Auth & Onboarding Flow
  user: UserProfile | null;
  isAuthenticated: boolean;
  isSuperAdmin: boolean;
  login: (email: string, password?: string, shopId?: string) => boolean;
  loginAsSuperAdmin: () => void;
  logout: () => void;
  hasSeenOnboarding: boolean;

  // SuperAdmin SaaS Operations
  updateShopSubscription: (
    shopId: string,
    status: 'trial' | 'active' | 'expired' | 'suspended',
    plan?: 'Gratuit' | 'Pro SaaS' | 'Enterprise'
  ) => void;
  extendTrial: (shopId: string, days: number) => void;
  toggleShopStatus: (shopId: string) => void;

  // Sidebar Persistent Collapsed State
  isSidebarCollapsed: boolean;
  toggleSidebarCollapsed: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shops, setShops] = useState<Shop[]>(defaultInitialShops);
  const [currentShop, setCurrentShop] = useState<Shop>(defaultInitialShops[0]);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);

  // First time onboarding check
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState<boolean>(() => {
    return localStorage.getItem('boutiquina_has_onboarded') === 'true';
  });

  // Auth user state
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('boutiquina_auth_user');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return null;
      }
    }
    // Default logged-in user if already onboarded
    if (localStorage.getItem('boutiquina_has_onboarded') === 'true') {
      return {
        name: 'Moustapha Diallo',
        email: 'admin@boutiquina.sn',
        role: 'Administrateur SaaS',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      };
    }
    return null;
  });

  const isAuthenticated = user !== null;
  const isSuperAdmin = Boolean(
    user?.isSuperAdmin || user?.role?.toLowerCase().includes('superadmin') || user?.email === 'superadmin@boutiquina.sn'
  );

  // Persistent Sidebar Collapsed state
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    return localStorage.getItem('boutiquina_sidebar_collapsed') === 'true';
  });

  const toggleSidebarCollapsed = () => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem('boutiquina_sidebar_collapsed', String(next));
      return next;
    });
  };

  // Trigger Onboarding on first launch if not onboarded
  useEffect(() => {
    if (!hasSeenOnboarding) {
      setIsOnboardingOpen(true);
    }
  }, [hasSeenOnboarding]);

  // Products state linked to active shop category
  const [productsMap, setProductsMap] = useState<Record<string, Product[]>>({
    'shop-demo-1': sampleProductsByCategory['mode'],
    'shop-demo-2': sampleProductsByCategory['electronique'],
  });

  const activeProducts = productsMap[currentShop.id] || mockProducts;

  const handleSetProducts: React.Dispatch<React.SetStateAction<Product[]>> = (action) => {
    setProductsMap((prev) => {
      const currentList = prev[currentShop.id] || mockProducts;
      const newList = typeof action === 'function' ? action(currentList) : action;
      return {
        ...prev,
        [currentShop.id]: newList,
      };
    });
  };

  const openOnboarding = () => setIsOnboardingOpen(true);
  const closeOnboarding = () => setIsOnboardingOpen(false);

  const createShop = (data: OnboardingFormState): Shop => {
    const newId = `shop-${Date.now()}`;
    const categoryLabel =
      data.category === 'mode'
        ? 'Habillement & Mode'
        : data.category === 'electronique'
        ? 'Électronique & High-Tech'
        : data.category === 'supermarche'
        ? 'Supermarché & Alimentation'
        : data.category === 'cosmetique'
        ? 'Cosmétique & Parfumerie'
        : data.category === 'pieces_auto'
        ? 'Pièces Auto & Quincaillerie'
        : 'Commerce Général';

    const now = new Date();
    const trialEndDateObj = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);
    const trialEndDateStr = trialEndDateObj.toISOString().split('T')[0];

    const newShop: Shop = {
      id: newId,
      name: data.name,
      slogan: data.slogan || 'Commerce & Vente au Détail',
      category: data.category,
      categoryLabel: categoryLabel,
      currency: data.currency || 'FCFA',
      currencySymbol: data.currency || 'FCFA',
      country: data.country || 'Sénégal',
      city: data.city || 'Dakar',
      phone: data.phone || '+221 77 000 00 00',
      email: data.email || `contact@${data.name.toLowerCase().replace(/\s+/g, '')}.com`,
      address: data.address || `${data.city}, ${data.country}`,
      taxRate: data.taxRate || 18,
      themeColor: data.themeColor || 'indigo',
      plan: 'Pro SaaS',
      createdAt: now.toISOString().split('T')[0],
      logoIcon:
        data.category === 'mode'
          ? 'Shirt'
          : data.category === 'electronique'
          ? 'Smartphone'
          : data.category === 'supermarche'
          ? 'ShoppingBag'
          : data.category === 'cosmetique'
          ? 'Sparkles'
          : 'Store',
      subscriptionStatus: 'trial',
      trialDaysLeft: 14,
      trialEndDate: trialEndDateStr,
      monthlyFee: 25000,
      mrr: 0,
      ownerName: data.name,
    };

    setShops((prev) => [newShop, ...prev]);
    setCurrentShop(newShop);

    // Mark as onboarded and create logged in session
    setHasSeenOnboarding(true);
    localStorage.setItem('boutiquina_has_onboarded', 'true');

    const newUser: UserProfile = {
      name: `Gérant - ${data.name}`,
      email: data.email || 'admin@boutiquina.sn',
      role: 'Gérant / Propriétaire (Essai 14j)',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      shopId: newId,
    };
    setUser(newUser);
    localStorage.setItem('boutiquina_auth_user', JSON.stringify(newUser));

    // Initialize products for new shop
    const sampleItems = data.generateSampleCatalog
      ? sampleProductsByCategory[data.category] || sampleProductsByCategory['general']
      : [];

    setProductsMap((prev) => ({
      ...prev,
      [newId]: sampleItems,
    }));

    setIsOnboardingOpen(false);
    return newShop;
  };

  const login = (email: string, password?: string, shopId?: string): boolean => {
    if (email === 'superadmin@boutiquina.sn') {
      loginAsSuperAdmin();
      return true;
    }

    const matchedShop = shops.find((s) => s.id === shopId) || currentShop;
    if (shopId) {
      setCurrentShop(matchedShop);
    }

    const newUser: UserProfile = {
      name: email.split('@')[0].toUpperCase(),
      email: email,
      role: 'Administrateur Boutique',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      shopId: matchedShop.id,
    };

    setUser(newUser);
    localStorage.setItem('boutiquina_auth_user', JSON.stringify(newUser));
    setHasSeenOnboarding(true);
    localStorage.setItem('boutiquina_has_onboarded', 'true');
    return true;
  };

  const loginAsSuperAdmin = () => {
    const superAdminUser: UserProfile = {
      name: 'SuperAdmin SaaS',
      email: 'superadmin@boutiquina.sn',
      role: 'SuperAdmin SaaS Platform Manager',
      isSuperAdmin: true,
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    };
    setUser(superAdminUser);
    localStorage.setItem('boutiquina_auth_user', JSON.stringify(superAdminUser));
    setHasSeenOnboarding(true);
    localStorage.setItem('boutiquina_has_onboarded', 'true');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('boutiquina_auth_user');
  };

  // SuperAdmin Operations
  const updateShopSubscription = (
    shopId: string,
    status: 'trial' | 'active' | 'expired' | 'suspended',
    plan?: 'Gratuit' | 'Pro SaaS' | 'Enterprise'
  ) => {
    setShops((prev) =>
      prev.map((s) => {
        if (s.id === shopId) {
          const newPlan = plan || s.plan;
          const fee = newPlan === 'Enterprise' ? 75000 : newPlan === 'Pro SaaS' ? 25000 : 0;
          return {
            ...s,
            subscriptionStatus: status,
            plan: newPlan,
            monthlyFee: fee,
            mrr: status === 'active' ? fee : 0,
          };
        }
        return s;
      })
    );
  };

  const extendTrial = (shopId: string, days: number) => {
    setShops((prev) =>
      prev.map((s) => {
        if (s.id === shopId) {
          const newDays = s.trialDaysLeft + days;
          return {
            ...s,
            subscriptionStatus: 'trial',
            trialDaysLeft: newDays,
          };
        }
        return s;
      })
    );
  };

  const toggleShopStatus = (shopId: string) => {
    setShops((prev) =>
      prev.map((s) => {
        if (s.id === shopId) {
          const nextStatus = s.subscriptionStatus === 'suspended' ? 'active' : 'suspended';
          return {
            ...s,
            subscriptionStatus: nextStatus,
          };
        }
        return s;
      })
    );
  };

  const deleteShop = (shopId: string) => {
    if (shops.length <= 1) {
      alert('Vous devez conserver au moins une boutique.');
      return;
    }
    const remaining = shops.filter((s) => s.id !== shopId);
    setShops(remaining);
    if (currentShop.id === shopId) {
      setCurrentShop(remaining[0]);
    }
  };

  const formatPrice = (amount: number): string => {
    const formattedNum = amount.toLocaleString('fr-FR');
    if (currentShop.currency === 'FCFA') {
      return `${formattedNum} FCFA`;
    }
    if (currentShop.currency === 'EUR' || currentShop.currency === '€') {
      return `${formattedNum} €`;
    }
    if (currentShop.currency === 'USD' || currentShop.currency === '$') {
      return `$${formattedNum}`;
    }
    return `${formattedNum} ${currentShop.currency}`;
  };

  return (
    <ShopContext.Provider
      value={{
        currentShop,
        shops,
        setCurrentShop,
        isOnboardingOpen,
        openOnboarding,
        closeOnboarding,
        createShop,
        formatPrice,
        products: activeProducts,
        setProducts: handleSetProducts,
        deleteShop,

        user,
        isAuthenticated,
        isSuperAdmin,
        login,
        loginAsSuperAdmin,
        logout,
        hasSeenOnboarding,

        updateShopSubscription,
        extendTrial,
        toggleShopStatus,

        isSidebarCollapsed,
        toggleSidebarCollapsed,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};

