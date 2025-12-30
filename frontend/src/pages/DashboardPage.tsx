import React from 'react';
import { DashboardViewModelProvider } from '../components/pages/dashboard/DashboardViewModel';
import { DashboardComponent } from '../components/pages/dashboard/DashboardComponent';

const DashboardPage: React.FC = () => {
  return (
    <DashboardViewModelProvider>
      <DashboardComponent />
    </DashboardViewModelProvider>
  );
};

export default DashboardPage;
