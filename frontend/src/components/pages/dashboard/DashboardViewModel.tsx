import React, { createContext, useContext, useRef } from 'react';
import { createDashboardStore, DashboardStore } from './DashboardStore';

export interface IDashboardViewModel {
  store: DashboardStore;
}

export const DashboardViewModel = createContext<IDashboardViewModel | undefined>(undefined);

export const DashboardViewModelProvider = ({ children }: { children: React.ReactNode }) => {
  // Simple implementation of useCreateStore pattern
  const storeRef = useRef<DashboardStore>();
  if (!storeRef.current) {
    storeRef.current = createDashboardStore();
  }

  return (
    <DashboardViewModel.Provider value={{ store: storeRef.current }}>
      {children}
    </DashboardViewModel.Provider>
  );
};

export const useDashboardViewModel = () => {
    const context = useContext(DashboardViewModel);
    if (!context) {
        throw new Error("useDashboardViewModel must be used within DashboardViewModelProvider");
    }
    return context;
}
