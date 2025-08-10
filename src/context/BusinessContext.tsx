import React, { createContext, useContext, useState, ReactNode } from 'react';

type BusinessType = 'hashim';

interface BusinessContextType {
  activeBusiness: BusinessType;
  setActiveBusiness: (business: BusinessType) => void;
  isHashimTraders: boolean;
}

const BusinessContext = createContext<BusinessContextType | undefined>(undefined);

export const BusinessProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activeBusiness, setActiveBusiness] = useState<BusinessType>('hashim');

  const isHashimTraders = activeBusiness === 'hashim';

  const value: BusinessContextType = {
    activeBusiness,
    setActiveBusiness,
    isHashimTraders
  };

  return (
    <BusinessContext.Provider value={value}>
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusiness = (): BusinessContextType => {
  const context = useContext(BusinessContext);
  if (context === undefined) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
}; 